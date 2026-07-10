import { useEffect, useState } from 'react';
import { getIncomingRequests, approveRequest, rejectRequest, returnItem } from '../../api/requestsApi';
import RequestTable from '../../components/RequestTable';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';

export default function MyBorrowRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading]   = useState(true);

  const load = () => {
    setLoading(true);
    getIncomingRequests()
      .then((r) => setRequests(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleAction = async (action, id) => {
    try {
      if (action === 'approve') await approveRequest(id);
      else if (action === 'reject') await rejectRequest(id);
      else if (action === 'return') await returnItem(id);
      toast.success(action === 'approve' ? 'Approved!' : action === 'reject' ? 'Rejected.' : 'Marked returned.');
      load();
    } catch (err) { toast.error(err.response?.data?.error || 'Action failed.'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex gap-2 mb-4 flex-wrap">
        {[
          { label:`⏳ ${requests.filter(r=>r.status==='PENDING').length} Pending`,  bg:'var(--warning-light)', color:'#B45309' },
          { label:`✓ ${requests.filter(r=>r.status==='APPROVED').length} Approved`, bg:'var(--success-light)', color:'#16A34A' },
          { label:`📋 ${requests.length} Total`,                                    bg:'#F1F5F9',             color:'var(--text-muted)' },
        ].map((s) => (
          <span key={s.label} className="badge rounded-pill px-3 py-2"
            style={{ background:s.bg, color:s.color, fontSize:'.85rem' }}>{s.label}</span>
        ))}
      </div>
      <div className="sn-card">
        <div className="p-3 border-bottom">
          <h6 className="fw-bold mb-0">Incoming Borrow Requests</h6>
          <p className="text-muted mb-0" style={{ fontSize:'.85rem' }}>Manage requests for your listed items</p>
        </div>
        <RequestTable requests={requests} role="owner" onAction={handleAction} />
      </div>
    </div>
  );
}
