import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import {
  BsGrid1X2, BsBoxSeam, BsClipboardCheck, BsArchive, BsPerson,
  BsSpeedometer2, BsPeopleFill, BsShieldCheck, BsListCheck, BsBoxArrowRight, BsX,
} from 'react-icons/bs';

const userLinks = [
  { to: '/dashboard',             icon: <BsGrid1X2 />,        label: 'Overview'        },
  { to: '/dashboard/my-resources',icon: <BsBoxSeam />,        label: 'My Resources'    },
  { to: '/dashboard/requests',    icon: <BsClipboardCheck />, label: 'Borrow Requests' },
  { to: '/dashboard/borrowed',    icon: <BsArchive />,        label: 'Borrowed Items'  },
  { to: '/dashboard/profile',     icon: <BsPerson />,         label: 'Profile'         },
];

const adminLinks = [
  { to: '/admin',            icon: <BsSpeedometer2 />, label: 'Analytics'      },
  { to: '/admin/users',      icon: <BsPeopleFill />,   label: 'Manage Users'   },
  { to: '/admin/resources',  icon: <BsShieldCheck />,  label: 'Resources'      },
  { to: '/admin/requests',   icon: <BsListCheck />,    label: 'Requests'       },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'ADMIN';
  const links = isAdmin ? adminLinks : userLinks;
  const initials = user?.fullName?.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase() || '?';

  const handleLogout = async () => {
    await logout();
    toast.info('Logged out.');
    navigate('/');
  };

  return (
    <>
      {mobileOpen && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', zIndex:1019 }}
          onClick={onClose} />
      )}
      <aside className={`sn-sidebar ${mobileOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sn-sidebar-logo d-flex align-items-center justify-content-between">
          <NavLink to="/" style={{ textDecoration: 'none' }}><span>🏫 ShareNest</span></NavLink>
          <button className="btn btn-sm d-lg-none text-white"
            style={{ background:'rgba(255,255,255,.1)', borderRadius:8 }} onClick={onClose}>
            <BsX style={{ fontSize:'1.2rem' }} />
          </button>
        </div>

        {/* User strip */}
        <div style={{ padding:'1rem 1.5rem', borderBottom:'1px solid rgba(255,255,255,.08)' }}>
          <div className="d-flex align-items-center gap-2">
            <div className="sn-avatar" style={{ width:36, height:36, fontSize:'.8rem' }}>{initials}</div>
            <div>
              <div style={{ color:'#fff', fontSize:'.85rem', fontWeight:600, lineHeight:1.2 }}>{user?.fullName}</div>
              <div style={{ color:'rgba(255,255,255,.4)', fontSize:'.7rem' }}>
                {isAdmin ? '⚡ Admin' : '👤 Student'}
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:'.5rem 0' }}>
          <div className="sn-sidebar-label mt-3">{isAdmin ? 'Administration' : 'Navigation'}</div>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}
              end={link.to === '/dashboard' || link.to === '/admin'}
              className={({ isActive }) => `sn-sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose} id={`sidebar-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
              {link.icon} {link.label}
            </NavLink>
          ))}
          <div className="sn-sidebar-label mt-3">Quick Links</div>
          <NavLink to="/browse"
            className={({ isActive }) => `sn-sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose} id="sidebar-browse">
            <BsBoxSeam /> Browse Resources
          </NavLink>
        </nav>

        {/* Logout */}
        <div style={{ padding:'1rem', borderTop:'1px solid rgba(255,255,255,.08)' }}>
          <button className="sn-sidebar-link text-danger w-100"
            style={{ borderRadius:8, justifyContent:'center' }}
            onClick={handleLogout} id="sidebar-logout">
            <BsBoxArrowRight /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
