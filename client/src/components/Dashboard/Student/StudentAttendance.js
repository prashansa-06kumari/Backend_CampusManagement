import React, { useMemo, useState } from 'react';
import { UserCheck, Plus, Edit, Trash2, Search } from 'lucide-react';

const emptyForm = { id: null, date: '', course: '', status: 'Present' };

const StudentAttendance = () => {
  const [records, setRecords] = useState([
    { id: 1, date: '2025-09-10', status: 'Present', course: 'Mathematics' },
    { id: 2, date: '2025-09-11', status: 'Present', course: 'Physics' },
    { id: 3, date: '2025-09-12', status: 'Absent', course: 'Chemistry' },
    { id: 4, date: '2025-09-13', status: 'Present', course: 'English' },
  ]);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return records.filter(r => r.course.toLowerCase().includes(q) || r.status.toLowerCase().includes(q) || r.date.includes(q));
  }, [records, query]);

  const openCreate = () => { setIsEditing(false); setForm(emptyForm); setShowModal(true); };
  const openEdit = (r) => { setIsEditing(true); setForm(r); setShowModal(true); };
  const remove = (id) => setRecords(prev => prev.filter(r => r.id !== id));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.date || !form.course) return;
    if (isEditing) {
      setRecords(prev => prev.map(r => (r.id === form.id ? { ...form, id: r.id } : r)));
    } else {
      const nextId = (records.length ? Math.max(...records.map(r => r.id)) : 0) + 1;
      setRecords(prev => [...prev, { ...form, id: nextId }]);
    }
    setShowModal(false);
    setForm(emptyForm);
  };

  return (
    <div className="management-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="title-wrap">
          <div className="icon-badge success"><UserCheck size={18} /></div>
          <h2>Attendance</h2>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search attendance..."
                   style={{ padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          </div>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Record</button>
        </div>
      </div>

      <div className="page-body">
        <div className="premium-table">
          <div className="table-header"><div className="table-title">Attendance Records</div></div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td>{r.date}</td>
                    <td>{r.course}</td>
                    <td>
                      <span className={`status-badge ${r.status === 'Present' ? 'ongoing' : 'upcoming'}`}>{r.status}</span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" onClick={() => openEdit(r)} title="Edit"><Edit size={16} /></button>
                        <button className="btn-icon" onClick={() => remove(r.id)} title="Delete"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan="4" style={{ color: 'var(--text-secondary)', padding: 16 }}>No records found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="modal-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 16, padding: 20, width: 460 }}>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>{isEditing ? 'Edit Record' : 'Add Record'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Course</label>
                <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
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

export default StudentAttendance;
