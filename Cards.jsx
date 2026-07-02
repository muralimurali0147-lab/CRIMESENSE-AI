import { Activity, CheckCircle2, Flame, FolderOpen } from "lucide-react";

const iconMap = {
  cases: FolderOpen,
  active: Activity,
  resolved: CheckCircle2,
  hotspots: Flame,
};

export default function Cards({ summary }) {
  const cards = [
    { key: "cases", label: "Total Cases", value: summary.totalCases, delta: "+12.4%" },
    { key: "active", label: "Active Cases", value: summary.activeCases, delta: "-4.8%" },
    { key: "resolved", label: "Resolved Rate", value: `${summary.resolvedRate}%`, delta: "+8.1%" },
    { key: "hotspots", label: "Hotspots", value: summary.hotspots, delta: "+2 zones" },
  ];

  return (
    <section className="kpi-grid">
      {cards.map((card) => {
        const Icon = iconMap[card.key];
        return (
          <article className="metric-card" key={card.key}>
            <div className="metric-icon">
              <Icon size={20} />
            </div>
            <span>{card.label}</span>
            <strong>{card.value}</strong>
            <small>{card.delta}</small>
          </article>
        );
      })}
    </section>
  );
}
