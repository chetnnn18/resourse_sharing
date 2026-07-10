import { useEffect, useState } from 'react';
import { getMyItems, createItem, updateItem, deleteItem } from '../../api/itemsApi';
import { getCategories } from '../../api/categoriesApi';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';
import { BsPlusLg, BsPencil, BsTrash } from 'react-icons/bs';

const EMPTY_FORM = { title:'', description:'', location:'', imageUrl:'', price:'0', categoryId:'', status:'AVAILABLE' };

export default function MyResources() {
  const [items, setItems]       = useState([]);
  const [categories, setCats]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [saving, setSaving]     = useState(false);
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    setLoading(true);
    Promise.all([getMyItems(), getCategories()])
      .then(([i, c]) => { setItems(i.data); setCats(c.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({
      title: item.title, description: item.description, location: item.location,
      imageUrl: item.imageUrl || '', price: String(item.price || 0),
      categoryId: String(item.category?.id || ''), status: item.status || 'AVAILABLE',
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.location || !form.categoryId) {
      toast.error('Please fill all required fields.');
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price || 0), categoryId: Number(form.categoryId) };
      if (editItem) await updateItem(editItem.id, payload);
      else          await createItem(payload);
      toast.success(editItem ? 'Resource updated!' : 'Resource submitted for approval!');
      setShowModal(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    setDeleting(id);
    try {
      await deleteItem(id);
      toast.success('Resource deleted.');
      load();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Delete failed.');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <span className="text-muted" style={{ fontSize:'.9rem' }}>{items.length} resource{items.length !== 1 ? 's' : ''}</span>
        <button className="btn btn-primary d-flex align-items-center gap-2" onClick={openCreate} id="add-resource-btn">
          <BsPlusLg /> Add Resource
        </button>
      </div>

      {items.length === 0 ? (
        <EmptyState icon="📦" title="No resources yet"
          text="Start sharing resources with your campus community."
          action={<button className="btn btn-primary" onClick={openCreate}>Add Your First Resource</button>} />
      ) : (
        <div className="sn-table">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr><th>Title</th><th>Category</th><th>Price</th><th>Status</th><th>Approval</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="fw-600">{item.title}</div>
                      <div style={{ fontSize:'.78rem', color:'var(--text-muted)' }}>📍 {item.location}</div>
                    </td>
                    <td><span className="sn-tag">{item.category?.name}</span></td>
                    <td style={{ fontSize:'.9rem' }}>{Number(item.price) === 0 ? 'Free' : `₹${item.price}`}</td>
                    <td><StatusBadge status={item.status} /></td>
                    <td><StatusBadge status={item.approvalStatus} /></td>
                    <td>
                      <div className="d-flex gap-1">
                        <button className="btn btn-sm btn-outline-primary" onClick={() => openEdit(item)} id={`edit-${item.id}`}>
                          <BsPencil />
                        </button>
                        <button className="btn btn-sm btn-outline-danger" disabled={deleting === item.id}
                          onClick={() => handleDelete(item.id)} id={`delete-${item.id}`}>
                          {deleting === item.id ? '…' : <BsTrash />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal fade show d-block" style={{ background:'rgba(0,0,0,.45)' }}>
          <div className="modal-dialog modal-lg modal-dialog-scrollable modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-700">{editItem ? 'Edit Resource' : 'Add New Resource'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)} id="modal-close" />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label" htmlFor="m-title">Title <span className="text-danger">*</span></label>
                      <input id="m-title" className="form-control" required placeholder="e.g. Advanced Mathematics Textbook"
                        value={form.title} onChange={(e) => setForm({...form, title:e.target.value})} />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="m-desc">Description <span className="text-danger">*</span></label>
                      <textarea id="m-desc" className="form-control" rows={3} required
                        placeholder="Describe the resource, its condition, etc."
                        value={form.description} onChange={(e) => setForm({...form, description:e.target.value})} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="m-cat">Category <span className="text-danger">*</span></label>
                      <select id="m-cat" className="form-select" required value={form.categoryId}
                        onChange={(e) => setForm({...form, categoryId:e.target.value})}>
                        <option value="">Select category</option>
                        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="m-price">Price (₹) — 0 for free</label>
                      <input id="m-price" type="number" min="0" step="0.01" className="form-control"
                        value={form.price} onChange={(e) => setForm({...form, price:e.target.value})} />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="m-loc">Pickup Location <span className="text-danger">*</span></label>
                      <input id="m-loc" className="form-control" required placeholder="e.g. Hostel Block A, Room 101"
                        value={form.location} onChange={(e) => setForm({...form, location:e.target.value})} />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="m-img">Image URL (optional)</label>
                      <input id="m-img" className="form-control" placeholder="https://…"
                        value={form.imageUrl} onChange={(e) => setForm({...form, imageUrl:e.target.value})} />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-light" onClick={() => setShowModal(false)} id="modal-cancel">Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={saving} id="modal-save">
                    {saving ? 'Saving…' : editItem ? 'Update Resource' : 'Submit for Approval'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
