export default function Topbar({ clock }) {
  return (
    <header className="topbar">
      <div>
        <h1 className="topbar-title">Surveillance Microbiologique</h1>
        <p className="topbar-sub">
          Tableau de bord temps réel · Usine Agroalimentaire
        </p>
      </div>
      <div className="topbar-right">
        <span className="topbar-label">Dernière mise à jour</span>
        <span className="topbar-clock">{clock}</span>
      </div>
    </header>
  );
}
