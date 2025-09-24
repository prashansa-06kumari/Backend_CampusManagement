import React, { useMemo, useState } from 'react';
import { UserCheck, Search, Plus, Edit, Trash2 } from 'lucide-react';
import './FacultyPages.css';
import { useData } from '../../../contexts/DataContext';

const emptyRecord = { id: null, date: '', course: '', present: 0, total: 0, student: '', status: 'present' };

const FacultyAttendance = () => {
  const [records, setRecords] = useState([
    { id: 1, date: '2025-09-10', course: 'Calculus I', present: 48, total: 52 },
    { id: 2, date: '2025-09-11', course: 'Statistics', present: 35, total: 38 },
  ]);
  const { addAttendanceRecord } = useData();
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyRecord);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return records.filter(r => r.course.toLowerCase().includes(q) || r.date.includes(q));
  }, [records, query]);

  const openCreate = () => { setIsEditing(false); setForm(emptyRecord); setShowModal(true); };
  const openEdit = (r) => { setIsEditing(true); setForm(r); setShowModal(true); };
  const remove = (id) => setRecords(prev => prev.filter(r => r.id !== id));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.date || !form.course) return;
    if (isEditing) setRecords(prev => prev.map(r => r.id === form.id ? { ...form } : r));
    else {
      const nextId = (records.length ? Math.max(...records.map(r => r.id)) : 0) + 1;
      const newRec = { ...form, id: nextId };
      setRecords(prev => [...prev, newRec]);
      // Publish to shared context so Student dashboards can reflect per-student or aggregate attendance
      addAttendanceRecord({ date: form.date, course: form.course, present: form.present, total: form.total, student: form.student, status: form.status });
    }
    setShowModal(false);
    setForm(emptyRecord);
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge success"><UserCheck size={18} /></div>
          <h2>Attendance</h2>
        </div>
        <p className="page-subtitle">Record and review attendance</p>
      </div>

      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="controls">
          <div className="search"><span className="icon">🔍</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search attendance..." /></div>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Record</button>
      </div>

      <div className="premium-table">
        <div className="table-header"><div className="table-title">Recent Attendance</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Course</th>
                <th>Present</th>
                <th>Total</th>
                <th>%</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>{r.date}</td>
                  <td>{r.course}</td>
                  <td>{r.present}</td>
                  <td>{r.total}</td>
                  <td>{r.total ? Math.round((r.present/r.total)*100) : 0}%</td>
                  <td className="actions">
                    <button className="btn-icon" title="Edit" onClick={() => openEdit(r)}><Edit size={16} /></button>
                    <button className="btn-icon" title="Delete" onClick={() => remove(r.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="6" style={{ color: 'var(--text-secondary)', padding: 16 }}>No records.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>{isEditing ? 'Edit Attendance' : 'Add Attendance'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div><label>Date</label><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></div>
              <div><label>Course</label><input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} required /></div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <label>Student (optional)</label>
                  <input value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} placeholder="Student name for individual mark" />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1 }}><label>Present</label><input type="number" value={form.present} onChange={(e) => setForm({ ...form, present: Number(e.target.value) })} /></div>
                <div style={{ flex: 1 }}><label>Total</label><input type="number" value={form.total} onChange={(e) => setForm({ ...form, total: Number(e.target.value) })} /></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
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

export default FacultyAttendance;
