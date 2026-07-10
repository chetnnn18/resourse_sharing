import { useEffect, useState } from 'react';
import { getAdminRequests } from '../../api/adminApi';
import Loader from '../../components/Loader';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import SearchBar from '../../components/SearchBar';

export default function ManageRequests() {
  const [requests, setRequests] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [statusFilter, setStatus] = useState('');

  useEffect(() => {
    getAdminRequests().then((r) => { setRequests(r.data); setFiltered(r.data); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let data = requests;
    if (statusFilter) data = data.filter((r) => r.status === statusFilter);
    if (search) {
      const q = search.toLowerCase();
      data = data.filter((r) => r.item?.title.toLowerCase().includes(q) || r.borrower?.fullName.toLowerCase().includes(q));
    }
    setFiltered(data);
  }, [search, statusFilter, requests]);

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex gap-3 mb-4 flex-wrap align-items-center">
        <div style={{ flex:1, minWidth:200, maxWidth:320 }}>
          <SearchBar id="req-search" value={search} onChange={setSearch} placeholder="Search item or borrower…" />
        </div>
        <select className="form-select" style={{ maxWidth:180 }} value={statusFilter}
          onChange={(e) => setStatus(e.target.value)} id="req-status-filter">
          <option value="">All Statuses</option>
          {['PENDING','APPROVED','REJECTED','RETURNED','CANCELLED'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <span className="text-muted" style={{ fontSize:'.85rem' }}>{filtered.length} requests</span>
      </div>
      {filtered.length === 0
        ? <EmptyState icon="📋" title="No requests found" text="Try adjusting your filters." />
        : (
          <div className="sn-table">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>#</th><th>Item</th><th>Borrower</th><th>Owner</th><th>From</th><th>To</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {filtered.map((req, i) => (
                    <tr key={req.id}>
                      <td className="text-muted">{i+1}</td>
                      <td>
                        <div className="fw-600" style={{ fontSize:'.9rem' }}>{req.item?.title}</div>
                        <div style={{ fontSize:'.78rem', color:'var(--text-muted)' }}>{req.item?.category?.name}</div>
                      </td>
                      <td style={{ fontSize:'.85rem' }}>{req.borrower?.fullName}</td>
                      <td style={{ fontSize:'.85rem' }}>{req.item?.owner?.fullName}</td>
                      <td style={{ fontSize:'.85rem' }}>{req.startDate}</td>
                      <td style={{ fontSize:'.85rem' }}>{req.endDate}</td>
                      <td><StatusBadge status={req.status} /></td>
                      <td style={{ fontSize:'.82rem', color:'var(--text-muted)' }}>{new Date(req.createdAt).toLocaleDateString('en-IN')}</td>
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
