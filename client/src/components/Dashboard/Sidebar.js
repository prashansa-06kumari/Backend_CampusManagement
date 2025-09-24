import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  FileText, 
  Settings, 
  LogOut,
  ChevronLeft,
  GraduationCap,
  UserCheck,
  DollarSign,
  BarChart3,
  Bell
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import './Sidebar.css';

const Sidebar = ({ collapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const { toggleTheme, isDark } = useTheme();

  const getMenuItems = () => {
    const commonItems = [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: Settings, label: 'Settings', path: '/settings' }
    ];

    switch (user?.role) {
      case 'admin':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
          { icon: Users, label: 'Students', path: '/dashboard/admin/students' },
          { icon: UserCheck, label: 'Faculty', path: '/dashboard/admin/faculty' },
          { icon: BookOpen, label: 'Courses', path: '/dashboard/admin/courses' },
          { icon: Calendar, label: 'Events', path: '/dashboard/admin/events' },
          { icon: DollarSign, label: 'Fees', path: '/dashboard/admin/fees' },
          { icon: BarChart3, label: 'Analytics', path: '/dashboard/admin/analytics' },
          { icon: Bell, label: 'Announcements', path: '/dashboard/admin/announcements' },
          { icon: Settings, label: 'Admin Settings', path: '/dashboard/admin/settings' },
          ...commonItems
        ];
      case 'faculty':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
          { icon: BookOpen, label: 'My Courses', path: '/dashboard/faculty/courses' },
          { icon: FileText, label: 'Assignments', path: '/dashboard/faculty/assignments' },
          { icon: UserCheck, label: 'Attendance', path: '/dashboard/faculty/attendance' },
          { icon: BarChart3, label: 'Grades', path: '/dashboard/faculty/gradebook' },
          { icon: Calendar, label: 'Schedule', path: '/dashboard/faculty/schedule' },
          ...commonItems
        ];
      case 'student':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
          { icon: BookOpen, label: 'Courses', path: '/dashboard/student/courses' },
          { icon: FileText, label: 'Assignments', path: '/dashboard/student/assignments' },
          { icon: UserCheck, label: 'Attendance', path: '/dashboard/student/attendance' },
          { icon: BarChart3, label: 'Grades', path: '/dashboard/student/grades' },
          { icon: Calendar, label: 'Timetable', path: '/dashboard/student/timetable' },
          { icon: DollarSign, label: 'Fees', path: '/dashboard/student/fees' },
          ...commonItems
        ];
      default:
        return commonItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <motion.div 
      className={`sidebar ${collapsed ? 'collapsed' : ''}`}
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <GraduationCap size={32} />
          {!collapsed && (
            <motion.div 
              className="sidebar-brand"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2>Campus</h2>
              <span>Management</span>
            </motion.div>
          )}
        </div>
        
        <button 
          className="sidebar-toggle"
          onClick={onToggle}
        >
          <ChevronLeft className={collapsed ? 'rotated' : ''} />
        </button>
      </div>

      <div className="sidebar-user">
        <div className="user-avatar">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} />
          ) : (
            <div className="avatar-placeholder">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        {!collapsed && (
          <motion.div 
            className="user-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3>{user?.name}</h3>
            <span className={`user-role ${user?.role}`}>
              {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
            </span>
          </motion.div>
        )}
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <motion.a
            key={item.path}
            href={item.path}
            className="nav-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            whileHover={{ x: 4 }}
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </motion.a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button 
          className="nav-item theme-toggle"
          onClick={toggleTheme}
        >
          {isDark ? '☀️' : '🌙'}
          {!collapsed && <span>Theme</span>}
        </button>
        
        <button 
          className="nav-item logout-btn"
          onClick={logout}
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;