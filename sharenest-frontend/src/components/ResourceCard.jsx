import { Link } from 'react-router-dom';
import { BsGeoAlt, BsPersonCircle } from 'react-icons/bs';
import StatusBadge from './StatusBadge';

const PLACEHOLDER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg width="400" height="200" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#EFF6FF"/>
    <text x="200" y="105" text-anchor="middle" font-size="60" fill="#BFDBFE">📦</text>
  </svg>`
)}`;

export default function ResourceCard({ item }) {
  const imgSrc = item.imageUrl
    ? (item.imageUrl.startsWith('http') ? item.imageUrl : `/uploads/${item.imageUrl}`)
    : null;

  const isFree = !item.price || item.price === '0.00' || Number(item.price) === 0;

  return (
    <div className="sn-resource-card">
      <div className="sn-resource-card-img">
        {imgSrc
          ? <img src={imgSrc} alt={item.title} onError={(e) => { e.target.src = PLACEHOLDER; }} />
          : <span>📦</span>}
      </div>
      <div className="sn-resource-card-body">
        <span className="sn-tag mb-2 d-inline-block">{item.category?.name}</span>
        <h6 className="sn-resource-card-title">{item.title}</h6>
        <p className="sn-resource-card-meta mb-1"><BsGeoAlt /> {item.location}</p>
        <p className="sn-resource-card-meta mb-1"><BsPersonCircle /> {item.owner?.fullName}</p>
        <div className="mt-2"><StatusBadge status={item.status} /></div>
      </div>
      <div className="sn-resource-card-footer">
        <span className={`sn-price ${isFree ? 'free' : ''}`}>{isFree ? 'Free' : `₹${item.price}`}</span>
        <Link to={`/resources/${item.id}`} className="btn btn-sm btn-primary" id={`view-item-${item.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}
