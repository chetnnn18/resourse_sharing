import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../../api/authApi';
import { toast } from 'react-toastify';
import { BsEye, BsEyeSlash, BsPersonBadge, BsEnvelope, BsLock, BsTelephone, BsGeoAlt } from 'react-icons/bs';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName:'', email:'', password:'', phone:'', address:'' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors]   = useState({});

  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors({ ...errors, [e.target.name]:'' }); };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!form.email.trim())    e.email    = 'Email is required.';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (!form.phone.trim())    e.phone    = 'Phone number is required.';
    if (!form.address.trim())  e.address  = 'Address is required.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await register(form);
      toast.success('Registered! Please log in.');
      navigate('/login');
    } catch (err) {
      setErrors({ general: err.response?.data?.error || 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ id, name, label, type='text', icon, placeholder }) => (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{label}</label>
      <div className="input-group">
        <span className="input-group-text" style={{ background:'#F8FAFC', borderRight:'none', borderRadius:'8px 0 0 8px' }}>{icon}</span>
        <input id={id} name={name} type={type}
          className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
          style={{ borderLeft:'none', borderRadius:'0 8px 8px 0' }}
          placeholder={placeholder} value={form[name]} onChange={change} />
        {errors[name] && <div className="invalid-feedback d-block">{errors[name]}</div>}
      </div>
    </div>
  );

  return (
    <div className="sn-auth-page">
      <div className="sn-auth-card" style={{ maxWidth: 520 }}>
        <div className="text-center mb-4">
          <Link to="/" className="sn-auth-logo" id="auth-logo-reg">🏫 ShareNest</Link>
          <h2 className="sn-auth-title mt-3">Create your account</h2>
          <p className="sn-auth-subtitle">Join your campus community for free</p>
        </div>
        {errors.general && (
          <div className="alert alert-danger border-0 rounded-3 mb-3 py-2 px-3" style={{ fontSize:'.88rem' }}>{errors.general}</div>
        )}
        <form onSubmit={handleSubmit} id="register-form">
          <Field id="reg-name"    name="fullName" label="Full Name"           icon={<BsPersonBadge className="text-muted" />} placeholder="Priya Sharma" />
          <Field id="reg-email"   name="email"    label="Email Address" type="email" icon={<BsEnvelope className="text-muted" />} placeholder="you@university.edu" />
          {/* Password with show/hide */}
          <div className="mb-3">
            <label htmlFor="reg-password" className="form-label">Password</label>
            <div className="input-group">
              <span className="input-group-text" style={{ background:'#F8FAFC', borderRight:'none', borderRadius:'8px 0 0 8px' }}><BsLock className="text-muted" /></span>
              <input id="reg-password" name="password" type={showPwd ? 'text' : 'password'}
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                style={{ borderLeft:'none', borderRight:'none' }}
                placeholder="Minimum 6 characters" value={form.password} onChange={change} />
              <button type="button" className="input-group-text" id="reg-toggle-pwd"
                style={{ background:'#F8FAFC', borderLeft:'none', borderRadius:'0 8px 8px 0', cursor:'pointer' }}
                onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <BsEyeSlash className="text-muted" /> : <BsEye className="text-muted" />}
              </button>
            </div>
            {errors.password && <div className="text-danger mt-1" style={{ fontSize:'.8rem' }}>{errors.password}</div>}
          </div>
          <Field id="reg-phone"   name="phone"   label="Phone Number" type="tel" icon={<BsTelephone className="text-muted" />} placeholder="+91 98765 43210" />
          <Field id="reg-address" name="address" label="Campus / Hostel Address" icon={<BsGeoAlt className="text-muted" />} placeholder="Hostel Block C, Room 204" />
          <button type="submit" className="btn btn-primary w-100 py-2 mt-1" disabled={loading} id="register-btn">
            {loading ? <><span className="spinner-border spinner-border-sm me-2" />Creating account…</> : 'Create Account'}
          </button>
        </form>
        <div className="sn-divider my-3">or</div>
        <p className="text-center text-muted mb-0" style={{ fontSize:'.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" className="text-primary fw-600" id="go-login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
