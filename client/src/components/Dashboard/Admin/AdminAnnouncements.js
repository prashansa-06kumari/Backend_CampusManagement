import React, { useEffect, useMemo, useState } from 'react';
import { Bell, Plus, Trash2, Search } from 'lucide-react';
import { AdminAPI } from '../../../api';
import toast from 'react-hot-toast';

const AdminAnnouncements = () => {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    AdminAPI.listAnnouncements()
      .then((data) => setItems(data.map(d => ({...d, date: new Date(d.date).toLocaleDateString()}))))
      .catch(() => toast.error('Failed to load announcements'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(a => a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q));
  }, [items, query]);

  const add = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const created = await AdminAPI.createAnnouncement({ title, body });
      setItems(prev => [{ ...created, date: new Date(created.date).toLocaleDateString() }, ...prev]);
      setTitle('');
      setBody('');
      toast.success('Published');
    } catch {
      toast.error('Publish failed');
    }
  };

  const remove = async (id) => {
    try {
      await AdminAPI.deleteAnnouncement(id);
      setItems(prev => prev.filter(i => i._id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="management-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="title-wrap">
          <div className="icon-badge primary"><Bell size={18} /></div>
          <h2>Announcements</h2>
        </div>
      </div>

      <div className="page-body">
        <form onSubmit={add} style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Announcement title" style={{ padding: 8, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Details (optional)" rows={3} style={{ padding: 8, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary btn-sm" type="submit"><Plus size={14} /> Publish</button>
          </div>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div className="table-title">Recent Announcements</div>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." style={{ padding: '8px 10px 8px 30px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          </div>
        </div>

        {loading && (<div className="placeholder-card">Loading...</div>)}
        {!loading && filtered.length === 0 && (
          <div className="placeholder-card">No announcements.</div>
        )}
        {!loading && filtered.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {filtered.map(a => (
              <div key={a._id} className="action-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 8, padding: 12, position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, borderRadius: 12, background: 'linear-gradient(90deg, var(--primary-color) 0%, var(--primary-hover) 100%)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ fontWeight: 700 }}>{a.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{a.date}</div>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{a.body}</div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => remove(a._id)} title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAnnouncements;
