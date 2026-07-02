import { useEffect, useState } from "react";
import { apiGet } from "../api/api.js";
import IncidentTable from "../components/IncidentTable.jsx";

export default function Incidents({ searchQuery = "" }) {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    apiGet("/crimes").then(setIncidents).catch(() => setIncidents([]));
  }, []);

  const filtered = incidents.filter((incident) =>
    !searchQuery || Object.values(incident).join(" ").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return <IncidentTable incidents={filtered} />;
}
