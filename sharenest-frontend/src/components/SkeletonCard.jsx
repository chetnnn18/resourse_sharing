export default function SkeletonCard() {
  return (
    <div className="sn-resource-card">
      <div className="skeleton" style={{ height: 200, borderRadius: 0 }} />
      <div className="sn-resource-card-body">
        <div className="skeleton mb-2" style={{ height: 16, width: '60%' }} />
        <div className="skeleton mb-1" style={{ height: 18, width: '80%' }} />
        <div className="skeleton mb-1" style={{ height: 14, width: '50%' }} />
        <div className="skeleton mt-3" style={{ height: 20, width: 80, borderRadius: 100 }} />
      </div>
      <div className="sn-resource-card-footer">
        <div className="skeleton" style={{ height: 22, width: 60 }} />
        <div className="skeleton" style={{ height: 32, width: 90, borderRadius: 8 }} />
      </div>
    </div>
  );
}
