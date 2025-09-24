import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  Settings,
  ChevronDown,
  Menu
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { user } = useAuth();

  const notifications = [
    { id: 1, title: 'New assignment uploaded', time: '2 min ago', type: 'info' },
    { id: 2, title: 'Fee payment reminder', time: '1 hour ago', type: 'warning' },
    { id: 3, title: 'Grade updated for Math 101', time: '3 hours ago', type: 'success' }
  ];

  return (
    <motion.header 
      className="header"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="header-left">
        <button className="mobile-menu-btn">
          <Menu size={20} />
        </button>
        
        <div className="search-container">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
        <div className="header-actions">
          <div className="notification-container">
            <button 
              className="header-btn notification-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={20} />
              <span className="notification-badge">3</span>
            </button>
            
            {showNotifications && (
              <motion.div 
                className="notification-dropdown"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <div className="dropdown-header">
                  <h3>Notifications</h3>
                  <button className="mark-all-read">Mark all read</button>
                </div>
                <div className="notification-list">
                  {notifications.map(notification => (
                    <div key={notification.id} className="notification-item">
                      <div className={`notification-dot ${notification.type}`}></div>
                      <div className="notification-content">
                        <p>{notification.title}</p>
                        <span>{notification.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="dropdown-footer">
                  <button className="view-all-btn">View all notifications</button>
                </div>
              </motion.div>
            )}
          </div>

          <button className="header-btn">
            <MessageSquare size={20} />
          </button>

          <button className="header-btn">
            <Settings size={20} />
          </button>
        </div>

        <div className="profile-container">
          <button 
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-avatar">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} />
              ) : (
                <div className="avatar-placeholder">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="profile-info">
              <span className="profile-name">{user?.name}</span>
              <span className="profile-role">{user?.role}</span>
            </div>
            <ChevronDown size={16} />
          </button>

          {showProfile && (
            <motion.div 
              className="profile-dropdown"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <div className="dropdown-item">Profile Settings</div>
              <div className="dropdown-item">Account</div>
              <div className="dropdown-item">Help & Support</div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-item logout">Logout</div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header;