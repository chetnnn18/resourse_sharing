import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { BsList } from 'react-icons/bs';

const TITLES = {
  '/dashboard':                'Overview',
  '/dashboard/my-resources':   'My Resources',
  '/dashboard/requests':       'Borrow Requests',
  '/dashboard/borrowed':       'Borrowed Items',
  '/dashboard/profile':        'Profile',
  '/admin':                    'Analytics',
  '/admin/users':              'Manage Users',
  '/admin/resources':          'Manage Resources',
  '/admin/requests':           'Manage Requests',
};

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const title = TITLES[pathname] || 'Dashboard';

  return (
    <div className="sn-dashboard-wrapper">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="sn-dashboard-main">
        <div className="sn-topbar">
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-sm d-lg-none"
              style={{ background:'var(--border-light)', borderRadius:8 }}
              onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <BsList style={{ fontSize:'1.2rem' }} />
            </button>
            <h1 className="sn-page-title">{title}</h1>
          </div>
          <div style={{ fontSize:'.8rem', color:'var(--text-muted)' }}>
            {new Date().toLocaleDateString('en-IN', { dateStyle:'long' })}
          </div>
        </div>
        <div className="sn-dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
