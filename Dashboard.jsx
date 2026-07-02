import { useEffect, useState } from "react";
import { apiGet } from "../api/api.js";
import Alerts from "../components/Alerts.jsx";
import Cards from "../components/Cards.jsx";
import Charts from "../components/Charts.jsx";
import IncidentTable from "../components/IncidentTable.jsx";

const fallbackSummary = {
  totalCases: 1284,
  activeCases: 318,
  resolvedRate: 74,
  hotspots: 12,
  trend: [],
  categories: [],
};

export default function Dashboard({ searchQuery = "" }) {
  const [summary, setSummary] = useState(fallbackSummary);
  const [incidents, setIncidents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [hotspots, setHotspots] = useState([]);

  useEffect(() => {
    Promise.all([
      apiGet("/analytics/summary"),
      apiGet("/crimes"),
      apiGet("/alerts"),
      apiGet("/analytics/hotspots"),
    ])
      .then(([summaryData, crimesData, alertsData, hotspotsData]) => {
        setSummary(summaryData);
        setIncidents(crimesData);
        setAlerts(alertsData);
        setHotspots(hotspotsData);
      })
      .catch(() => {
        setIncidents([]);
      });
  }, []);

  const searchResults = incidents.filter((incident) =>
    searchQuery && Object.values(incident).join(" ").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page-flow">
      <Cards summary={summary} />
      {searchQuery && (
        <article className="panel">
          <div className="panel-heading">
            <h2>Search Results</h2>
            <span>{searchResults.length} matches for "{searchQuery}"</span>
          </div>
          <IncidentTable incidents={searchResults} />
        </article>
      )}
      <Charts trend={summary.trend} categories={summary.categories} />
      <section className="dashboard-grid">
        <article className="panel map-frame-panel">
          <div className="panel-heading">
            <h2>Live OpenStreetMap</h2>
            <span>Folium hotspot layer</span>
          </div>
          <iframe className="dashboard-map-frame" src="/api/maps/tamilnadu-hotspots" title="Dashboard hotspot map" />
        </article>
        <Alerts alerts={alerts} />
      </section>
      <IncidentTable incidents={incidents} />
    </div>
  );
}
