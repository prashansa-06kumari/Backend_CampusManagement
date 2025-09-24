import React, { useEffect, useMemo, useState } from 'react';
import { Users, Plus, Edit, Trash2, Search } from 'lucide-react';
import { AdminAPI } from '../../../api';
import toast from 'react-hot-toast';

const emptyForm = { id: null, name: '', email: '', course: '', year: '' };

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    AdminAPI.listStudents()
      .then(setStudents)
      .catch(() => toast.error('Failed to load students'))
      .finally(() => setLoading(false));
  }, []);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [isEditing, setIsEditing] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return students.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.course.toLowerCase().includes(q) ||
      String(s.year).includes(q)
    );
  }, [students, query]);

  const openCreate = () => {
    setIsEditing(false);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (s) => {
    setIsEditing(true);
    setForm(s);
    setShowModal(true);
  };

  const remove = async (id) => {
    try {
      await AdminAPI.deleteStudent(id);
      setStudents(prev => prev.filter(s => s._id !== id));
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
        const updated = await AdminAPI.updateStudent(form._id, form);
        setStudents(prev => prev.map(s => (s._id === updated._id ? updated : s)));
        toast.success('Saved');
      } else {
        const created = await AdminAPI.createStudent(form);
        setStudents(prev => [created, ...prev]);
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
          <div className="icon-badge primary"><Users size={18} /></div>
          <h2>Student Management</h2>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search students..."
              style={{
                padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)', color: 'var(--text-primary)'
              }}
            />
          </div>
          <button className="btn btn-primary" onClick={openCreate}>
            <Plus size={16} /> Add Student
          </button>
        </div>
      </div>

      <div className="page-body">
        <div className="premium-table">
          <div className="table-header">
            <div className="table-title">Students</div>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan="5" style={{ padding: 16 }}>Loading...</td></tr>
                )}
                {!loading && filtered.map((s) => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.course}</td>
                    <td>{s.year}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" onClick={() => openEdit(s)} title="Edit">
                          <Edit size={16} />
                        </button>
                        <button className="btn-icon" onClick={() => remove(s._id)} title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ color: 'var(--text-secondary)', padding: 16 }}>
                      No students found.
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
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>{isEditing ? 'Edit Student' : 'Add Student'}</h3>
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
                <label>Course</label>
                <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Year</label>
                <input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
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

export default StudentManagement;
