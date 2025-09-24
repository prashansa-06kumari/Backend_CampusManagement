import React, { useMemo, useState } from 'react';
import { Calendar, Plus, Search, Trash2 } from 'lucide-react';
import './FacultyPages.css';

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];

const FacultyTimetable = () => {
  const [rows, setRows] = useState([
    { id: 1, day: 'Monday', time: '09:00 - 10:30', course: 'Calculus I', room: 'C-205' },
    { id: 2, day: 'Tuesday', time: '02:00 - 05:00', course: 'Physics Lab', room: 'Lab-3' },
    { id: 3, day: 'Wednesday', time: '11:00 - 12:30', course: 'Statistics', room: 'S-105' },
  ]);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ day: 'Monday', time: '', course: '', room: '' });

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return rows.filter(r => r.day.toLowerCase().includes(q) || r.course.toLowerCase().includes(q) || r.time.includes(q) || r.room.toLowerCase().includes(q));
  }, [rows, query]);

  const remove = (id) => setRows(prev => prev.filter(r => r.id !== id));
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.day || !form.time || !form.course) return;
    setRows(prev => [...prev, { id: Date.now(), ...form }]);
    setShowModal(false);
    setForm({ day: 'Monday', time: '', course: '', room: '' });
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge primary"><Calendar size={18} /></div>
          <h2>Timetable</h2>
        </div>
        <p className="page-subtitle">Plan your weekly schedule</p>
      </div>

      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="controls">
          <div className="search"><span className="icon">🔍</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search timetable..." /></div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Add Slot</button>
      </div>

      <div className="premium-table">
        <div className="table-header"><div className="table-title">Weekly</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Course</th>
                <th>Room</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>{r.day}</td>
                  <td>{r.time}</td>
                  <td>{r.course}</td>
                  <td>{r.room}</td>
                  <td><button className="btn-icon" onClick={() => remove(r.id)} title="Delete"><Trash2 size={16} /></button></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="5" style={{ color: 'var(--text-secondary)', padding: 16 }}>No classes found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>Add Slot</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Day</label>
                <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })}>
                  {days.map(d => (<option key={d} value={d}>{d}</option>))}
                </select>
              </div>
              <div>
                <label>Time</label>
                <input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="09:00 - 10:30" required />
              </div>
              <div>
                <label>Course</label>
                <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} required />
              </div>
              <div>
                <label>Room</label>
                <input value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyTimetable;
