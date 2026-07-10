import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getItemById } from '../../api/itemsApi';
import { createBorrowRequest } from '../../api/requestsApi';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';
import { BsGeoAlt, BsPersonCircle, BsCalendar3, BsCurrencyRupee, BsArrowLeft, BsBoxSeam } from 'react-icons/bs';

const PLACEHOLDER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg width="600" height="350" viewBox="0 0 600 350" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="350" fill="#EFF6FF"/>
    <text x="300" y="185" text-anchor="middle" font-size="90" fill="#BFDBFE">📦</text>
  </svg>`
)}`;

export default function ResourceDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [item, setItem]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [borrowing, setBorrowing] = useState(false);
  const [borrowForm, setBorrowForm] = useState({ startDate:'', endDate:'', message:'' });

  useEffect(() => {
    getItemById(id)
      .then((r) => { setItem(r.data); document.title = `${r.data.title} – ShareNest`; })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (notFound) return (
    <div className="container py-5 text-center">
      <div style={{ fontSize:'4rem' }}>😕</div>
      <h3 className="mt-3">Resource not found</h3>
      <Link to="/browse" className="btn btn-primary mt-3">Back to Browse</Link>
    </div>
  );

  const isOwner  = user && item.owner?.id === user.id;
  const canBorrow = user && !isOwner && item.status === 'AVAILABLE' && item.approvalStatus === 'APPROVED';
  const imgSrc   = item.imageUrl
    ? (item.imageUrl.startsWith('http') ? item.imageUrl : `/uploads/${item.imageUrl}`)
    : null;
  const isFree   = !item.price || Number(item.price) === 0;

  const handleBorrow = async (e) => {
    e.preventDefault();
    if (!borrowForm.startDate || !borrowForm.endDate) { toast.error('Please select dates.'); return; }
    setBorrowing(true);
    try {
      await createBorrowRequest(id, {
        startDate: borrowForm.startDate,
        endDate:   borrowForm.endDate,
        message:   borrowForm.message,
      });
      toast.success('Borrow request sent! The owner will review it.');
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send request.');
    } finally {
      setBorrowing(false);
    }
  };

  return (
    <div style={{ background:'var(--bg)', minHeight:'100vh' }}>
      <div className="container-xl py-4">
        <button className="btn btn-sm btn-light mb-4 d-flex align-items-center gap-2"
          onClick={() => navigate(-1)} id="back-btn">
          <BsArrowLeft /> Back
        </button>

        <div className="row g-4">
          {/* Left */}
          <div className="col-lg-7">
            <div className="sn-card overflow-hidden">
              <div style={{ height:380, overflow:'hidden', background:'#EFF6FF' }}>
                <img src={imgSrc || PLACEHOLDER} alt={item.title}
                  style={{ width:'100%', height:'100%', objectFit:'cover' }}
                  onError={(e) => { e.target.src = PLACEHOLDER; }} />
              </div>
              <div className="p-4">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                  <div>
                    <span className="sn-tag">{item.category?.name}</span>
                    <h2 style={{ fontWeight:800, fontSize:'1.5rem', marginTop:'.5rem', marginBottom:'.25rem' }}>{item.title}</h2>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
                <p style={{ color:'var(--text-secondary)', lineHeight:1.7, fontSize:'.95rem' }}>{item.description}</p>
                <div className="row g-3 mt-2">
                  <div className="col-sm-6">
                    <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize:'.9rem' }}>
                      <BsGeoAlt style={{ color:'var(--primary)' }} />
                      <span><strong>Pickup:</strong> {item.location}</span>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize:'.9rem' }}>
                      <BsCurrencyRupee style={{ color:'var(--success)' }} />
                      <span><strong>Price:</strong> {isFree ? 'Free to Borrow' : `₹${item.price}`}</span>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize:'.9rem' }}>
                      <BsCalendar3 style={{ color:'var(--accent)' }} />
                      <span><strong>Listed:</strong> {new Date(item.createdAt).toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="col-lg-5 d-flex flex-column gap-4">
            {/* Owner card */}
            <div className="sn-card p-4">
              <h6 style={{ fontWeight:700, color:'var(--text-muted)', textTransform:'uppercase', fontSize:'.75rem', letterSpacing:'.08em', marginBottom:'1rem' }}>Listed By</h6>
              <div className="d-flex align-items-center gap-3">
                <div className="sn-avatar" style={{ width:52, height:52, fontSize:'1.1rem' }}>
                  {item.owner?.fullName?.split(' ').map((n) => n[0]).slice(0,2).join('').toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'1rem' }}>{item.owner?.fullName}</div>
                  <div style={{ color:'var(--text-muted)', fontSize:'.85rem' }}>
                    <BsPersonCircle className="me-1" />{item.owner?.email}
                  </div>
                  {item.owner?.phone && (
                    <div style={{ color:'var(--text-muted)', fontSize:'.85rem' }}>📞 {item.owner?.phone}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Borrow card */}
            <div className="sn-card p-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <BsBoxSeam style={{ color:'var(--primary)', fontSize:'1.2rem' }} />
                <h6 style={{ fontWeight:700, margin:0 }}>Borrow This Item</h6>
              </div>

              {!user && (
                <div className="alert alert-primary py-2 px-3 rounded-3 border-0 mb-0"
                  style={{ background:'var(--primary-light)', color:'var(--primary)', fontSize:'.88rem' }}>
                  Please <Link to="/login" state={{ from:{ pathname:`/resources/${id}` } }} className="fw-600">sign in</Link> to borrow this item.
                </div>
              )}

              {user && isOwner && (
                <div className="alert border-0 py-2 px-3 rounded-3 mb-0"
                  style={{ background:'#F1F5F9', color:'var(--text-muted)', fontSize:'.88rem' }}>
                  You own this resource.{' '}
                  <Link to="/dashboard/my-resources" className="fw-600">Manage it →</Link>
                </div>
              )}

              {user && !isOwner && item.status !== 'AVAILABLE' && (
                <div className="alert alert-warning border-0 py-2 px-3 rounded-3 mb-0" style={{ fontSize:'.88rem' }}>
                  This item is currently <strong>{item.status.toLowerCase()}</strong> and not available.
                </div>
              )}

              {canBorrow && !showForm && (
                <button className="btn btn-primary w-100 py-2" onClick={() => setShowForm(true)} id="borrow-btn">
                  Request to Borrow
                </button>
              )}

              {canBorrow && showForm && (
                <form onSubmit={handleBorrow} id="borrow-form">
                  <div className="mb-3">
                    <label htmlFor="b-start" className="form-label">Start Date</label>
                    <input id="b-start" type="date" className="form-control"
                      min={new Date().toISOString().split('T')[0]}
                      value={borrowForm.startDate}
                      onChange={(e) => setBorrowForm({ ...borrowForm, startDate:e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="b-end" className="form-label">End Date</label>
                    <input id="b-end" type="date" className="form-control"
                      min={borrowForm.startDate || new Date().toISOString().split('T')[0]}
                      value={borrowForm.endDate}
                      onChange={(e) => setBorrowForm({ ...borrowForm, endDate:e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="b-message" className="form-label">Message (optional)</label>
                    <textarea id="b-message" className="form-control" rows={3}
                      placeholder="Why do you need this item?"
                      value={borrowForm.message}
                      onChange={(e) => setBorrowForm({ ...borrowForm, message:e.target.value })} />
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary flex-fill" disabled={borrowing} id="submit-borrow">
                      {borrowing ? 'Sending…' : 'Send Request'}
                    </button>
                    <button type="button" className="btn btn-light" onClick={() => setShowForm(false)} id="cancel-borrow">Cancel</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
