const severityClass = {
  Critical: "danger",
  High: "warning",
  Medium: "info",
  Low: "success",
};

export default function IncidentTable({ incidents }) {
  return (
    <article className="panel">
      <div className="panel-heading">
        <h2>Live Incidents</h2>
        <span>Latest field reports</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Case</th>
              <th>Type</th>
              <th>Area</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((incident) => (
              <tr key={incident.id}>
                <td>{incident.caseId}</td>
                <td>{incident.type}</td>
                <td>{incident.location}</td>
                <td>
                  <span className={`badge ${severityClass[incident.severity] || "info"}`}>
                    {incident.severity}
                  </span>
                </td>
                <td>{incident.status}</td>
                <td>{incident.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
