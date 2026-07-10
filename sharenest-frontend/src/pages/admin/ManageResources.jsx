import { useEffect, useState } from 'react';
import { getPendingItems, getAdminItems, approveResource, rejectResource } from '../../api/adminApi';
import { toast } from 'react-toastify';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';

export default function ManageResources() {
  const [items, setItems]     = useState([]);
  const [tab, setTab]         = useState('pending');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    (tab === 'pending' ? getPendingItems() : getAdminItems())
      .then((r) => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, [tab]);

  const handleAction = async (action, id) => {
    try {
      if (action === 'approve') await approveResource(id); else await rejectResource(id);
      toast.success(action === 'approve' ? 'Approved!' : 'Rejected.'); load();
    } catch { toast.error('Action failed.'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex gap-2 mb-4">
        <button className={`btn btn-sm ${tab==='pending'?'btn-primary':'btn-outline-secondary'}`} onClick={() => setTab('pending')} id="tab-pending">Pending Approval</button>
        <button className={`btn btn-sm ${tab==='all'?'btn-primary':'btn-outline-secondary'}`} onClick={() => setTab('all')} id="tab-all">All Resources</button>
      </div>
      {items.length === 0
        ? <EmptyState icon="📦" title="No resources" text={tab==='pending'?'No pending approvals.':'No resources found.'} />
        : (
          <div className="sn-table">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>Resource</th><th>Owner</th><th>Category</th><th>Status</th><th>Approval</th><th>Listed</th>{tab==='pending'&&<th>Actions</th>}</tr></thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="fw-600">{item.title}</div>
                        <div style={{ fontSize:'.78rem', color:'var(--text-muted)' }}>📍 {item.location}</div>
                      </td>
                      <td style={{ fontSize:'.85rem' }}>{item.owner?.fullName}</td>
                      <td><span className="sn-tag">{item.category?.name}</span></td>
                      <td><StatusBadge status={item.status} /></td>
                      <td><StatusBadge status={item.approvalStatus} /></td>
                      <td style={{ fontSize:'.85rem', color:'var(--text-muted)' }}>{new Date(item.createdAt).toLocaleDateString('en-IN')}</td>
                      {tab==='pending'&&(
                        <td>
                          <div className="d-flex gap-1">
                            <button className="btn btn-sm btn-success" onClick={()=>handleAction('approve',item.id)} id={`approve-${item.id}`}>✓ Approve</button>
                            <button className="btn btn-sm btn-outline-danger" onClick={()=>handleAction('reject',item.id)} id={`reject-${item.id}`}>✕ Reject</button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      }
    </div>
  );
}
