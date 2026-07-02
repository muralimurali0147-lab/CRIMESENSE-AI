import { useEffect, useState } from "react";
import { MapPin, Siren } from "lucide-react";
import { apiGet, apiPost } from "../api/api.js";

const emptySos = {
  name: "",
  phone: "",
  location: "",
  latitude: "",
  longitude: "",
  message: "Emergency help required.",
};

export default function Sos() {
  const [form, setForm] = useState(emptySos);
  const [alerts, setAlerts] = useState([]);
  const [lastAlert, setLastAlert] = useState(null);

  useEffect(() => {
    apiGet("/sos").then(setAlerts).catch(() => setAlerts([]));
  }, []);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      return;
    }
    navigator.geolocation.getCurrentPosition((position) => {
      setForm((current) => ({
        ...current,
        latitude: position.coords.latitude.toFixed(6),
        longitude: position.coords.longitude.toFixed(6),
        location: current.location || "Current GPS location",
      }));
    });
  }

  async function submitSos(event) {
    event.preventDefault();
    const created = await apiPost("/sos", form);
    setAlerts((current) => [created, ...current]);
    setLastAlert(created);
    setForm(emptySos);
    window.open(created.mailto, "_blank");
  }

  return (
    <div className="page-flow">
      <section className="complaint-layout">
        <article className="panel">
          <div className="panel-heading">
            <h2>Women Safety SOS</h2>
            <span>Email: muralimurali0147@gmail.com</span>
          </div>
          <form className="complaint-form" onSubmit={submitSos}>
            <label>
              <span>Name</span>
              <input name="name" onChange={updateField} placeholder="Optional" value={form.name} />
            </label>
            <label>
              <span>Phone</span>
              <input name="phone" onChange={updateField} placeholder="Optional" value={form.phone} />
            </label>
            <label>
              <span>Location</span>
              <input name="location" onChange={updateField} placeholder="Area / landmark" value={form.location} />
            </label>
            <button className="secondary-button" onClick={useCurrentLocation} type="button">
              <MapPin size={18} />
              <span>Use Current Location</span>
            </button>
            <label>
              <span>Latitude</span>
              <input name="latitude" onChange={updateField} value={form.latitude} />
            </label>
            <label>
              <span>Longitude</span>
              <input name="longitude" onChange={updateField} value={form.longitude} />
            </label>
            <label className="wide-field">
              <span>Message</span>
              <textarea name="message" onChange={updateField} rows="4" value={form.message} />
            </label>
            <button className="danger-button" type="submit">
              <Siren size={18} />
              <span>Send SOS Email</span>
            </button>
            {lastAlert && (
              <>
                <a className="mailto-link" href={lastAlert.mailto}>
                  Open SOS email draft
                </a>
                <a className="mailto-link" href={lastAlert.mapLink} target="_blank" rel="noreferrer">
                  Open sent location
                </a>
              </>
            )}
          </form>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <h2>SOS Alert Log</h2>
            <span>{alerts.length} alerts</span>
          </div>
          <div className="complaint-list">
            {alerts.map((alert) => (
              <div className="complaint-item" key={alert.id}>
                <div>
                  <strong>#{alert.id} {alert.name}</strong>
                  <span>{alert.createdAt} | {alert.recipient}</span>
                  <p>{alert.message}</p>
                  {alert.mapLink && <a href={alert.mapLink} target="_blank" rel="noreferrer">Open location</a>}
                </div>
                <span className="badge danger">SOS</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
