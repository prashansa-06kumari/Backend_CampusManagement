import React, { useMemo, useState } from 'react';
import { FileText, Plus, Edit, Trash2, Search, ArrowUpDown, Upload, CheckCircle, Clock } from 'lucide-react';
import './FacultyPages.css';

const emptyAssignment = { id: null, title: '', course: '', dueDate: '', maxPoints: 100, status: 'draft' };

const FacultyAssignments = () => {
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Calculus Assignment 3', course: 'Calculus I', dueDate: '2025-10-10', maxPoints: 100, status: 'published' },
    { id: 2, title: 'Statistics Project', course: 'Statistics', dueDate: '2025-10-15', maxPoints: 50, status: 'draft' },
  ]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('dueDate');
  const [sortDir, setSortDir] = useState('asc');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyAssignment);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = assignments.filter(a => a.title.toLowerCase().includes(q) || a.course.toLowerCase().includes(q));
    const dir = sortDir === 'asc' ? 1 : -1;
    list.sort((a,b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title) * dir;
      if (sortBy === 'course') return a.course.localeCompare(b.course) * dir;
      return (new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()) * dir;
    });
    return list;
  }, [assignments, query, sortBy, sortDir]);

  const openCreate = () => { setIsEditing(false); setForm(emptyAssignment); setShowModal(true); };
  const openEdit = (a) => { setIsEditing(true); setForm(a); setShowModal(true); };
  const remove = (id) => setAssignments(prev => prev.filter(a => a.id !== id));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.course || !form.dueDate) return;
    if (isEditing) setAssignments(prev => prev.map(a => a.id === form.id ? { ...form } : a));
    else {
      const nextId = (assignments.length ? Math.max(...assignments.map(a => a.id)) : 0) + 1;
      setAssignments(prev => [...prev, { ...form, id: nextId }]);
    }
    setShowModal(false);
    setForm(emptyAssignment);
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge primary"><FileText size={18} /></div>
          <h2>Assignments</h2>
        </div>
        <p className="page-subtitle">Create, publish and manage assignments</p>
      </div>

      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="controls">
          <div className="search"><span className="icon">🔍</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search assignments..." /></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="dueDate">Sort by Due Date</option>
              <option value="title">Sort by Title</option>
              <option value="course">Sort by Course</option>
            </select>
            <select value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> New Assignment</button>
      </div>

      <div className="premium-table">
        <div className="table-header"><div className="table-title">All Assignments</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Course</th>
                <th>Due</th>
                <th>Points</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td>{a.title}</td>
                  <td>{a.course}</td>
                  <td>{a.dueDate}</td>
                  <td>{a.maxPoints}</td>
                  <td><span className={`status-badge ${a.status === 'published' ? 'success' : 'warning'}`}>{a.status}</span></td>
                  <td className="actions">
                    <button className="btn-icon" title="Edit" onClick={() => openEdit(a)}><Edit size={16} /></button>
                    <button className="btn-icon" title="Delete" onClick={() => remove(a.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="6" style={{ color: 'var(--text-secondary)', padding: 16 }}>No assignments found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>{isEditing ? 'Edit Assignment' : 'New Assignment'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div><label>Title</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
              <div><label>Course</label><input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} required /></div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1 }}><label>Due Date</label><input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required /></div>
                <div style={{ flex: 1 }}><label>Max Points</label><input type="number" value={form.maxPoints} onChange={(e) => setForm({ ...form, maxPoints: Number(e.target.value) })} /></div>
              </div>
              <div>
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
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

export default FacultyAssignments;
