export default function EmptyState({ icon = '📭', title = 'Nothing here', text = '', action }) {
  return (
    <div className="sn-empty">
      <div className="sn-empty-icon">{icon}</div>
      <h5 className="sn-empty-title">{title}</h5>
      {text && <p className="sn-empty-text">{text}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
