import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { apiGet } from "../api/api.js";

export default function LiveMap() {
  const [cities, setCities] = useState([]);
  const [city, setCity] = useState("");
  const mapSrc = city ? `/api/maps/tamilnadu-hotspots?city=${encodeURIComponent(city)}` : "/api/maps/tamilnadu-hotspots";

  useEffect(() => {
    apiGet("/maps/cities").then(setCities).catch(() => setCities([]));
  }, []);

  return (
    <article className="panel map-frame-panel">
      <div className="panel-heading">
        <h2>OpenStreetMap Hotspots</h2>
        <span>Folium + free OSM base layer</span>
      </div>
      <label className="map-search">
        <Search size={18} />
        <input
          list="city-options"
          onChange={(event) => setCity(event.target.value)}
          placeholder="Search city name, e.g. Chennai"
          value={city}
        />
        <datalist id="city-options">
          {cities.map((item) => (
            <option key={item.name} value={item.name} />
          ))}
        </datalist>
      </label>
      <iframe
        className="folium-frame"
        src={mapSrc}
        title="Tamil Nadu crime hotspot map"
      />
    </article>
  );
}
