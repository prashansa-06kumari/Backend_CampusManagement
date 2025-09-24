import React, { useMemo, useState } from 'react';
import { Calendar, Plus, Search, Trash2 } from 'lucide-react';

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];

const StudentTimetable = () => {
  const [week, setWeek] = useState([
    { day: 'Monday', classes: [
      { id: 1, time: '09:00 - 10:30', course: 'Mathematics', room: 'S-201' },
      { id: 2, time: '11:00 - 12:30', course: 'Computer Science', room: 'C-205' },
    ]},
    { day: 'Tuesday', classes: [
      { id: 3, time: '02:00 - 05:00', course: 'Physics Lab', room: 'Lab-3' },
    ]},
    { day: 'Wednesday', classes: [
      { id: 4, time: '09:00 - 10:30', course: 'Mathematics', room: 'S-201' },
      { id: 5, time: '11:00 - 12:30', course: 'Computer Science', room: 'C-205' },
    ]},
    { day: 'Thursday', classes: [
      { id: 6, time: '02:00 - 05:00', course: 'Physics Lab', room: 'Lab-3' },
    ]},
    { day: 'Friday', classes: [
      { id: 7, time: '01:00 - 02:30', course: 'English', room: 'H-105' },
      { id: 8, time: '02:30 - 04:00', course: 'History', room: 'H-203' },
    ]},
  ]);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ day: 'Monday', time: '', course: '', room: '' });

  const flattened = useMemo(() => {
    const q = query.toLowerCase();
    const rows = [];
    week.forEach(d => d.classes.forEach(c => rows.push({ day: d.day, ...c })));
    return rows.filter(r =>
      r.day.toLowerCase().includes(q) || r.course.toLowerCase().includes(q) || r.time.includes(q) || r.room.toLowerCase().includes(q)
    );
  }, [week, query]);

  const remove = (id) => {
    setWeek(prev => prev.map(d => ({ ...d, classes: d.classes.filter(c => c.id !== id) })));
  };
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.day || !form.time || !form.course) return;
    const newClass = { id: Date.now(), time: form.time, course: form.course, room: form.room };
    setWeek(prev => prev.map(d => d.day === form.day ? { ...d, classes: [...d.classes, newClass] } : d));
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
        <p className="page-subtitle">Your weekly class schedule</p>
      </div>

      <div className="page-body">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search (day, course, time, room)..."
                     style={{ padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Add Class</button>
        </div>

        <div className="premium-table">
          <div className="table-header"><div className="table-title">This Week</div></div>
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
                {flattened.map((r) => (
                  <tr key={r.id}>
                    <td>{r.day}</td>
                    <td>{r.time}</td>
                    <td>{r.course}</td>
                    <td>{r.room}</td>
                    <td>
                      <button className="btn-icon" onClick={() => remove(r.id)} title="Delete"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
                {flattened.length === 0 && (
                  <tr><td colSpan="5" style={{ color: 'var(--text-secondary)', padding: 16 }}>No classes found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="modal-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 16, padding: 20, width: 460 }}>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>Add Class</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Day</label>
                <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  {days.map(d => (<option key={d} value={d}>{d}</option>))}
                </select>
              </div>
              <div>
                <label>Time</label>
                <input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="09:00 - 10:30" required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Course</label>
                <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Room</label>
                <input value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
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

export default StudentTimetable;
