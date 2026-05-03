import Icon from "./Icon";
import { NAV_ITEMS } from "../data/zones";

export default function Sidebar({ activeNav, setActiveNav, onAdminClick, isAdminLoggedIn }) {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="logo-block">
        <div className="logo-icon">I</div>
        <div className="logo-text">
          <strong>InnoFaso</strong>
          <span>Surveillance Micro</span>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="nav-list">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={[
              "nav-item",
              activeNav === item.id ? "active" : "",
              item.spacer ? "spacer" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => setActiveNav(item.id)}
          >
            <Icon name={item.icon} size={15} strokeWidth={2} />
            <span>{item.label}</span>
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}

        {/* ── ADMIN BUTTON ── always at the bottom */}
        <button
          className={[
            "nav-item",
            "admin-nav-btn",
            activeNav === "admin" ? "active" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          onClick={onAdminClick}
          title={isAdminLoggedIn ? "Ouvrir l'administration" : "Se connecter à l'administration"}
        >
          {/* Gear icon */}
          <svg
            width="15" height="15" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
          <span>Administration</span>

          {/* Lock / unlocked indicator */}
          <span
            className="admin-nav-lock"
            title={isAdminLoggedIn ? "Connecté" : "Accès restreint"}
          >
            {isAdminLoggedIn ? "🟢" : "🔒"}
          </span>
        </button>
      </nav>
    </aside>
  );
}
