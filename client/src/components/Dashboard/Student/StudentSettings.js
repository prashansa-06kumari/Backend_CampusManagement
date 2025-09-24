import React, { useEffect, useState } from 'react';
import { Settings, Image as ImageIcon, Lock, Bell, Phone, MapPin } from 'lucide-react';
import { StudentAPI } from '../../../api';
import toast from 'react-hot-toast';

const StudentSettings = () => {
  const [name, setName] = useState('Student');
  const [email, setEmail] = useState('student@example.com');
  const [avatar, setAvatar] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState('system');
  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    StudentAPI.getProfile()
      .then((u) => {
        if (!mounted) return;
        if (!u) return;
        setName(u.name || '');
        setEmail(u.email || '');
        setAvatar(u.avatar || '');
        setPhone(u.phone || '');
        setAddress(u.address || '');
        if (u.preferences) {
          setTheme(u.preferences.theme || 'light');
          setNotifications(Boolean(u.preferences.notifications?.email));
        }
      })
      .catch(() => setError('Failed to load profile'))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      const updated = await StudentAPI.updateProfile({
        name,
        avatar,
        phone,
        address,
        preferences: { theme: theme === 'system' ? 'light' : theme, notifications: { email: notifications, push: notifications } }
      });
      toast.success('Settings saved');
      setName(updated.name || name);
    } catch {
      toast.error('Save failed');
    }
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge primary"><Settings size={18} /></div>
          <h2>Settings</h2>
        </div>
        <p className="page-subtitle">Manage your profile and preferences</p>
      </div>

      <div className="page-body" style={{ display: 'grid', gap: 16, gridTemplateColumns: '1.2fr 0.8fr' }}>
        {loading && (<div className="placeholder-card">Loading settings...</div>)}
        {error && !loading && (<div className="placeholder-card">{error}</div>)}
        {!loading && !error && (
        <>
        <form onSubmit={save} style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
            </div>
            <div>
              <label>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
            </div>
          </div>
          <div>
            <label>Avatar URL</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={avatar} onChange={(e) => setAvatar(e.target.value)} placeholder="https://..." style={{ flex: 1, padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <span className="btn btn-secondary" onClick={() => setAvatar('')}>Clear</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label><Phone size={12}/> Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
            </div>
            <div>
              <label><MapPin size={12}/> Address</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label>Theme</label>
              <select value={theme} onChange={(e) => setTheme(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input id="notif" type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
              <label htmlFor="notif" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Bell size={16}/> Enable notifications</label>
            </div>
          </div>
          <div>
            <button className="btn btn-primary" type="submit">Save Settings</button>
          </div>

          <div style={{ marginTop: 8, paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
            <h3 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: 8 }}><Lock size={16}/> Change Password</h3>
            <div style={{ display: 'grid', gap: 12 }}>
              <input type="password" placeholder="Current password" value={pwd.current} onChange={(e) => setPwd({ ...pwd, current: e.target.value })} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <input type="password" placeholder="New password" value={pwd.next} onChange={(e) => setPwd({ ...pwd, next: e.target.value })} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <input type="password" placeholder="Confirm new password" value={pwd.confirm} onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <div>
                <button className="btn btn-secondary">Update Password</button>
              </div>
            </div>
          </div>
        </form>

        <div className="management-page" style={{ padding: 16 }}>
          <div className="page-header">
            <div className="title-wrap">
              <div className="icon-badge primary"><ImageIcon size={16} /></div>
              <h2>Preview</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            <div className="action-card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>Profile</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 72, height: 72, borderRadius: 999, background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                  {avatar ? <img src={avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImageIcon size={28} />}
                </div>
                <div style={{ fontWeight: 700 }}>{name}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{email}</div>
              </div>
            </div>
          </div>
        </div>
        </>
        )}
      </div>
    </div>
  );
};

export default StudentSettings;
