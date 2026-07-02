import {
  BarChart3,
  BadgeAlert,
  Bell,
  ClipboardPlus,
  FileText,
  Gauge,
  Map,
  Settings,
  Shield,
  Siren,
  ShieldAlert,
  Users,
} from "lucide-react";

const navItems = [
  ["Dashboard", Gauge],
  ["Live Map", Map],
  ["Incidents", Siren],
  ["Complaints", ClipboardPlus],
  ["SOS", ShieldAlert],
  ["Analytics", BarChart3],
  ["Victims", Users],
  ["Arrests", BadgeAlert],
  ["Reports", FileText],
  ["Settings", Settings],
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Shield size={24} />
        </div>
        <div>
          <strong>CrimeSense</strong>
          <span>AI Command Center</span>
        </div>
      </div>

      <nav className="nav-list">
        {navItems.map(([label, Icon]) => (
          <button
            className={activePage === label ? "nav-item active" : "nav-item"}
            key={label}
            onClick={() => onNavigate(label)}
            type="button"
            title={label}
          >
            <Icon size={19} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-alert">
        <Bell size={18} />
        <div>
          <strong>3 priority alerts</strong>
          <span>Needs review now</span>
        </div>
      </div>
    </aside>
  );
}
