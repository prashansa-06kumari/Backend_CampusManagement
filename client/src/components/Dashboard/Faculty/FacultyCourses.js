import React, { useMemo, useState } from 'react';
import { BookOpen, Users, Plus, Edit, Trash2, Search, ArrowUpDown, Tag } from 'lucide-react';
import './FacultyPages.css';

const emptyCourse = { id: null, code: '', name: '', credits: 3, students: 0, category: 'Core', completion: 0 };

const FacultyCourses = () => {
  const [courses, setCourses] = useState([
    { id: 1, code: 'MATH301', name: 'Advanced Mathematics', credits: 4, students: 45, category: 'Core', completion: 78 },
    { id: 2, code: 'MATH201', name: 'Calculus I', credits: 4, students: 52, category: 'Core', completion: 85 },
    { id: 3, code: 'STAT210', name: 'Statistics', credits: 3, students: 38, category: 'Elective', completion: 92 },
    { id: 4, code: 'MATH220', name: 'Linear Algebra', credits: 4, students: 45, category: 'Core', completion: 67 }
  ]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyCourse);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = courses.filter(c => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
    const dir = sortDir === 'asc' ? 1 : -1;
    list.sort((a,b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name) * dir;
      if (sortBy === 'code') return a.code.localeCompare(b.code) * dir;
      if (sortBy === 'students') return (a.students - b.students) * dir;
      if (sortBy === 'completion') return (a.completion - b.completion) * dir;
      return 0;
    });
    return list;
  }, [courses, query, sortBy, sortDir]);

  const openCreate = () => { setIsEditing(false); setForm(emptyCourse); setShowModal(true); };
  const openEdit = (c) => { setIsEditing(true); setForm(c); setShowModal(true); };
  const remove = (id) => setCourses(prev => prev.filter(c => c.id !== id));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.code || !form.name) return;
    if (isEditing) {
      setCourses(prev => prev.map(c => (c.id === form.id ? { ...form } : c)));
    } else {
      const nextId = (courses.length ? Math.max(...courses.map(c => c.id)) : 0) + 1;
      setCourses(prev => [...prev, { ...form, id: nextId }]);
    }
    setShowModal(false);
    setForm(emptyCourse);
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge primary"><BookOpen size={18} /></div>
          <h2>Courses</h2>
        </div>
        <p className="page-subtitle">Manage your courses</p>
      </div>

      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="controls">
          <div className="search">
            <span className="icon">🔍</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, code or category..." />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="code">Sort by Code</option>
              <option value="students">Sort by Students</option>
              <option value="completion">Sort by Completion</option>
            </select>
            <select value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Course</button>
      </div>

      <div className="cards-grid">
        {filtered.map((c) => (
          <div key={c.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4>{c.name}</h4>
                <div className="muted">{c.code} • {c.credits} Credits</div>
              </div>
              <div className="status-badge success">{c.category}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
              <div className="progress-bar" style={{ width: '100%' }}>
                <div className="progress-fill" style={{ width: `${c.completion}%` }}></div>
              </div>
              <span className="muted">{c.completion}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
              <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={16} /> {c.students} students
              </div>
              <div className="actions">
                <button className="btn-icon" title="Edit" onClick={() => openEdit(c)}><Edit size={16} /></button>
                <button className="btn-icon" title="Delete" onClick={() => remove(c.id)}><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card">No courses found.</div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>{isEditing ? 'Edit Course' : 'Add Course'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Code</label>
                <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required />
              </div>
              <div>
                <label>Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <label>Credits</label>
                  <input type="number" value={form.credits} onChange={(e) => setForm({ ...form, credits: Number(e.target.value) })} />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Students</label>
                  <input type="number" value={form.students} onChange={(e) => setForm({ ...form, students: Number(e.target.value) })} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <label>Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option>Core</option>
                    <option>Lab</option>
                    <option>Elective</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label>Completion %</label>
                  <input type="number" value={form.completion} onChange={(e) => setForm({ ...form, completion: Number(e.target.value) })} />
                </div>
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

export default FacultyCourses;
