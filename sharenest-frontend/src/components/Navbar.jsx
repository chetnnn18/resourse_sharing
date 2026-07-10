import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { BsGrid1X2Fill, BsBell, BsBoxArrowRight, BsPeopleFill } from 'react-icons/bs';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.info('Logged out.');
    navigate('/');
  };

  const initials = user?.fullName?.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase() || '?';

  return (
    <nav className="navbar navbar-expand-lg sn-navbar">
      <div className="container-xl">
        <Link className="navbar-brand" to="/" id="nav-brand">🏫 ShareNest</Link>
        <button className="navbar-toggler border-0 text-white" type="button"
          data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }} />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto gap-1">
            <li><NavLink className="nav-link" to="/" end id="nav-home">Home</NavLink></li>
            <li><NavLink className="nav-link" to="/browse" id="nav-browse">Browse</NavLink></li>
          </ul>
          <ul className="navbar-nav align-items-center gap-2">
            {!user ? (
              <>
                <li><NavLink className="nav-link" to="/login" id="nav-login">Log In</NavLink></li>
                <li><Link to="/register" className="btn btn-sm btn-primary px-3" id="nav-register">Get Started</Link></li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                    className="nav-link d-flex align-items-center gap-1" id="nav-dashboard">
                    {user.role === 'ADMIN' ? <BsPeopleFill /> : <BsGrid1X2Fill />}
                    {user.role === 'ADMIN' ? 'Admin' : 'Dashboard'}
                  </NavLink>
                </li>
                <li className="dropdown">
                  <button className="btn d-flex align-items-center gap-2" id="userMenuBtn"
                    data-bs-toggle="dropdown" aria-expanded="false"
                    style={{ background: 'none', border: 'none', padding: 0 }}>
                    <div className="sn-avatar" style={{ width: 34, height: 34, fontSize: '.8rem' }}>{initials}</div>
                    <span className="text-white opacity-75 d-none d-lg-inline" style={{ fontSize: '.85rem', fontWeight: 500 }}>
                      {user.fullName?.split(' ')[0]}
                    </span>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow" style={{ borderRadius: 12, minWidth: 190 }}>
                    <li>
                      <div className="px-3 py-2">
                        <div className="fw-600" style={{ fontSize: '.9rem' }}>{user.fullName}</div>
                        <div className="text-muted" style={{ fontSize: '.78rem' }}>{user.email}</div>
                      </div>
                    </li>
                    <li><hr className="dropdown-divider my-1" /></li>
                    <li>
                      <button className="dropdown-item text-danger d-flex align-items-center gap-2"
                        onClick={handleLogout} id="nav-logout">
                        <BsBoxArrowRight /> Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
