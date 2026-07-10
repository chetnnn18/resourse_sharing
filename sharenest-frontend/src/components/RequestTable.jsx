import StatusBadge from './StatusBadge';
import EmptyState from './EmptyState';

export default function RequestTable({ requests = [], role = 'borrower', onAction }) {
  if (!requests.length) {
    return <EmptyState icon="📋" title="No requests found" text="No borrow requests to display." />;
  }

  return (
    <div className="sn-table">
      <div className="table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>#</th><th>Item</th>
              {role === 'owner'    && <th>Borrower</th>}
              {role === 'borrower' && <th>Owner</th>}
              <th>From</th><th>To</th><th>Status</th>
              {onAction && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {requests.map((req, i) => (
              <tr key={req.id}>
                <td className="text-muted">{i + 1}</td>
                <td>
                  <div className="fw-600">{req.item?.title}</div>
                  <div style={{ fontSize: '.78rem', color: 'var(--text-muted)' }}>{req.item?.category?.name}</div>
                </td>
                {role === 'owner' && (
                  <td>
                    <div className="fw-600">{req.borrower?.fullName}</div>
                    <div style={{ fontSize: '.78rem', color: 'var(--text-muted)' }}>{req.borrower?.email}</div>
                  </td>
                )}
                {role === 'borrower' && (
                  <td><div className="fw-600">{req.item?.owner?.fullName}</div></td>
                )}
                <td style={{ fontSize: '.85rem' }}>{req.startDate}</td>
                <td style={{ fontSize: '.85rem' }}>{req.endDate}</td>
                <td><StatusBadge status={req.status} /></td>
                {onAction && (
                  <td>
                    <div className="d-flex gap-1 flex-wrap">
                      {role === 'owner' && req.status === 'PENDING' && (<>
                        <button className="btn btn-sm btn-success" onClick={() => onAction('approve', req.id)} id={`approve-${req.id}`}>✓</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => onAction('reject', req.id)} id={`reject-${req.id}`}>✕</button>
                      </>)}
                      {role === 'owner' && req.status === 'APPROVED' && (
                        <button className="btn btn-sm btn-outline-primary" onClick={() => onAction('return', req.id)} id={`return-${req.id}`}>↩ Return</button>
                      )}
                      {role === 'borrower' && req.status === 'PENDING' && (
                        <button className="btn btn-sm btn-outline-secondary" onClick={() => onAction('cancel', req.id)} id={`cancel-${req.id}`}>Cancel</button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
