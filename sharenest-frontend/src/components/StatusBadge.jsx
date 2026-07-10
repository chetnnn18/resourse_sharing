const STATUS_MAP = {
  AVAILABLE: { cls: 'sn-badge-available', label: 'Available'  },
  BORROWED:  { cls: 'sn-badge-borrowed',  label: 'Borrowed'   },
  RETURNED:  { cls: 'sn-badge-returned',  label: 'Returned'   },
  PENDING:   { cls: 'sn-badge-pending',   label: 'Pending'    },
  APPROVED:  { cls: 'sn-badge-approved',  label: 'Approved'   },
  REJECTED:  { cls: 'sn-badge-rejected',  label: 'Rejected'   },
  CANCELLED: { cls: 'sn-badge-cancelled', label: 'Cancelled'  },
};

export default function StatusBadge({ status }) {
  const cfg = STATUS_MAP[status] || { cls: '', label: status };
  return (
    <span className={`sn-badge ${cfg.cls}`}>
      <span style={{ width:6, height:6, borderRadius:'50%', background:'currentColor', display:'inline-block' }} />
      {cfg.label}
    </span>
  );
}
