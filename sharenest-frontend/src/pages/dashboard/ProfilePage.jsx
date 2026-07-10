import { useAuth } from '../../context/AuthContext';
import { BsPersonBadge, BsEnvelope, BsTelephone, BsGeoAlt, BsShieldCheck, BsClock } from 'react-icons/bs';

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;
  const initials = user.fullName?.split(' ').map((n) => n[0]).slice(0,2).join('').toUpperCase();
  const fields = [
    { icon:<BsPersonBadge />, label:'Full Name',    value:user.fullName  },
    { icon:<BsEnvelope />,    label:'Email',         value:user.email     },
    { icon:<BsTelephone />,   label:'Phone',         value:user.phone     },
    { icon:<BsGeoAlt />,      label:'Address',       value:user.address   },
    { icon:<BsShieldCheck />, label:'Role',          value:user.role==='ADMIN'?'⚡ Admin':'👤 Student' },
    { icon:<BsClock />,       label:'Member Since',  value:user.createdAt?new Date(user.createdAt).toLocaleDateString('en-IN',{dateStyle:'long'}):'—' },
  ];
  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="sn-card p-4 text-center">
          <div className="mx-auto mb-3 d-flex align-items-center justify-content-center"
            style={{ width:100,height:100,borderRadius:'50%',background:'linear-gradient(135deg,var(--primary),var(--accent))',color:'#fff',fontSize:'2.5rem',fontWeight:800 }}>
            {initials}
          </div>
          <h4 style={{ fontWeight:800 }}>{user.fullName}</h4>
          <p className="text-muted mb-2" style={{ fontSize:'.9rem' }}>{user.email}</p>
          <span className={`sn-badge ${user.role==='ADMIN'?'sn-badge-pending':'sn-badge-available'}`}>
            {user.role==='ADMIN'?'⚡ Administrator':'👤 Student'}
          </span>
          <div className="mt-4 pt-3 border-top">
            <p className="mb-1" style={{ fontSize:'.75rem', color:'var(--text-muted)', textTransform:'uppercase', fontWeight:700, letterSpacing:'.08em' }}>Status</p>
            <span className="sn-badge sn-badge-available">✓ Active</span>
          </div>
        </div>
      </div>
      <div className="col-lg-8">
        <div className="sn-card p-4">
          <h6 style={{ fontWeight:700, marginBottom:'1.5rem', color:'var(--text-muted)', textTransform:'uppercase', fontSize:'.75rem', letterSpacing:'.08em' }}>Account Information</h6>
          <div className="row g-4">
            {fields.map((f) => (
              <div key={f.label} className="col-sm-6">
                <div style={{ display:'flex', alignItems:'flex-start', gap:'.75rem' }}>
                  <div style={{ width:36,height:36,borderRadius:8,flexShrink:0,background:'var(--primary-light)',color:'var(--primary)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem' }}>{f.icon}</div>
                  <div>
                    <div style={{ fontSize:'.73rem', color:'var(--text-muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:'.05em', marginBottom:'.15rem' }}>{f.label}</div>
                    <div style={{ fontWeight:600, color:'var(--text-primary)', fontSize:'.92rem' }}>{f.value||'—'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-top">
            <div className="alert border-0 py-2 px-3 rounded-3 mb-0" style={{ background:'var(--primary-light)', color:'var(--primary)', fontSize:'.85rem' }}>
              <strong>ℹ️</strong> To update your profile information, please contact your campus administrator.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
