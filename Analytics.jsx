import { useEffect, useState } from "react";
import { apiGet } from "../api/api.js";
import Charts from "../components/Charts.jsx";

const fallback = {
  quality: { records: 0, verifiedRecords: 0, pendingRecords: 0, yearsCovered: [] },
  records: [],
  trend: [],
};

export default function Analytics() {
  const [dataset, setDataset] = useState(fallback);
  const trend = dataset.trend.map((item) => ({
    month: String(item.year),
    cases: item.cases,
    resolved: null,
  }));
  const categories = dataset.records
    .filter((item) => item.year === 2023 && item.rate_per_lakh && item.metric.includes("_rate"))
    .slice(0, 5)
    .map((item) => ({ name: item.category, value: item.rate_per_lakh }));

  useEffect(() => {
    apiGet("/datasets/tamilnadu-crimes").then(setDataset).catch(() => setDataset(fallback));
  }, []);

  return (
    <div className="page-flow">
      <section className="data-strip">
        <article>
          <span>Records</span>
          <strong>{dataset.quality.records}</strong>
        </article>
        <article>
          <span>Verified</span>
          <strong>{dataset.quality.verifiedRecords}</strong>
        </article>
        <article>
          <span>Pending Source</span>
          <strong>{dataset.quality.pendingRecords}</strong>
        </article>
        <article>
          <span>Years</span>
          <strong>{dataset.quality.yearsCovered.length}</strong>
        </article>
      </section>

      <Charts trend={trend} categories={categories} />

      <article className="panel">
        <div className="panel-heading">
          <h2>Tamil Nadu Crime Data Store</h2>
          <span>Source-aware records</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Metric</th>
                <th>Category</th>
                <th>Value</th>
                <th>Rate</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {dataset.records.map((row, index) => (
                <tr key={`${row.year}-${row.metric}-${index}`}>
                  <td>{row.year}</td>
                  <td>{row.metric.replaceAll("_", " ")}</td>
                  <td>{row.category}</td>
                  <td>{row.value ?? "-"}</td>
                  <td>{row.rate_per_lakh ?? "-"}</td>
                  <td>
                    <span className={row.source_status === "verified_public" ? "badge success" : "badge warning"}>
                      {row.source_status.replaceAll("_", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}
