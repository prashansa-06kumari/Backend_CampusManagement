import React, { useMemo, useState } from 'react';
import { Award, Search, Plus, Edit, Trash2, ArrowUpDown } from 'lucide-react';
import './FacultyPages.css';

const emptyRow = { id: null, student: '', course: '', assignment: '', points: 0, maxPoints: 100 };

const FacultyGradebook = () => {
  const [rows, setRows] = useState([
    { id: 1, student: 'John Doe', course: 'Calculus I', assignment: 'Assignment 3', points: 92, maxPoints: 100 },
    { id: 2, student: 'Jane Smith', course: 'Statistics', assignment: 'Project', points: 45, maxPoints: 50 },
  ]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('student');
  const [sortDir, setSortDir] = useState('asc');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyRow);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = rows.filter(r => r.student.toLowerCase().includes(q) || r.course.toLowerCase().includes(q) || r.assignment.toLowerCase().includes(q));
    const dir = sortDir === 'asc' ? 1 : -1;
    list.sort((a,b) => {
      if (sortBy === 'student') return a.student.localeCompare(b.student) * dir;
      if (sortBy === 'course') return a.course.localeCompare(b.course) * dir;
      if (sortBy === 'points') return (a.points - b.points) * dir;
      return 0;
    });
    return list;
  }, [rows, query, sortBy, sortDir]);

  const openCreate = () => { setIsEditing(false); setForm(emptyRow); setShowModal(true); };
  const openEdit = (r) => { setIsEditing(true); setForm(r); setShowModal(true); };
  const remove = (id) => setRows(prev => prev.filter(r => r.id !== id));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.student || !form.course || !form.assignment) return;
    if (isEditing) setRows(prev => prev.map(r => r.id === form.id ? { ...form } : r));
    else { const nextId = (rows.length ? Math.max(...rows.map(r => r.id)) : 0) + 1; setRows(prev => [...prev, { ...form, id: nextId }]); }
    setShowModal(false);
    setForm(emptyRow);
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge warning"><Award size={18} /></div>
          <h2>Gradebook</h2>
        </div>
        <p className="page-subtitle">Manage grades across courses</p>
      </div>

      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="controls">
          <div className="search"><span className="icon">🔍</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search students, courses, assignments..." /></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="student">Sort by Student</option>
              <option value="course">Sort by Course</option>
              <option value="points">Sort by Points</option>
            </select>
            <select value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Grade</button>
      </div>

      <div className="premium-table">
        <div className="table-header"><div className="table-title">Grades</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Assignment</th>
                <th>Points</th>
                <th>Max</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>{r.student}</td>
                  <td>{r.course}</td>
                  <td>{r.assignment}</td>
                  <td>{r.points}</td>
                  <td>{r.maxPoints}</td>
                  <td className="actions">
                    <button className="btn-icon" title="Edit" onClick={() => openEdit(r)}><Edit size={16} /></button>
                    <button className="btn-icon" title="Delete" onClick={() => remove(r.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="6" style={{ color: 'var(--text-secondary)', padding: 16 }}>No grades found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>{isEditing ? 'Edit Grade' : 'Add Grade'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div><label>Student</label><input value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} required /></div>
              <div><label>Course</label><input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} required /></div>
              <div><label>Assignment</label><input value={form.assignment} onChange={(e) => setForm({ ...form, assignment: e.target.value })} required /></div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1 }}><label>Points</label><input type="number" value={form.points} onChange={(e) => setForm({ ...form, points: Number(e.target.value) })} /></div>
                <div style={{ flex: 1 }}><label>Max Points</label><input type="number" value={form.maxPoints} onChange={(e) => setForm({ ...form, maxPoints: Number(e.target.value) })} /></div>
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

export default FacultyGradebook;
