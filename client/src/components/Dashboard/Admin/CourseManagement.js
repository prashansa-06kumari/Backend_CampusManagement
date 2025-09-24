import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Plus, Edit, Trash2, Search, Filter, SortAsc, SortDesc } from 'lucide-react';
import { AdminAPI } from '../../../api';
import toast from 'react-hot-toast';

const emptyForm = { id: null, code: '', title: '', department: '', credits: '' };

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortKey, setSortKey] = useState('title');
  const [sortDir, setSortDir] = useState('asc');
  const [filterDept, setFilterDept] = useState('all');
  const [filterCredits, setFilterCredits] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 8;
  useEffect(() => {
    setLoading(true);
    AdminAPI.listCourses()
      .then(setCourses)
      .catch(() => toast.error('Failed to load courses'))
      .finally(() => setLoading(false));
  }, []);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [isEditing, setIsEditing] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    let list = courses.filter(c =>
      c.code.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      (c.department || '').toLowerCase().includes(q) ||
      String(c.credits).includes(q)
    );
    if (filterDept !== 'all') list = list.filter(c => (c.department || '').toLowerCase() === filterDept.toLowerCase());
    if (filterCredits !== 'all') list = list.filter(c => String(c.credits) === String(filterCredits));
    list.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      const av = (a[sortKey] || '').toString().toLowerCase();
      const bv = (b[sortKey] || '').toString().toLowerCase();
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
    return list;
  }, [courses, query, filterDept, filterCredits, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const departments = useMemo(() => {
    const set = new Set(courses.map(c => (c.department || '').trim()).filter(Boolean));
    return Array.from(set).sort();
  }, [courses]);

  // Color palette per department for colorful cards
  const deptColors = {
    'Computer Science': '#2563eb',
    'Electronics': '#10b981',
    'Mechanical': '#f59e0b',
    'Civil': '#8b5cf6',
    'Business': '#ef4444',
    'Physics': '#06b6d4',
    'Chemistry': '#22c55e',
    'Mathematics': '#a855f7',
    'General': '#64748b'
  };
  const getDeptColor = (dept) => deptColors[dept] || '#64748b';

  const openCreate = () => { setIsEditing(false); setForm(emptyForm); setShowModal(true); };
  const openEdit = (c) => { setIsEditing(true); setForm(c); setShowModal(true); };
  const remove = async (id) => {
    try {
      await AdminAPI.deleteCourse(id);
      setCourses(prev => prev.filter(c => c._id !== id));
      toast.success('Deleted');
    } catch (e) {
      toast.error('Delete failed');
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.code || !form.title) return;
    try {
      if (isEditing) {
        const updated = await AdminAPI.updateCourse(form._id, form);
        setCourses(prev => prev.map(c => (c._id === updated._id ? updated : c)));
        toast.success('Saved');
      } else {
        const created = await AdminAPI.createCourse(form);
        setCourses(prev => [created, ...prev]);
        toast.success('Created');
      }
      setShowModal(false);
      setForm(emptyForm);
      setPage(1);
    } catch (err) {
      toast.error('Save failed');
    }
  };

  return (
    <div className="management-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="title-wrap">
          <div className="icon-badge warning"><BookOpen size={18} /></div>
          <h2>Course Management</h2>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses..." style={{ padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          </div>
          <button className="btn btn-primary" onClick={openCreate}>
            <Plus size={16} /> Add Course
          </button>
        </div>
      </div>

      <div className="page-body">
        {/* Toolbar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 16 }}>
          <div style={{ position: 'relative', flex: '1 1 260px', minWidth: 240 }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search code, title, department..."
              style={{ width: '100%', padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Filter size={16} style={{ color: 'var(--text-secondary)' }} />
            <select value={filterDept} onChange={(e) => { setFilterDept(e.target.value); setPage(1); }} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
              <option value="all">All Departments</option>
              {departments.map(d => (<option key={d} value={d}>{d}</option>))}
            </select>
            <select value={filterCredits} onChange={(e) => { setFilterCredits(e.target.value); setPage(1); }} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
              <option value="all">Any Credits</option>
              {[1,2,3,4,5,6].map(n => (<option key={n} value={n}>{n} credits</option>))}
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginLeft: 'auto' }}>
            {sortDir === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />}
            <select value={sortKey} onChange={(e) => setSortKey(e.target.value)} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
              <option value="title">Title</option>
              <option value="code">Code</option>
              <option value="department">Department</option>
              <option value="credits">Credits</option>
            </select>
            <button className="btn btn-secondary" onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}>
              {sortDir === 'asc' ? 'Asc' : 'Desc'}
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        {!loading && paged.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {paged.map((c) => (
              <div
                key={c._id}
                className="action-card"
                style={{
                  textAlign: 'left',
                  borderColor: getDeptColor(c.department || 'General') + '33',
                  boxShadow: `0 6px 20px ${getDeptColor(c.department || 'General')}1a`
                }}
              >
                <div style={{
                  height: 6,
                  width: '100%',
                  borderRadius: 8,
                  marginBottom: 12,
                  background: `linear-gradient(90deg, ${getDeptColor(c.department || 'General')} 0%, ${getDeptColor(c.department || 'General')}99 100%)`
                }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 0.6,
                    color: '#fff',
                    background: getDeptColor(c.department || 'General'),
                    padding: '4px 8px',
                    borderRadius: 8
                  }}>{c.code}</span>
                  <div className="action-buttons">
                    <button className="btn-icon" onClick={() => openEdit(c)} title="Edit"><Edit size={16} /></button>
                    <button className="btn-icon" onClick={() => remove(c._id)} title="Delete"><Trash2 size={16} /></button>
                  </div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{c.title}</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: 13 }}>
                  <span style={{ background: getDeptColor(c.department || 'General') + '1a', color: 'var(--text-primary)', border: '1px solid ' + getDeptColor(c.department || 'General') + '33', padding: '4px 8px', borderRadius: 8 }}>{c.department || 'General'}</span>
                  <span style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '4px 8px', borderRadius: 8 }}>{c.credits} credits</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && filtered.length > pageSize && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
            <div style={{ color: 'var(--text-secondary)' }}>
              Showing {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, filtered.length)} of {filtered.length}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
              <button className="btn btn-secondary" disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="modal-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 16, padding: 20, width: 480 }}>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>{isEditing ? 'Edit Course' : 'Add Course'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Code</label>
                <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Department</label>
                <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Credits</label>
                <input value={form.credits} onChange={(e) => setForm({ ...form, credits: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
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

export default CourseManagement;
