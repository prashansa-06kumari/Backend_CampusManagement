import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Plus, Edit, Trash2, Search } from 'lucide-react';
import { AdminAPI } from '../../../api';
import toast from 'react-hot-toast';

const emptyForm = { id: null, title: '', date: '', location: '', description: '', imageUrl: '' };

const EventsManagement = () => {
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    AdminAPI.listEvents()
      .then(setEvents)
      .catch(() => toast.error('Failed to load events'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return events.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.date.includes(q)
    );
  }, [events, query]);

  const openCreate = () => { setIsEditing(false); setForm(emptyForm); setShowModal(true); };
  const openEdit = (e) => { setIsEditing(true); setForm(e); setShowModal(true); };
  const remove = async (id) => {
    try {
      await AdminAPI.deleteEvent(id);
      setEvents(prev => prev.filter(e => e._id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  const onSubmit = async (evt) => {
    evt.preventDefault();
    if (!form.title || !form.date) return;
    try {
      if (isEditing) {
        const updated = await AdminAPI.updateEvent(form._id, form);
        setEvents(prev => prev.map(e => (e._id === updated._id ? updated : e)));
        toast.success('Saved');
      } else {
        const created = await AdminAPI.createEvent(form);
        setEvents(prev => [created, ...prev]);
        toast.success('Created');
      }
      setShowModal(false);
      setForm(emptyForm);
    } catch {
      toast.error('Save failed');
    }
  };

  return (
    <div className="management-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="title-wrap">
          <div className="icon-badge primary"><Calendar size={18} /></div>
          <h2>Events Management</h2>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search events..."
                   style={{ padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          </div>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Event</button>
        </div>
      </div>

      <div className="page-body">
        <div className="premium-table">
          <div className="table-header"><div className="table-title">Events</div></div>
          {loading && (<div className="placeholder-card" style={{ margin: 16 }}>Loading...</div>)}
          {!loading && filtered.length === 0 && (
            <div className="placeholder-card" style={{ margin: 16 }}>No events found.</div>
          )}
          {!loading && filtered.length > 0 && (
            <div style={{ padding: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
                {filtered.map(e => (
                  <div key={e._id} className="action-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    {e.imageUrl ? (
                      <img src={e.imageUrl} alt="event" style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: 140, background: 'var(--bg-secondary)' }} />
                    )}
                    <div style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ fontWeight: 700 }}>{e.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{e.date} • {e.location}</div>
                      {e.description && (<div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{e.description}</div>)}
                      <div style={{ marginTop: 'auto', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button className="btn btn-secondary" onClick={() => openEdit(e)}>Edit</button>
                        <button className="btn btn-primary" onClick={() => remove(e._id)}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="modal-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 16, padding: 20, width: 520 }}>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>{isEditing ? 'Edit Event' : 'Add Event'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Location</label>
                <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Image URL</label>
                <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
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

export default EventsManagement;
