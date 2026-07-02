import { AlertTriangle } from "lucide-react";

export default function Alerts({ alerts }) {
  return (
    <article className="panel alert-panel">
      <div className="panel-heading">
        <h2>Priority Alerts</h2>
        <span>AI monitored</span>
      </div>
      <div className="alert-list">
        {alerts.map((alert) => (
          <div className="alert-row" key={alert.id}>
            <div className={`alert-icon ${alert.level.toLowerCase()}`}>
              <AlertTriangle size={17} />
            </div>
            <div>
              <strong>{alert.level}</strong>
              <span>{alert.message}</span>
            </div>
            <time>{alert.time}</time>
          </div>
        ))}
      </div>
    </article>
  );
}
