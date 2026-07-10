import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { BsEye, BsEyeSlash, BsEnvelope, BsLock } from 'react-icons/bs';

export default function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const [form, setForm]     = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');

  useEffect(() => {
    if (user) {
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard', { replace: true });
    }
  }, [user, navigate]);

  if (user) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please enter email and password.'); return; }
    setLoading(true);
    try {
      const userData = await login(form.email, form.password);
      toast.success(`Welcome back, ${userData.fullName.split(' ')[0]}! 🎉`);
      navigate(from || (userData.role === 'ADMIN' ? '/admin' : '/dashboard'), { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sn-auth-page">
      <div className="sn-auth-card">
        <div className="text-center mb-4">
          <Link to="/" className="sn-auth-logo" id="auth-logo">🏫 ShareNest</Link>
          <h2 className="sn-auth-title mt-3">Welcome back</h2>
          <p className="sn-auth-subtitle">Sign in to your campus account</p>
        </div>

        {error && (
          <div className="alert alert-danger border-0 rounded-3 mb-3 py-2 px-3" style={{ fontSize:'.88rem' }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} id="login-form">
          <div className="mb-3">
            <label htmlFor="login-email" className="form-label">Email Address</label>
            <div className="input-group">
              <span className="input-group-text" style={{ background:'#F8FAFC', borderRight:'none', borderRadius:'8px 0 0 8px' }}>
                <BsEnvelope className="text-muted" />
              </span>
              <input id="login-email" name="email" type="email" className="form-control"
                style={{ borderLeft:'none', borderRadius:'0 8px 8px 0' }}
                placeholder="you@university.edu" value={form.email}
                onChange={(e) => { setForm({ ...form, email: e.target.value }); setError(''); }}
                autoComplete="email" required />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="login-password" className="form-label">Password</label>
            <div className="input-group">
              <span className="input-group-text" style={{ background:'#F8FAFC', borderRight:'none', borderRadius:'8px 0 0 8px' }}>
                <BsLock className="text-muted" />
              </span>
              <input id="login-password" name="password" type={showPwd ? 'text' : 'password'}
                className="form-control" style={{ borderLeft:'none', borderRight:'none' }}
                placeholder="Enter your password" value={form.password}
                onChange={(e) => { setForm({ ...form, password: e.target.value }); setError(''); }}
                autoComplete="current-password" required />
              <button type="button" className="input-group-text" id="toggle-pwd"
                style={{ background:'#F8FAFC', borderLeft:'none', borderRadius:'0 8px 8px 0', cursor:'pointer' }}
                onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <BsEyeSlash className="text-muted" /> : <BsEye className="text-muted" />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading} id="login-btn">
            {loading ? <><span className="spinner-border spinner-border-sm me-2" />Signing in…</> : 'Sign In'}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="mt-3 p-3 rounded-3" style={{ background:'#F0FDF4', border:'1px solid #BBF7D0' }}>
          <div style={{ fontSize:'.78rem', color:'#16A34A', fontWeight:600, marginBottom:'.25rem' }}>💡 Demo Credentials</div>
          <div style={{ fontSize:'.78rem', color:'#15803D' }}>
            Admin: admin@sharenest.com / admin123<br />
            User: alice@university.edu / student123
          </div>
        </div>

        <div className="sn-divider my-3">or</div>
        <p className="text-center text-muted mb-0" style={{ fontSize:'.9rem' }}>
          Don't have an account?{' '}
          <Link to="/register" className="text-primary fw-600" id="go-register">Create one free</Link>
        </p>
      </div>
    </div>
  );
}
