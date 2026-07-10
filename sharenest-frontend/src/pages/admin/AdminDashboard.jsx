import { useEffect, useState } from 'react';
import { getAdminStats } from '../../api/adminApi';
import DashboardCard from '../../components/DashboardCard';
import Loader from '../../components/Loader';
import { BsPeopleFill, BsBoxSeam, BsClipboardCheck, BsShieldExclamation } from 'react-icons/bs';

export default function AdminDashboard() {
  const [stats, setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats().then((r) => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <div className="row g-3 mb-4">
        {[
          { icon:<BsPeopleFill />,        label:'Total Users',      value:stats?.totalUsers,       gradient:'bg-gradient-primary', sub:`${stats?.regularUsers} students` },
          { icon:<BsBoxSeam />,           label:'Total Resources',  value:stats?.totalItems,       gradient:'bg-gradient-accent',  sub:`${stats?.availableItems} available` },
          { icon:<BsClipboardCheck />,    label:'Total Requests',   value:stats?.totalRequests,    gradient:'bg-gradient-success', sub:`${stats?.pendingRequests} pending` },
          { icon:<BsShieldExclamation />, label:'Pending Approvals',value:stats?.pendingResources, gradient:'bg-gradient-warning', sub:'Awaiting review' },
        ].map((c) => (
          <div key={c.label} className="col-sm-6 col-xl-3">
            <DashboardCard icon={c.icon} label={c.label} value={c.value} gradient={c.gradient} sub={c.sub} />
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="sn-card">
            <div className="p-3 border-bottom"><h6 className="fw-bold mb-0">Recent Registrations</h6></div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>User</th><th>Role</th><th>Joined</th></tr></thead>
                <tbody>
                  {(stats?.recentUsers || []).map((u) => (
                    <tr key={u.id}>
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
                      <td><span className={`sn-badge ${u.role==='ADMIN'?'sn-badge-pending':'sn-badge-available'}`}>{u.role}</span></td>
                      <td style={{ fontSize:'.85rem', color:'var(--text-muted)' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="sn-card p-4 h-100">
            <h6 style={{ fontWeight:700, marginBottom:'1.5rem', color:'var(--text-muted)', textTransform:'uppercase', fontSize:'.75rem', letterSpacing:'.08em' }}>Platform Health</h6>
            {[
              { label:'Resource Availability', val:stats?.totalItems?Math.round((stats.availableItems/stats.totalItems)*100):0, color:'var(--success)' },
              { label:'Pending Approvals',      val:stats?.totalItems?Math.round((stats.pendingResources/stats.totalItems)*100):0, color:'var(--warning)' },
              { label:'Pending Requests',       val:stats?.totalRequests?Math.round((stats.pendingRequests/stats.totalRequests)*100):0, color:'var(--primary)' },
            ].map((item) => (
              <div key={item.label} className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <span style={{ fontSize:'.85rem', fontWeight:500 }}>{item.label}</span>
                  <span style={{ fontSize:'.85rem', fontWeight:700, color:item.color }}>{item.val}%</span>
                </div>
                <div style={{ height:8, borderRadius:100, background:'var(--border-light)' }}>
                  <div style={{ height:'100%', width:`${item.val}%`, borderRadius:100, background:item.color, transition:'width .6s ease' }} />
                </div>
              </div>
            ))}
            <div className="pt-3 border-top" style={{ color:'var(--success)', fontSize:'.85rem', fontWeight:600 }}>✅ Platform running normally</div>
          </div>
        </div>
      </div>
    </div>
  );
}
