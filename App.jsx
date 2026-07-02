import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Analytics from "./pages/Analytics.jsx";
import Complaints from "./pages/Complaints.jsx";
import Incidents from "./pages/Incidents.jsx";
import LiveMap from "./pages/LiveMap.jsx";
import Victims from "./pages/Victims.jsx";
import Arrests from "./pages/Arrests.jsx";
import Reports from "./pages/Reports.jsx";
import Settings from "./pages/Settings.jsx";
import Sos from "./pages/Sos.jsx";
import Login from "./pages/Login.jsx";

const pages = {
  Dashboard,
  "Live Map": LiveMap,
  Incidents,
  Complaints,
  SOS: Sos,
  Analytics,
  Victims,
  Arrests,
  Reports,
  Settings,
};

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [session, setSession] = useState(() => {
    const stored = localStorage.getItem("crimesense-session");
    return stored ? JSON.parse(stored) : null;
  });
  const [searchQuery, setSearchQuery] = useState("");
  const ActivePage = pages[activePage];

  useEffect(() => {
    document.title = `CrimeSense AI | ${activePage}`;
  }, [activePage]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  function login(data) {
    localStorage.setItem("crimesense-session", JSON.stringify(data));
    setSession(data);
  }

  function logout() {
    localStorage.removeItem("crimesense-session");
    setSession(null);
  }

  if (!session) {
    return <Login onLogin={login} />;
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-panel">
        <Navbar
          activePage={activePage}
          onLogout={logout}
          onSearch={setSearchQuery}
          onThemeToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
          searchQuery={searchQuery}
          theme={theme}
          user={session.user}
        />
        <ActivePage searchQuery={searchQuery} />
      </main>
    </div>
  );
}
