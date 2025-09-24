import React, { useMemo, useState } from 'react';
import { Megaphone, Plus, Edit, Trash2, Search } from 'lucide-react';
import './FacultyPages.css';

const emptyNotice = { id: null, title: '', message: '', course: '', date: '' };

const FacultyAnnouncements = () => {
  const [notices, setNotices] = useState([
    { id: 1, title: 'Exam Schedule', message: 'Midterm exam next week.', course: 'Calculus I', date: '2025-10-02' },
    { id: 2, title: 'Lab Safety', message: 'Follow safety protocol in lab.', course: 'Physics Lab', date: '2025-10-05' },
  ]);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyNotice);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return notices.filter(n => n.title.toLowerCase().includes(q) || n.message.toLowerCase().includes(q) || n.course.toLowerCase().includes(q));
  }, [notices, query]);

  const openCreate = () => { setIsEditing(false); setForm(emptyNotice); setShowModal(true); };
  const openEdit = (n) => { setIsEditing(true); setForm(n); setShowModal(true); };
  const remove = (id) => setNotices(prev => prev.filter(n => n.id !== id));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.course) return;
    if (isEditing) setNotices(prev => prev.map(n => n.id === form.id ? { ...form } : n));
    else { const nextId = (notices.length ? Math.max(...notices.map(n => n.id)) : 0) + 1; setNotices(prev => [...prev, { ...form, id: nextId }]); }
    setShowModal(false);
    setForm(emptyNotice);
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge primary"><Megaphone size={18} /></div>
          <h2>Announcements</h2>
        </div>
        <p className="page-subtitle">Share updates with your students</p>
      </div>

      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="controls">
          <div className="search"><span className="icon">🔍</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search announcements..." /></div>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> New Announcement</button>
      </div>

      <div className="cards-grid">
        {filtered.map(n => (
          <div key={n.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4>{n.title}</h4>
                <div className="muted">{n.course} • {n.date}</div>
              </div>
              <div className="actions">
                <button className="btn-icon" title="Edit" onClick={() => openEdit(n)}><Edit size={16} /></button>
                <button className="btn-icon" title="Delete" onClick={() => remove(n.id)}><Trash2 size={16} /></button>
              </div>
            </div>
            <p style={{ marginTop: 8 }}>{n.message}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card">No announcements found.</div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>{isEditing ? 'Edit Announcement' : 'New Announcement'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div><label>Title</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
              <div><label>Course</label><input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} required /></div>
              <div><label>Date</label><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></div>
              <div><label>Message</label><textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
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

export default FacultyAnnouncements;
