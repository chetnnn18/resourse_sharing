import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyItems } from '../../api/itemsApi';
import { getMyRequests, getIncomingRequests } from '../../api/requestsApi';
import DashboardCard from '../../components/DashboardCard';
import RequestTable from '../../components/RequestTable';
import Loader from '../../components/Loader';
import { BsBoxSeam, BsClipboardCheck, BsArchive, BsCheckCircle } from 'react-icons/bs';

export default function DashboardOverview() {
  const { user } = useAuth();
  const [items, setItems]   = useState([]);
  const [myReqs, setMyReqs] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([getMyItems(), getMyRequests(), getIncomingRequests()])
      .then(([i, m, inc]) => { setItems(i.data); setMyReqs(m.data); setIncoming(inc.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const activeItems   = items.filter((i) => i.status === 'AVAILABLE').length;
  const activeBorrows = myReqs.filter((r) => r.status === 'APPROVED').length;
  const pendingIn     = incoming.filter((r) => r.status === 'PENDING').length;
  const totalShared   = items.length;

  return (
    <div>
      {/* Welcome banner */}
      <div className="sn-card p-4 mb-4" style={{ background:'linear-gradient(135deg,var(--secondary),#1E3A5F)', color:'#fff' }}>
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h3 style={{ fontWeight:800, margin:0 }}>
              Welcome back, {user?.fullName?.split(' ')[0]}! 👋
            </h3>
            <p className="mb-0" style={{ color:'rgba(255,255,255,.65)', fontSize:'.95rem' }}>
              Here's what's happening with your resources today.
            </p>
          </div>
          <Link to="/dashboard/my-resources" className="btn btn-sm"
            style={{ background:'rgba(255,255,255,.15)', color:'#fff', borderRadius:8 }}>
            + Add Resource
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <DashboardCard icon={<BsBoxSeam />} label="Total Resources" value={totalShared} gradient="bg-gradient-primary" sub={`${activeItems} available`} />
        </div>
        <div className="col-sm-6 col-lg-3">
          <DashboardCard icon={<BsClipboardCheck />} label="Pending Requests" value={pendingIn} gradient="bg-gradient-warning" sub="Incoming requests" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <DashboardCard icon={<BsArchive />} label="Active Borrows" value={activeBorrows} gradient="bg-gradient-success" sub="Items you're using" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <DashboardCard icon={<BsCheckCircle />} label="Total Requests" value={myReqs.length} gradient="bg-gradient-accent" sub="Borrow history" />
        </div>
      </div>

      {/* Pending incoming requests */}
      {pendingIn > 0 && (
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 style={{ fontWeight:700, margin:0 }}>⏳ Pending Requests ({pendingIn})</h5>
            <Link to="/dashboard/requests" className="btn btn-sm btn-outline-primary">View All</Link>
          </div>
          <RequestTable
            requests={incoming.filter((r) => r.status === 'PENDING').slice(0, 5)}
            role="owner"
            onAction={null}
          />
        </div>
      )}

      {/* My recent resources */}
      {items.length > 0 && (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 style={{ fontWeight:700, margin:0 }}>📦 My Resources</h5>
            <Link to="/dashboard/my-resources" className="btn btn-sm btn-outline-primary">Manage</Link>
          </div>
          <div className="sn-table">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Listed</th></tr></thead>
                <tbody>
                  {items.slice(0, 5).map((item) => (
                    <tr key={item.id}>
                      <td className="fw-600">{item.title}</td>
                      <td><span className="sn-tag">{item.category?.name}</span></td>
                      <td>
                        <span className={`sn-badge sn-badge-${item.status.toLowerCase()}`}>{item.status}</span>
                      </td>
                      <td style={{ fontSize:'.85rem', color:'var(--text-muted)' }}>
                        {new Date(item.createdAt).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
