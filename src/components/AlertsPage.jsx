import { ZONES } from "../data/zones";

export default function AlertsPage() {
  const activeAlerts = ZONES.filter(
    (z) => z.status === "critical" || z.status === "warning"
  );

  return (
    <div className="page-placeholder">
      <h2 className="page-title">Alertes actives</h2>

      <div className="alerts-list">
        {activeAlerts.map((z) => (
          <div key={z.id} className={`alert-card ${z.alertCls}`}>
            <div className="alert-card-left">
              <div className={`alert-dot ${z.status}`} />
              <div>
                <div className="alert-card-name">{z.label}</div>
                <div className="alert-card-desc">{z.alertDesc}</div>
              </div>
            </div>
            <div
              className="alert-card-val"
              style={{
                color:
                  z.status === "critical" ? "var(--red)" : "var(--orange)",
              }}
            >
              {z.ufc} UFC/cm²
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
