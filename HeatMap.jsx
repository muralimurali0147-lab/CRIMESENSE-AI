export default function HeatMap({ hotspots }) {
  return (
    <article className="panel map-panel">
      <div className="panel-heading">
        <h2>Risk Heat Map</h2>
        <span>Chennai operational zones</span>
      </div>
      <div className="heatmap">
        {hotspots.map((spot, index) => (
          <div
            className="heat-spot"
            key={spot.area}
            style={{
              left: `${18 + index * 18}%`,
              top: `${24 + (index % 2) * 28}%`,
              "--risk": spot.risk,
            }}
            title={`${spot.area}: ${spot.risk}% risk`}
          >
            <span>{spot.area}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
