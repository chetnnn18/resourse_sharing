export default function DashboardCard({ icon, label, value, gradient = 'bg-gradient-primary', sub }) {
  return (
    <div className="sn-stat-card">
      <div className={`sn-stat-card-icon ${gradient}`}>
        <span className="text-white">{icon}</span>
      </div>
      <div className="sn-stat-card-value">{value ?? '—'}</div>
      <div className="sn-stat-card-label">{label}</div>
      {sub && <div className="mt-2" style={{ fontSize: '.78rem', color: 'var(--text-muted)' }}>{sub}</div>}
    </div>
  );
}
