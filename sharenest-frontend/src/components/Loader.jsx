export default function Loader({ text = 'Loading…' }) {
  return (
    <div className="sn-loader">
      <div className="sn-spinner" />
      <p className="text-muted mb-0" style={{ fontSize: '.9rem' }}>{text}</p>
    </div>
  );
}
