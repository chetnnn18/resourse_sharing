import { useEffect, useState } from 'react';
import { getMyRequests, cancelRequest } from '../../api/requestsApi';
import RequestTable from '../../components/RequestTable';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';

export default function MyBorrowedItems() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading]   = useState(true);

  const load = () => {
    setLoading(true);
    getMyRequests().then((r) => setRequests(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleAction = async (action, id) => {
    try {
      if (action === 'cancel') await cancelRequest(id);
      toast.success('Request cancelled.');
      load();
    } catch (err) { toast.error(err.response?.data?.error || 'Action failed.'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex gap-2 mb-4 flex-wrap">
        {[
          { label:`✓ ${requests.filter(r=>r.status==='APPROVED').length} Active`, bg:'var(--success-light)', color:'#16A34A' },
          { label:`⏳ ${requests.filter(r=>r.status==='PENDING').length} Pending`, bg:'var(--warning-light)', color:'#B45309' },
          { label:`📋 ${requests.length} Total`, bg:'#F1F5F9', color:'var(--text-muted)' },
        ].map((s) => (
          <span key={s.label} className="badge rounded-pill px-3 py-2"
            style={{ background:s.bg, color:s.color, fontSize:'.85rem' }}>{s.label}</span>
        ))}
      </div>
      <div className="sn-card">
        <div className="p-3 border-bottom">
          <h6 className="fw-bold mb-0">My Borrow History</h6>
          <p className="text-muted mb-0" style={{ fontSize:'.85rem' }}>Items you have requested to borrow</p>
        </div>
        <RequestTable requests={requests} role="borrower" onAction={handleAction} />
      </div>
    </div>
  );
}
