import React, { useState } from 'react';
import { Settings, Sun, Moon, Bell, Shield, Image as ImageIcon, Lock } from 'lucide-react';
import { useTheme } from '../../../contexts/ThemeContext';

const AdminSettings = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  const [appName, setAppName] = useState('Campus Management');
  const [logoUrl, setLogoUrl] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });

  const save = (e) => {
    e.preventDefault();
    alert('Settings saved');
  };

  const changePassword = (e) => {
    e.preventDefault();
    if (!passwords.next || passwords.next !== passwords.confirm) {
      alert('Passwords do not match');
      return;
    }
    alert('Password change requested');
    setPasswords({ current: '', next: '', confirm: '' });
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge primary"><Settings size={18} /></div>
          <h2>Admin Settings</h2>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={toggleTheme}>
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>

      <div className="page-body" style={{ display: 'grid', gap: 16, gridTemplateColumns: '1.2fr 0.8fr' }}>
        <form onSubmit={save} style={{ display: 'grid', gap: 16 }}>
          <div>
            <label>Application Name</label>
            <input value={appName} onChange={(e) => setAppName(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          </div>
          <div>
            <label>Logo URL</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} placeholder="https://..." style={{ flex: 1, padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <span className="btn btn-secondary" onClick={() => setLogoUrl('')}>Clear</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" id="notif" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
            <label htmlFor="notif" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Bell size={16}/> Enable notifications</label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" id="twofa" checked={twoFactor} onChange={(e) => setTwoFactor(e.target.checked)} />
            <label htmlFor="twofa" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Shield size={16}/> Enable Two-Factor Authentication</label>
          </div>
          <div>
            <button className="btn btn-primary" type="submit">Save Settings</button>
          </div>

          <div style={{ marginTop: 8, paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
            <h3 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: 8 }}><Lock size={16}/> Change Password</h3>
            <div style={{ display: 'grid', gap: 12 }}>
              <input type="password" placeholder="Current password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <input type="password" placeholder="New password" value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <input type="password" placeholder="Confirm new password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} style={{ padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              <div>
                <button className="btn btn-secondary" onClick={changePassword}>Update Password</button>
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
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>Brand</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 64, height: 64, borderRadius: 12, background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                  {logoUrl ? <img src={logoUrl} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImageIcon size={24} />}
                </div>
                <div style={{ fontWeight: 700 }}>{appName}</div>
                <div className="btn btn-secondary" style={{ pointerEvents: 'none' }}>{isDark ? 'Dark' : 'Light'} theme</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
