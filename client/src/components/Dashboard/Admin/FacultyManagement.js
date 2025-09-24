import React, { useEffect, useMemo, useState } from 'react';
import { UserCheck, Plus, Edit, Trash2, Search } from 'lucide-react';
import { AdminAPI } from '../../../api';
import toast from 'react-hot-toast';

const emptyForm = { id: null, name: '', email: '', department: '', load: '' };

const FacultyManagement = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    AdminAPI.listFaculty()
      .then(setFaculty)
      .catch(() => toast.error('Failed to load faculty'))
      .finally(() => setLoading(false));
  }, []);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [isEditing, setIsEditing] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return faculty.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.email.toLowerCase().includes(q) ||
      f.department.toLowerCase().includes(q) ||
      f.load.toLowerCase().includes(q)
    );
  }, [faculty, query]);

  const openCreate = () => {
    setIsEditing(false);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (f) => {
    setIsEditing(true);
    setForm(f);
    setShowModal(true);
  };

  const remove = async (id) => {
    try {
      await AdminAPI.deleteFaculty(id);
      setFaculty(prev => prev.filter(f => f._id !== id));
      toast.success('Deleted');
    } catch (e) {
      toast.error('Delete failed');
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    try {
      if (isEditing) {
        const updated = await AdminAPI.updateFaculty(form._id, form);
        setFaculty(prev => prev.map(f => (f._id === updated._id ? updated : f)));
        toast.success('Saved');
      } else {
        const created = await AdminAPI.createFaculty(form);
        setFaculty(prev => [created, ...prev]);
        toast.success('Created');
      }
      setShowModal(false);
      setForm(emptyForm);
    } catch (err) {
      toast.error('Save failed');
    }
  };

  return (
    <div className="management-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="title-wrap">
          <div className="icon-badge success"><UserCheck size={18} /></div>
          <h2>Faculty Management</h2>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search faculty..."
              style={{
                padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)', color: 'var(--text-primary)'
              }}
            />
          </div>
          <button className="btn btn-primary" onClick={openCreate}>
            <Plus size={16} /> Add Faculty
          </button>
        </div>
      </div>

      <div className="page-body">
        <div className="premium-table">
          <div className="table-header">
            <div className="table-title">Faculty</div>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Teaching Load</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && (<tr><td colSpan="5" style={{ padding: 16 }}>Loading...</td></tr>)}
                {!loading && filtered.map((f) => (
                  <tr key={f._id}>
                    <td>{f.name}</td>
                    <td>{f.email}</td>
                    <td>{f.department}</td>
                    <td>{f.load}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" onClick={() => openEdit(f)} title="Edit">
                          <Edit size={16} />
                        </button>
                        <button className="btn-icon" onClick={() => remove(f._id)} title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ color: 'var(--text-secondary)', padding: 16 }}>
                      No faculty found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="modal-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 16, padding: 20, width: 420 }}>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>{isEditing ? 'Edit Faculty' : 'Add Faculty'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Department</label>
                <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Teaching Load</label>
                <input value={form.load} onChange={(e) => setForm({ ...form, load: e.target.value })} placeholder="e.g., 3 courses" style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{isEditing ? 'Save' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyManagement;
