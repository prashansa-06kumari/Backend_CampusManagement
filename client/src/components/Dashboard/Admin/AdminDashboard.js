import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Bell,
  UserCheck,
  Building,
  Award
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useLocation, useNavigate } from 'react-router-dom';
import StudentManagement from './StudentManagement';
import FacultyManagement from './FacultyManagement';
import CourseManagement from './CourseManagement';
import FeeManagement from './FeeManagement';
import EventsManagement from './EventsManagement';
import Analytics from './Analytics';
import AdminAnnouncements from './AdminAnnouncements';
import AdminSettings from './AdminSettings';

const AdminDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [section, setSection] = useState('overview');
  const [stats] = useState({
    totalStudents: 1250,
    totalFaculty: 85,
    totalCourses: 45,
    totalDepartments: 8,
    totalRevenue: 2500000,
    pendingFees: 125000,
    activeEvents: 12,
    graduationRate: 94
  });

  const enrollmentData = [
    { month: 'Jan', students: 1100 },
    { month: 'Feb', students: 1150 },
    { month: 'Mar', students: 1200 },
    { month: 'Apr', students: 1220 },
    { month: 'May', students: 1250 }
  ];

  const departmentData = [
    { name: 'Computer Science', students: 320, color: '#2563eb' },
    { name: 'Engineering', students: 280, color: '#10b981' },
    { name: 'Business', students: 250, color: '#f59e0b' },
    { name: 'Arts', students: 180, color: '#ef4444' },
    { name: 'Science', students: 220, color: '#8b5cf6' }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 450000, expenses: 320000 },
    { month: 'Feb', revenue: 480000, expenses: 340000 },
    { month: 'Mar', revenue: 520000, expenses: 360000 },
    { month: 'Apr', revenue: 510000, expenses: 350000 },
    { month: 'May', revenue: 540000, expenses: 370000 }
  ];

  const quickActions = [
    { icon: Users, title: 'Manage Students', desc: 'Add, edit, or remove student records', target: 'students', color: '#2563eb' },
    { icon: UserCheck, title: 'Faculty Management', desc: 'Handle faculty assignments and schedules', target: 'faculty', color: '#10b981' },
    { icon: BookOpen, title: 'Course Management', desc: 'Create and manage course offerings', target: 'courses', color: '#f59e0b' },
    { icon: DollarSign, title: 'Fee Management', desc: 'Track payments and generate reports', target: 'fees', color: '#ef4444' },
    { icon: Calendar, title: 'Events', desc: 'Create, schedule, and manage events', target: 'events', color: '#06b6d4' },
    { icon: TrendingUp, title: 'Analytics', desc: 'View key performance metrics and insights', target: 'analytics', color: '#8b5cf6' },
  ];

  // Navigate helper for deep links
  const goTo = (target) => {
    setSection(target);
    navigate(`/dashboard/admin/${target}`);
  };

  // Sync section from URL path (supports direct URLs)
  useEffect(() => {
    const path = (location.pathname || '').toLowerCase();
    const match = ['students','faculty','courses','fees','events','analytics','announcements','settings']
      .find(k => path.includes(`/admin/${k}`));
    setSection(match || 'overview');
  }, [location.pathname]);

  if (section !== 'overview') {
    return (
      <div className="admin-dashboard">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <button className="btn btn-secondary" onClick={() => { setSection('overview'); navigate('/dashboard'); }}>Back to Overview</button>
        </div>
        {section === 'students' && <StudentManagement />}
        {section === 'faculty' && <FacultyManagement />}
        {section === 'courses' && <CourseManagement />}
        {section === 'fees' && <FeeManagement />}
        {section === 'events' && <EventsManagement />}
        {section === 'analytics' && <Analytics />}
        {section === 'announcements' && <AdminAnnouncements />}
        {section === 'settings' && <AdminSettings />}
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <motion.div 
        className="dashboard-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Admin Dashboard</h1>
          <p>Comprehensive overview of campus operations</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => goTo('announcements')}>
            <Bell size={16} />
            Announcements
          </button>
          <button className="btn btn-primary" onClick={() => goTo('events')}>
            <Calendar size={16} />
            Manage Events
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-header">
            <div className="stat-icon primary">
              <Users size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.totalStudents.toLocaleString()}</div>
          <div className="stat-label">Total Students</div>
          <div className="stat-change positive">
            <TrendingUp size={12} />
            +5.2% from last year
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-header">
            <div className="stat-icon success">
              <UserCheck size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.totalFaculty}</div>
          <div className="stat-label">Faculty Members</div>
          <div className="stat-change positive">
            <TrendingUp size={12} />
            +8 new hires
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-header">
            <div className="stat-icon warning">
              <BookOpen size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.totalCourses}</div>
          <div className="stat-label">Active Courses</div>
          <div className="stat-change positive">
            <TrendingUp size={12} />
            +3 new courses
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="stat-header">
            <div className="stat-icon error">
              <DollarSign size={24} />
            </div>
          </div>
          <div className="stat-value">${(stats.totalRevenue / 1000000).toFixed(1)}M</div>
          <div className="stat-label">Total Revenue</div>
          <div className="stat-change positive">
            <TrendingUp size={12} />
            +12.5% growth
          </div>
        </motion.div>
      </div>

      <div className="dashboard-grid grid-cols-2">
        {/* Student Enrollment Trend */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="chart-header">
            <h3 className="chart-title">Student Enrollment Trend</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="students" 
                stroke="var(--primary-color)" 
                strokeWidth={3}
                dot={{ fill: 'var(--primary-color)', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Department Distribution */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="chart-header">
            <h3 className="chart-title">Students by Department</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="students"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Revenue vs Expenses */}
      <motion.div 
        className="chart-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="chart-header">
          <h3 className="chart-title">Revenue vs Expenses</h3>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
            <XAxis dataKey="month" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="revenue" fill="var(--success-color)" name="Revenue" />
            <Bar dataKey="expenses" fill="var(--error-color)" name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Quick Actions */}
      <motion.div 
        className="quick-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        
      </motion.div>
    </div>
  );
};

export default AdminDashboard;