import { Bell, LogOut, Moon, Search, Sun, UserRound } from "lucide-react";

export default function Navbar({ activePage, onLogout, onSearch, onThemeToggle, searchQuery, theme, user }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Tamil Nadu Police Intelligence Unit</p>
        <h1>{activePage}</h1>
      </div>
      <div className="topbar-actions">
        <label className="search-box">
          <Search size={18} />
          <input onChange={(event) => onSearch(event.target.value)} placeholder="Search case, location, suspect" value={searchQuery} />
        </label>
        <button className="icon-button" onClick={onThemeToggle} type="button" title="Theme">
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <button className="icon-button" type="button" title="Notifications">
          <Bell size={19} />
        </button>
        <button className="profile-button" type="button" title="Profile">
          <UserRound size={18} />
          <span>{user?.name || "Officer"}</span>
        </button>
        <button className="icon-button" onClick={onLogout} type="button" title="Logout">
          <LogOut size={19} />
        </button>
      </div>
    </header>
  );
}
