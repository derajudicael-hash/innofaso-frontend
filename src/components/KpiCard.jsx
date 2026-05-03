import Icon from "./Icon";

export default function KpiCard({
  label, value, sub, iconName, iconClass, valueClass, delay, onIconClick,
}) {
  return (
    <div className="kpi-card" style={{ animationDelay: delay }}>
      <div className="kpi-header">
        <div className="kpi-label">{label}</div>

        {/* BOUTON cliquable */}
        <button
          className={`kpi-icon ${iconClass} kpi-icon-btn`}
          onClick={onIconClick}
          title="Voir les détails"
        >
          <Icon name={iconName} size={18} strokeWidth={2.5} />
        </button>
      </div>
      <div className={`kpi-value ${valueClass}`}>{value}</div>
      <div className="kpi-sub">{sub}</div>
    </div>
  );
}