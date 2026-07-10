import { useEffect, useState } from 'react';
import { getAdminUsers, toggleUser } from '../../api/adminApi';
import { toast } from 'react-toastify';
import Loader from '../../components/Loader';
import SearchBar from '../../components/SearchBar';
import EmptyState from '../../components/EmptyState';

export default function ManageUsers() {
  const [users, setUsers]     = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');

  const load = () => {
    setLoading(true);
    getAdminUsers().then((r) => { setUsers(r.data); setFiltered(r.data); }).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(users.filter((u) => u.fullName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)));
  }, [search, users]);

  const handleToggle = async (id) => {
    try { await toggleUser(id); toast.success('User status updated.'); load(); }
    catch { toast.error('Failed.'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div style={{ maxWidth:320, flex:1 }}><SearchBar id="user-search" value={search} onChange={setSearch} placeholder="Search users…" /></div>
        <span className="text-muted" style={{ fontSize:'.85rem' }}>{filtered.length} users</span>
      </div>
      {filtered.length === 0
        ? <EmptyState icon="👤" title="No users found" text="Try adjusting your search." />
        : (
          <div className="sn-table">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>#</th><th>User</th><th>Phone</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {filtered.map((u, i) => (
                    <tr key={u.id}>
                      <td className="text-muted">{i+1}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="sn-avatar" style={{ width:32,height:32,fontSize:'.75rem' }}>
                            {u.fullName.split(' ').map((n)=>n[0]).slice(0,2).join('').toUpperCase()}
                          </div>
                          <div>
                            <div style={{ fontWeight:600, fontSize:'.9rem' }}>{u.fullName}</div>
                            <div style={{ fontSize:'.78rem', color:'var(--text-muted)' }}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize:'.85rem' }}>{u.phone}</td>
                      <td><span className={`sn-badge ${u.role==='ADMIN'?'sn-badge-pending':'sn-badge-available'}`}>{u.role}</span></td>
                      <td><span className={`sn-badge ${u.enabled?'sn-badge-approved':'sn-badge-rejected'}`}>{u.enabled?'✓ Active':'✕ Disabled'}</span></td>
                      <td style={{ fontSize:'.85rem', color:'var(--text-muted)' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                      <td>
                        <button className={`btn btn-sm ${u.enabled?'btn-outline-danger':'btn-outline-success'}`}
                          onClick={() => handleToggle(u.id)} id={`toggle-user-${u.id}`}>
                          {u.enabled?'Disable':'Enable'}
                        </button>
                      </td>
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
