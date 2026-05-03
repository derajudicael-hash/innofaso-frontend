import Icon from "./Icon";

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
function ufcColor(ufc, seuil) {
  if (ufc >= seuil)           return "var(--red)";
  if (ufc >= seuil * 0.8)    return "var(--orange)";
  return "var(--green)";
}

function barColor(pct) {
  if (pct >= 100) return "var(--red)";
  if (pct >= 80)  return "var(--orange)";
  return "var(--green)";
}

// ─────────────────────────────────────────────
// DETAIL PANEL
// ─────────────────────────────────────────────
export default function DetailPanel({ zone }) {
  if (!zone) return null;

  const pct     = Math.min((zone.ufc / zone.seuil) * 100, 100);
  const valColor = ufcColor(zone.ufc, zone.seuil);
  const barClr   = barColor(pct);

  return (
    <div className="panel detail-panel">
      <div className="panel-header">Détails de la zone</div>

      <div className="detail-body">
        {/* Zone name */}
        <div className="detail-zone-name">{zone.label}</div>

        {/* Alert box */}
        <div className={`alert-box ${zone.alertCls}`}>
          <div className={`alert-title ${zone.alertCls}`}>
            <Icon name="alert" size={14} strokeWidth={2.5} />
            {zone.alertTitle}
          </div>
          <div className="alert-desc">{zone.alertDesc}</div>
        </div>

        {/* Metric cards */}
        <div className="metrics-row">
          <div className="metric-box">
            <div className="metric-label">Contamination</div>
            <div className="metric-value" style={{ color: valColor }}>
              {zone.ufc}
            </div>
            <div className="metric-unit">UFC/cm²</div>
          </div>
          <div className="metric-box">
            <div className="metric-label">Seuil limite</div>
            <div className="metric-value">{zone.seuil}</div>
            <div className="metric-unit">UFC/cm²</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="progress-wrap">
          <div className="progress-labels">
            <span>{zone.ufc} UFC/cm²</span>
            <span>{Math.round(pct)}% du seuil</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-bar"
              style={{ width: `${pct}%`, background: barClr }}
            />
          </div>
        </div>

        {/* Info rows */}
        <div className="detail-rows">
          <div className="detail-row">
            <span className="row-key">📅 Dernier contrôle</span>
            <span className="row-val">{zone.lastCheck}</span>
          </div>
          <div className="detail-row">
            <span className="row-key">👤 Responsable</span>
            <span className="row-val" style={{ fontFamily: "DM Sans, sans-serif" }}>
              {zone.responsible}
            </span>
          </div>
          <div className="detail-row">
            <span className="row-key">⏭ Prochain contrôle</span>
            <span className="row-val">{zone.nextCheck}</span>
          </div>
        </div>

        {/* CTA button */}
        <button className={`action-btn ${zone.alertCls}`}>
          <Icon
            name={zone.alertCls === "good" ? "check" : "alert"}
            size={14}
            strokeWidth={2.5}
          />
          {zone.alertCls === "good" ? "Zone validée" : "Lancer une intervention"}
        </button>
      </div>
    </div>
  );
}
