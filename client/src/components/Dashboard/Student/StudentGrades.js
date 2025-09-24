import React, { useMemo, useState } from 'react';
import { Award, Search, ArrowUpDown } from 'lucide-react';

const StudentGrades = () => {
  const [grades] = useState([
    { course: 'Mathematics', grade: 'A', points: 4.0, credits: 4 },
    { course: 'Physics', grade: 'A-', points: 3.7, credits: 4 },
    { course: 'Chemistry', grade: 'B+', points: 3.3, credits: 3 },
    { course: 'English', grade: 'A', points: 4.0, credits: 3 },
  ]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('course');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = grades.filter(g => g.course.toLowerCase().includes(q) || String(g.points).includes(q) || String(g.credits).includes(q) || g.grade.toLowerCase().includes(q));
    const dir = sortDir === 'asc' ? 1 : -1;
    list.sort((a,b) => {
      if (sortBy === 'course') return a.course.localeCompare(b.course) * dir;
      if (sortBy === 'grade') return a.grade.localeCompare(b.grade) * dir;
      if (sortBy === 'points') return (a.points - b.points) * dir;
      if (sortBy === 'credits') return (a.credits - b.credits) * dir;
      return 0;
    });
    return list;
  }, [grades, query, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('asc'); }
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge warning"><Award size={18} /></div>
          <h2>Grades</h2>
        </div>
        <p className="page-subtitle">Your course grades and credits</p>
      </div>

      <div className="page-body">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search grades..." style={{ padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          </div>
          <div>
            <label style={{ marginRight: 8 }}>Rows:</label>
            <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>
        </div>

        <div className="premium-table">
          <div className="table-header"><div className="table-title">Current Term</div></div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th onClick={() => toggleSort('course')} style={{ cursor: 'pointer' }}>Course <ArrowUpDown size={14} /></th>
                  <th onClick={() => toggleSort('grade')} style={{ cursor: 'pointer' }}>Grade <ArrowUpDown size={14} /></th>
                  <th onClick={() => toggleSort('points')} style={{ cursor: 'pointer' }}>Points <ArrowUpDown size={14} /></th>
                  <th onClick={() => toggleSort('credits')} style={{ cursor: 'pointer' }}>Credits <ArrowUpDown size={14} /></th>
                </tr>
              </thead>
              <tbody>
                {current.map((g, i) => (
                  <tr key={i}>
                    <td>{g.course}</td>
                    <td>{g.grade}</td>
                    <td>{g.points}</td>
                    <td>{g.credits}</td>
                  </tr>
                ))}
                {current.length === 0 && (
                  <tr><td colSpan="4" style={{ color: 'var(--text-secondary)', padding: 16 }}>No records.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8, marginTop: 10 }}>
          <button className="btn btn-secondary" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button className="btn btn-secondary" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default StudentGrades;
