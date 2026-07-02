export default function Settings() {
  return (
    <div className="page-flow">
      <article className="panel">
        <div className="panel-heading">
          <h2>Settings</h2>
          <span>Control room preferences</span>
        </div>
        <div className="settings-grid">
          <label>
            <span>AI risk threshold</span>
            <input type="range" min="30" max="95" defaultValue="75" />
          </label>
          <label>
            <span>Auto alert escalation</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label>
            <span>Women safety SOS mail</span>
            <strong>muralimurali0147@gmail.com</strong>
          </label>
          <label>
            <span>Database mode</span>
            <strong>Local JSON + Firebase-ready</strong>
          </label>
          <label>
            <span>Billing safety</span>
            <strong>No paid API keys</strong>
          </label>
        </div>
      </article>

      <article className="panel">
        <div className="panel-heading">
          <h2>Hackathon Checklist</h2>
          <span>Submission ready features</span>
        </div>
        <div className="feature-grid">
          {["Login/Register", "Crime Search", "OpenStreetMap", "Complaints CRUD", "SOS Email Draft", "Arrests CRUD", "Reports CRUD", "Mobile Responsive"].map((item) => (
            <div className="feature-pill" key={item}>{item}</div>
          ))}
        </div>
      </article>
    </div>
  );
}
