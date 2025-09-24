import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  TrendingUp, 
  DollarSign,
  CheckCircle,
  AlertCircle,
  Users,
  FileText,
  Bell,
  ChevronRight,
  ChevronDown,
  BarChart2,
  Award,
  Bookmark,
  CalendarCheck,
  FileCheck,
  Home,
  MessageSquare,
  Settings,
  Menu,
  X,
  Search,
  Plus,
  CalendarPlus,
  Upload
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { useLocation, useNavigate } from 'react-router-dom';
import { useData } from '../../../contexts/DataContext';
import { AdminAPI } from '../../../api';
import axios from 'axios';
import { useAuth } from '../../../contexts/AuthContext';
import './StudentDashboard.css';
import StudentCourses from './StudentCourses';
import StudentAssignments from './StudentAssignments';
import StudentAttendance from './StudentAttendance';
import StudentGrades from './StudentGrades';
import StudentTimetable from './StudentTimetable';
import StudentFees from './StudentFees';
import StudentSettings from './StudentSettings';

const MOCK_STATS = {
  totalCourses: 5,
  assignmentsDue: 3,
  attendanceRate: 92,
  gpa: 3.8,
  completedAssignments: 24,
  totalAssignments: 30,
  upcomingExams: 2,
  announcements: 5,
  studyHours: 24,
  attendance: {
    present: 45,
    absent: 5,
    late: 2,
    excused: 1
  },
  fees: {
    paid: 2800,
    total: 3500,
    dueDate: '2023-12-15',
    status: 'Partially Paid'
  }
};

const MOCK_GRADES = [
  { id: 1, course: 'Mathematics', grade: 'A', score: 95, credits: 4 },
  { id: 2, course: 'Physics', grade: 'A-', score: 90, credits: 4 },
  { id: 3, course: 'Chemistry', grade: 'B+', score: 87, credits: 3 },
  { id: 4, course: 'English', grade: 'A', score: 94, credits: 3 },
  { id: 5, course: 'History', grade: 'A-', score: 91, credits: 3 }
];

const MOCK_UPCOMING_CLASSES = [
  { id: 1, course: 'Mathematics', time: '09:00 AM', room: 'S-201', status: 'upcoming' },
  { id: 2, course: 'Physics Lab', time: '11:30 AM', room: 'Lab-3', status: 'upcoming' },
  { id: 3, course: 'English', time: '01:00 PM', room: 'H-105', status: 'ongoing' },
  { id: 4, course: 'History', time: '02:30 PM', room: 'H-203', status: 'upcoming' }
];

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'New Assignment', message: 'Math homework due tomorrow', read: false, time: '10m ago', type: 'assignment' },
  { id: 2, title: 'Grade Updated', message: 'Your grade for Science has been updated', read: false, time: '2h ago', type: 'grade' },
  { id: 3, title: 'Class Reminder', message: 'History class starts in 15 minutes', read: true, time: '1d ago', type: 'reminder' },
  { id: 4, title: 'Fee Payment Due', message: 'Tuition fee payment due in 5 days', read: false, time: '2d ago', type: 'payment' },
  { id: 5, title: 'Course Registration', message: 'Spring 2024 registration is now open', read: true, time: '3d ago', type: 'announcement' }
];

const MOCK_GRADE_DATA = [
  { name: 'Jan', gpa: 3.5 },
  { name: 'Feb', gpa: 3.6 },
  { name: 'Mar', gpa: 3.7 },
  { name: 'Apr', gpa: 3.8 },
  { name: 'May', gpa: 3.9 },
  { name: 'Jun', gpa: 3.8 },
  { name: 'Jul', gpa: 3.9 },
  { name: 'Aug', gpa: 4.0 },
  { name: 'Sep', gpa: 4.0 },
  { name: 'Oct', gpa: 3.9 },
  { name: 'Nov', gpa: 4.0 },
  { name: 'Dec', gpa: 4.0 }
];

const MOCK_ATTENDANCE_DATA = [
  { name: 'Present', value: 85, color: '#10B981' },
  { name: 'Absent', value: 10, color: '#EF4444' },
  { name: 'Late', value: 5, color: '#F59E0B' }
];

const MOCK_COURSE_PROGRESS = [
  { name: 'Mathematics', progress: 85, color: '#3B82F6' },
  { name: 'Physics', progress: 75, color: '#8B5CF6' },
  { name: 'Chemistry', progress: 65, color: '#EC4899' },
  { name: 'English', progress: 90, color: '#10B981' },
  { name: 'History', progress: 80, color: '#F59E0B' }
];

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { events, attendanceRecords } = useData();
  const [campusEvents, setCampusEvents] = useState([]);
  
  // State management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data states
  const [stats, setStats] = useState(MOCK_STATS);
  const [recentGrades, setRecentGrades] = useState(MOCK_GRADES);
  const [upcomingClasses, setUpcomingClasses] = useState(MOCK_UPCOMING_CLASSES);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [gradeData, setGradeData] = useState(MOCK_GRADE_DATA);
  const [attendanceData, setAttendanceData] = useState(MOCK_ATTENDANCE_DATA);
  const [courseProgress, setCourseProgress] = useState(MOCK_COURSE_PROGRESS);
  
  // Responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  // Load campus events from backend for cross-visibility
  useEffect(() => {
    AdminAPI.listEvents()
      .then(setCampusEvents)
      .catch(() => {});
  }, []);
  
  // Mark notification as read
  const markAsRead = useCallback((id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  }, []);
  
  // Mark all notifications as read
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  }, []);
  
  // Get unread notifications count
  const unreadCount = notifications.filter(n => !n.read).length;

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // In a real app, you would fetch this data from your API
        // const response = await axios.get('/api/student/dashboard');
        // const data = response.data;
        
        // Mock data for demonstration
        const mockData = {
          stats: {
            totalCourses: 6,
            completedAssignments: 24,
            pendingAssignments: 3,
            attendanceRate: 92,
            currentGPA: 3.8,
            totalFees: 15000,
            paidFees: 12000,
            dueFees: 3000
          },
          recentGrades: [
            { subject: 'Mathematics', grade: 'A', points: 4.0, date: '2024-01-15' },
            { subject: 'Physics', grade: 'A-', points: 3.7, date: '2024-01-12' },
            { subject: 'Chemistry', grade: 'B+', points: 3.3, date: '2024-01-10' },
            { subject: 'English', grade: 'A', points: 4.0, date: '2024-01-08' }
          ],
          upcomingClasses: [
            { 
              subject: 'Mathematics', 
              time: '09:00 AM', 
              endTime: '10:30 AM',
              room: 'Room 101', 
              professor: 'Dr. Smith',
              type: 'Lecture',
              today: true
            },
            { 
              subject: 'Physics', 
              time: '11:00 AM',
              endTime: '12:30 PM',
              room: 'Lab 201', 
              professor: 'Dr. Johnson',
              type: 'Lab',
              today: true
            },
            { 
              subject: 'Chemistry', 
              time: '02:00 PM',
              endTime: '03:30 PM',
              room: 'Lab 301', 
              professor: 'Dr. Brown',
              type: 'Lecture',
              today: true
            },
            { 
              subject: 'Mathematics', 
              time: '09:00 AM', 
              endTime: '10:30 AM',
              room: 'Room 102', 
              professor: 'Dr. Smith',
              type: 'Tutorial',
              today: false
            }
          ],
          gradeData: [
            { month: 'Sep', gpa: 3.2 },
            { month: 'Oct', gpa: 3.4 },
            { month: 'Nov', gpa: 3.6 },
            { month: 'Dec', gpa: 3.7 },
            { month: 'Jan', gpa: 3.8 }
          ],
          attendanceData: [
            { name: 'Present', value: 92, color: '#10b981' },
            { name: 'Absent', value: 8, color: '#ef4444' }
          ]
        };

        setStats(mockData.stats);
        setRecentGrades(mockData.recentGrades);
        setUpcomingClasses(mockData.upcomingClasses);
        setGradeData(mockData.gradeData);
        setAttendanceData(mockData.attendanceData);
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // =========================
  // New, simplified Student UI
  // =========================
  const kpiCards = [
    { label: 'Total Courses', value: stats.totalCourses ?? 0, icon: BookOpen },
    { label: 'Assignments Due', value: stats.assignmentsDue ?? stats.pendingAssignments ?? 0, icon: FileText },
    { label: 'Attendance', value: `${stats.attendanceRate ?? 0}%`, icon: CheckCircle },
    { label: 'Current GPA', value: (stats.gpa ?? stats.currentGPA ?? 0).toFixed ? (stats.gpa ?? stats.currentGPA ?? 0).toFixed(2) : (stats.gpa ?? stats.currentGPA ?? 0), icon: BarChart2 },
  ];

  if (loading) {
    return (
      <div className="student-dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back{user?.name ? `, ${user.name}` : ''}</h1>
            <p>Loading your dashboard...</p>
          </div>
        </div>
        <div className="stats-grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="stat-card" style={{ opacity: 0.6 }}>
              <div className="stat-header">
                <div className="stat-icon primary" />
              </div>
              <div className="stat-value">&nbsp;</div>
              <div className="stat-label">&nbsp;</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Fee numbers with safe fallback
  const totalFees = (stats.totalFees ?? stats.fees?.total ?? 0);
  const paidFees = (stats.paidFees ?? stats.fees?.paid ?? 0);
  const dueFees = (stats.dueFees ?? (totalFees - paidFees) ?? 0);
  const paidPct = totalFees > 0 ? Math.round((paidFees / totalFees) * 100) : 0;

  // Deep-link support: /dashboard/student/<section>
  const path = (location.pathname || '').toLowerCase();
  const studentSection = ['courses','assignments','attendance','grades','timetable','fees','settings']
    .find(k => path.includes(`/student/${k}`));
  if (studentSection) {
    const BackBar = (
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>
      </div>
    );
    return (
      <div className="student-dashboard">
        {BackBar}
        {studentSection === 'courses' && <StudentCourses />}
        {studentSection === 'assignments' && <StudentAssignments />}
        {studentSection === 'attendance' && <StudentAttendance />}
        {studentSection === 'grades' && <StudentGrades />}
        {studentSection === 'timetable' && <StudentTimetable />}
        {studentSection === 'fees' && <StudentFees />}
        {studentSection === 'settings' && <StudentSettings />}
      </div>
    );
  }

  return (
    <div className="student-dashboard">
      {/* Hero Header */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome back{user?.name ? `, ${user.name}` : ''}</h1>
          <p>Here’s a quick glance at your performance and schedule</p>
        </div>
        <div className="header-actions" style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-outline" onClick={() => navigate('/dashboard/student/timetable')}><Calendar size={16} className="mr-2"/>View Schedule</button>
          <button className="btn btn-secondary" onClick={() => navigate('/dashboard/student/settings')}><Settings size={16} className="mr-2"/>Settings</button>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard/student/assignments')}><Plus size={16} className="mr-2"/>New Task</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid">
        {kpiCards.map((k) => (
          <div key={k.label} className="stat-card">
            <div className="stat-header">
              <div className="stat-icon primary"><k.icon size={20} /></div>
            </div>
            <div className="stat-value">{k.value}</div>
            <div className="stat-label">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Campus Events + Recent Attendance */}
      <div className="dashboard-grid grid-cols-2" style={{ marginTop: 16 }}>
        <div className="premium-table">
          <div className="table-header"><h3 className="table-title">Campus Events</h3></div>
          <div style={{ padding: 16 }}>
            {campusEvents && campusEvents.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                {campusEvents.slice(0,6).map(e => (
                  <div key={e._id} className="action-card" style={{ padding: 0, overflow: 'hidden' }}>
                    {e.imageUrl ? (
                      <img src={e.imageUrl} alt="event" style={{ width: '100%', height: 110, objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: 110, background: 'var(--bg-secondary)' }} />)
                    }
                    <div style={{ padding: 12 }}>
                      <div style={{ fontWeight: 700, marginBottom: 6 }}>{e.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{e.date} • {e.location}</div>
                      {e.description && (
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6 }}>{e.description}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="placeholder-card">No upcoming events.</div>
            )}
          </div>
        </div>
        <div className="premium-table">
          <div className="table-header"><h3 className="table-title">Recent Attendance</h3></div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Course</th>
                  <th>Student</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords && attendanceRecords.length > 0 ? attendanceRecords.slice(-6).reverse().map(r => (
                  <tr key={r.id}>
                    <td>{r.date}</td>
                    <td>{r.course}</td>
                    <td>{r.student || '-'}</td>
                    <td><span className={`status-badge ${r.status === 'present' ? 'success' : 'error'}`}>{r.status || (r.present + '/' + r.total)}</span></td>
                  </tr>
                )) : (
                  <tr><td colSpan="4" style={{ color: 'var(--text-secondary)', padding: 16 }}>No attendance updates.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="dashboard-grid grid-cols-2">
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">GPA Trend</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={gradeData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="studentGpa" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" domain={[3.0, 4.0]} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
              <Area type="monotone" dataKey="gpa" stroke="#3B82F6" fill="url(#studentGpa)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Attendance Overview</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={attendanceData} cx="50%" cy="50%" outerRadius={84} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {attendanceData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming + Fee Status */}
      <div className="dashboard-grid grid-cols-2">
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Upcoming Classes</h3>
          </div>
          <div className="schedule-list">
            {upcomingClasses.slice(0, 4).map((c) => (
              <div key={c.id} className="schedule-item">
                <div className="schedule-time">
                  <Clock size={16} />
                  {c.time}
                </div>
                <div className="schedule-details">
                  <h4>{c.course || c.subject}</h4>
                  <p>{c.room} • {c.professor || ''}</p>
                </div>
                <div className="schedule-status">
                  <span className={`status-badge ${c.status === 'ongoing' ? 'ongoing' : 'upcoming'}`}>{c.status === 'ongoing' ? 'In Progress' : 'Upcoming'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fee-status-card">
          <div className="fee-header">
            <div className="fee-icon"><DollarSign size={24} /></div>
            <div className="fee-info">
              <h3>Fee Status</h3>
              <p>Academic Year 2024-25</p>
            </div>
          </div>
          <div className="fee-details">
            <div className="fee-item">
              <span>Total Fees</span>
              <span className="fee-amount">${totalFees.toLocaleString()}</span>
            </div>
            <div className="fee-item">
              <span>Paid Amount</span>
              <span className="fee-amount paid">${paidFees.toLocaleString()}</span>
            </div>
            <div className="fee-item">
              <span>Due Amount</span>
              <span className="fee-amount due">${dueFees.toLocaleString()}</span>
            </div>
          </div>
          <div className="fee-progress">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${paidPct}%` }} />
            </div>
            <span className="progress-text">{paidPct}% Paid</span>
          </div>
          <button className="btn btn-primary fee-pay-btn" onClick={() => navigate('/dashboard/student/fees')}>Pay Now</button>
        </div>
      </div>
    </div>
  );

  // Navigation items
  const navigation = [
    { name: 'Dashboard', icon: Home, href: '#', current: true },
    { name: 'Courses', icon: BookOpen, href: '#', current: false },
    { name: 'Assignments', icon: FileCheck, href: '#', current: false },
    { name: 'Grades', icon: Award, href: '#', current: false },
    { name: 'Attendance', icon: CalendarCheck, href: '#', current: false },
    { name: 'Schedule', icon: Calendar, href: '#', current: false },
    { name: 'Messages', icon: MessageSquare, href: '#', current: false },
    { name: 'Settings', icon: Settings, href: '#', current: false },
  ];

  // User navigation
  const userNavigation = [
    { name: 'Your Profile', href: '#' },
    { name: 'Settings', href: '#' },
    { name: 'Sign out', href: '#', onClick: () => logout() },
  ];

  // Stats cards data
  const statsCards = [
    { name: 'Total Courses', value: stats.totalCourses, icon: BookOpen, change: '+2 from last month', changeType: 'increase' },
    { name: 'Assignments Due', value: stats.assignmentsDue, icon: FileText, change: '+3 due soon', changeType: 'decrease' },
    { name: 'Attendance Rate', value: `${stats.attendanceRate}%`, icon: CheckCircle, change: '+5% from last month', changeType: 'increase' },
    { name: 'Current GPA', value: stats.gpa, icon: BarChart2, change: '+0.2 from last semester', changeType: 'increase' },
  ];

  // Recent grades table
  const RecentGrades = () => (
    <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Recent Grades</h3>
        <button
          type="button"
          className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Course
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Grade
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Score
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Credits
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">View</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {recentGrades.map((grade) => (
              <tr key={grade.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{grade.course}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    grade.grade === 'A' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    grade.grade.startsWith('A') ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    grade.grade.startsWith('B') ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {grade.grade}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                  {grade.score}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                  {grade.credits}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <a href="#" className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">View</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Upcoming classes component
  const UpcomingClasses = () => (
    <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Upcoming Classes</h3>
      </div>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {upcomingClasses.length === 0 ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            No upcoming classes
          </div>
        ) : (
          upcomingClasses.map((classItem) => (
            <div key={classItem.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50 dark:hover:bg-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-indigo-600 dark:text-indigo-300" />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{classItem.course}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{classItem.time} • {classItem.room}</div>
                  </div>
                </div>
                <div>
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    classItem.status === 'ongoing' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  }`}>
                    {classItem.status === 'ongoing' ? 'In Progress' : 'Upcoming'}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="px-4 py-4 sm:px-6 border-t border-gray-200 dark:border-gray-700">
        <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
          View full schedule<span aria-hidden="true"> &rarr;</span>
        </a>
      </div>
    </div>
  );

  // GPA Trend Chart
  const GpaTrendChart = () => (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">GPA Trend</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={gradeData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#6B7280" />
            <YAxis stroke="#6B7280" domain={[3.0, 4.0]} />
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: '#E5E7EB',
                borderRadius: '0.375rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
              labelStyle={{ color: '#111827', fontWeight: 600 }}
              itemStyle={{ color: '#4B5563' }}
              formatter={(value) => [`${value}`, 'GPA']}
            />
            <Area 
              type="monotone" 
              dataKey="gpa" 
              stroke="#3B82F6" 
              fillOpacity={1} 
              fill="url(#colorGpa)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  // Attendance Chart
  const AttendanceChart = () => (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Attendance Overview</h3>
      <div className="h-64 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={attendanceData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {attendanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: '#E5E7EB',
                borderRadius: '0.375rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
              formatter={(value, name, props) => [`${value}%`, name]}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  // Course Progress
  const CourseProgress = () => (
    <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Course Progress</h3>
      </div>
      <div className="px-4 py-5 sm:p-6">
        <div className="space-y-4">
          {courseProgress.map((course) => (
            <div key={course.name} className="mb-4">
              <div className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <span>{course.name}</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div 
                  className="h-2.5 rounded-full" 
                  style={{ 
                    width: `${course.progress}%`,
                    backgroundColor: course.color,
                    transition: 'width 0.6s ease-in-out'
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
    </div>
    </div>
  );

  // Quick Actions
  const QuickActions = () => (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            className="inline-flex items-center px-4 py-3 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="-ml-1 mr-2 h-5 w-5" />
            New Assignment
          </button>
          <button
            type="button"
            className="inline-flex items-center px-4 py-3 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <CalendarPlus className="-ml-1 mr-2 h-5 w-5 text-gray-500 dark:text-gray-300" />
            Add Event
          </button>
          <button
            type="button"
            className="inline-flex items-center px-4 py-3 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Upload className="-ml-1 mr-2 h-5 w-5 text-gray-500 dark:text-gray-300" />
            Upload File
          </button>
          <button
            type="button"
            className="inline-flex items-center px-4 py-3 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <MessageSquare className="-ml-1 mr-2 h-5 w-5" />
            New Message
          </button>
        </div>
      </div>
    </div>
  );

  // Upcoming Deadlines
  const UpcomingDeadlines = () => (
    <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Upcoming Deadlines</h3>
      </div>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {[1, 2, 3].map((item) => (
          <div key={item} className="px-4 py-4 sm:px-6 hover:bg-gray-50 dark:hover:bg-gray-700">
            <div className="flex items-center">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-300" />
              </div>
              <div className="ml-4">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {item === 1 ? 'Math Assignment #5' : item === 2 ? 'Science Project' : 'History Essay'}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Due {item === 1 ? 'tomorrow' : item === 2 ? 'in 3 days' : 'next week'}
                </div>
              </div>
              <div className="ml-auto">
                <button
                  type="button"
                  className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-full shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  {item === 1 ? 'Due Soon' : item === 2 ? 'Upcoming' : 'View'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 py-4 sm:px-6 border-t border-gray-200 dark:border-gray-700">
        <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
          View all deadlines<span aria-hidden="true"> &rarr;</span>
        </a>
      </div>
    </div>
  );

  // Main component return
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        {/* Mobile sidebar */}
        <div className="md:hidden">
          <div className={`fixed inset-0 z-40 ${sidebarOpen ? 'flex' : 'hidden'}`}>
            <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
            <div className="relative flex-1 flex flex-col w-64 max-w-xs bg-white dark:bg-gray-800">
              <div className="absolute top-0 right-0 -mr-12 pt-2">
                <button
                  type="button"
                  className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="sr-only">Close sidebar</span>
                  <X className="h-6 w-6 text-white" />
                </button>
              </div>
              <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
                <div className="flex-shrink-0 flex items-center px-4">
                  <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">UniSync</h1>
                </div>
              <nav className="mt-5 px-2 space-y-1">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${item.current
                      ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                      } group flex items-center px-2 py-2 text-base font-medium rounded-md`}
                  >
                    <item.icon
                      className={`${item.current
                        ? 'text-gray-500 dark:text-gray-300'
                        : 'text-gray-400 group-hover:text-gray-500 dark:text-gray-400 dark:group-hover:text-gray-300'
                        } mr-4 flex-shrink-0 h-6 w-6`}
                      aria-hidden="true"
                    />
                    {item.name}
                  </a>
                ))}
              </nav>
            </div>
            </div>
            <div className="flex-shrink-0 flex border-t border-gray-200 dark:border-gray-700 p-4">
              <a href="#" className="flex-shrink-0 w-full group block">
                <div className="flex items-center">
                  <div>
                    <img
                      className="inline-block h-9 w-9 rounded-full"
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt=""
                    />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900 dark:text-gray-200 dark:group-hover:text-white">
                      {user?.name || 'Student'}
                    </p>
                    <p className="text-xs font-medium text-gray-500 group-hover:text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-300">
                      View profile
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="flex-shrink-0 w-14"></div>
        </div>
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">UniSync</h1>
            </div>
            <div className="mt-5 flex-1 px-2 bg-white dark:bg-gray-800 space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`${item.current
                    ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                    } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
                >
                  <item.icon
                    className={`${item.current
                      ? 'text-gray-500 dark:text-gray-300'
                      : 'text-gray-400 group-hover:text-gray-500 dark:text-gray-400 dark:group-hover:text-gray-300'
                      } mr-3 flex-shrink-0 h-6 w-6`}
                    aria-hidden="true"
                  />
                  {item.name}
                </a>
              ))}
            </div>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-200 dark:border-gray-700 p-4">
            <div className="flex-shrink-0 w-full group block">
              <div className="flex items-center">
                <div>
                  <img
                    className="inline-block h-9 w-9 rounded-full"
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt=""
                  />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900 dark:text-gray-200 dark:group-hover:text-white">
                    {user?.name || 'Student'}
                  </p>
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="text-xs font-medium text-gray-500 group-hover:text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-300 flex items-center"
                  >
                    View profile
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
              
              {/* Profile dropdown */}
              {showProfileMenu && (
                <div className="origin-top-right absolute left-4 bottom-20 w-56 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                  <div className="py-1" role="none">
                    {userNavigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          if (item.onClick) item.onClick();
                          setShowProfileMenu(false);
                        }}
                        className="text-gray-700 dark:text-gray-200 block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                        role="menuitem"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navigation */}
        <header className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3">
            <button
              type="button"
              className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <Menu className="h-6 w-6" />
            </button>
          </div>
          
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {activeTab === 'overview' ? 'Dashboard' : 
               activeTab === 'courses' ? 'My Courses' :
               activeTab === 'assignments' ? 'Assignments' :
               activeTab === 'grades' ? 'Grades' : 'Dashboard'}
            </h1>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <button
                type="button"
                className="p-1 rounded-full text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 relative"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <span className="sr-only">View notifications</span>
                <Bell className="h-6 w-6" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
                )}
              </button>
              
              {/* Notifications dropdown */}
              <div className={`absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 z-50 ${showNotifications ? 'block' : 'hidden'}`}>
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">Notifications</h3>
                  <div className="flex items-center">
                    <button
                      type="button"
                      className="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                      onClick={markAllAsRead}
                    >
                      Mark all as read
                    </button>
                    <button
                      type="button"
                      className="ml-4 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                      onClick={() => setShowNotifications(false)}
                    >
                      <span className="sr-only">Close</span>
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                      No new notifications
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer ${!notification.read ? 'bg-blue-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-800'}`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="flex">
                            <div className="flex-shrink-0">
                              {!notification.read && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-1"></div>
                              )}
                            </div>
                            <div className="ml-3 flex-1">
                              <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">
                                  {notification.title}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  {notification.time}
                                </p>
                              </div>
                              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {notification.message}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="p-3 text-center bg-gray-50 dark:bg-gray-800 rounded-b-lg">
                  <a
                    href="#"
                    className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowNotifications(false);
                      // Navigate to notifications page
                    }}
                  >
                    View all notifications
                  </a>
                </div>
              </div>
              
              {/* Profile dropdown */}
              <div className="ml-3 relative">
                <div>
                  <button
                    type="button"
                    className="max-w-xs bg-white dark:bg-gray-800 flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    id="user-menu"
                    aria-expanded="false"
                    aria-haspopup="true"
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                  >
                    <span className="sr-only">Open user menu</span>
                    <img
                      className="h-8 w-8 rounded-full"
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt=""
                    />
                  </button>
                </div>
                
                <div
                  className={`origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-50 ${showProfileMenu ? 'block' : 'hidden'}`}
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="user-menu"
                >
                  {userNavigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        if (item.onClick) item.onClick();
                        setShowProfileMenu(false);
                      }}
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                      role="menuitem"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <button 
              className="btn btn-primary flex items-center"
              onClick={() => navigate('/student/schedule')}
            >
              <Calendar className="mr-2" size={16} />
              View Schedule
            </button>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto focus:outline-none p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 border border-gray-100 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -5 }}
          onClick={() => navigate('/student/courses')}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Enrolled Courses</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalCourses}</h3>
              <div className="mt-2 flex items-center text-sm text-green-600 dark:text-green-400">
                <TrendingUp size={14} className="mr-1" />
                <span>+2 this semester</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <BookOpen size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 border border-gray-100 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -5 }}
          onClick={() => navigate('/student/assignments')}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Completed Assignments</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.completedAssignments}
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">
                  / {stats.completedAssignments + stats.pendingAssignments}
                </span>
              </h3>
              <div className="mt-2 flex items-center text-sm text-green-600 dark:text-green-400">
                <TrendingUp size={14} className="mr-1" />
                <span>85% success rate</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
              <FileCheck size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 border border-gray-100 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -5 }}
          onClick={() => navigate('/student/assignments?filter=pending')}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Pending Assignments</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.pendingAssignments}
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">
                  due soon
                </span>
              </h3>
              <div className="mt-2 flex items-center text-amber-600 dark:text-amber-400">
                <AlertCircle size={14} className="mr-1" />
                <span>
                  {Math.ceil((stats.pendingAssignments / (stats.completedAssignments + stats.pendingAssignments)) * 100)}% of total
                </span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
              <AlertCircle size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 border border-gray-100 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ y: -5 }}
          onClick={() => navigate('/student/attendance')}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Attendance Rate</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.attendanceRate}%
              </h3>
              <div className="mt-2 flex items-center text-blue-600 dark:text-blue-400">
                <TrendingUp size={14} className="mr-1" />
                <span>+5% from last month</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
              <Users size={24} />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="dashboard-grid grid-cols-2">
        {/* GPA Trend Chart */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="chart-header">
            <h3 className="chart-title">GPA Trend</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={gradeData}>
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
                dataKey="gpa" 
                stroke="var(--primary-color)" 
                strokeWidth={3}
                dot={{ fill: 'var(--primary-color)', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Attendance Chart */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="chart-header">
            <h3 className="chart-title">Attendance Overview</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={attendanceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {attendanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="attendance-stats">
            <div className="attendance-stat">
              <div className="attendance-dot present"></div>
              <span>Present: {stats.attendanceRate}%</span>
            </div>
            <div className="attendance-stat">
              <div className="attendance-dot absent"></div>
              <span>Absent: {100 - stats.attendanceRate}%</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="dashboard-grid grid-cols-2">
        {/* Recent Grades */}
        <motion.div 
          className="premium-table"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="table-header">
            <h3 className="table-title">Recent Grades</h3>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Grade</th>
                  <th>Points</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentGrades.map((grade, index) => (
                  <tr key={index}>
                    <td>{grade.subject}</td>
                    <td>
                      <span className={`grade-badge grade-${grade.grade.charAt(0).toLowerCase()}`}>
                        {grade.grade}
                      </span>
                    </td>
                    <td>{grade.points}</td>
                    <td>{new Date(grade.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Today's Schedule */}
        <motion.div 
          className="premium-table"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="table-header">
            <h3 className="table-title">Today's Classes</h3>
          </div>
          <div className="schedule-list">
            {upcomingClasses.map((classItem, index) => (
              <div key={index} className="schedule-item">
                <div className="schedule-time">
                  <Clock size={16} />
                  {classItem.time}
                </div>
                <div className="schedule-details">
                  <h4>{classItem.subject}</h4>
                  <p>{classItem.room} • {classItem.professor}</p>
                </div>
                <div className="schedule-status">
                  <span className="status-badge upcoming">Upcoming</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Fee Status */}
      <motion.div 
        className="fee-status-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <motion.div 
          className="fee-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="fee-header">
            <div className="fee-icon">
              <DollarSign size={24} />
            </div>
            <div className="fee-info">
              <h3>Fee Status</h3>
              <p>Academic Year 2024-25</p>
            </div>
          </div>
          <div className="fee-details">
            <div className="fee-item">
              <span>Total Fees</span>
              <span className="fee-amount">${(stats.totalFees ?? stats.fees?.total ?? 0).toLocaleString()}</span>
            </div>
            <div className="fee-item">
              <span>Paid Amount</span>
              <span className="fee-amount paid">${(stats.paidFees ?? stats.fees?.paid ?? 0).toLocaleString()}</span>
            </div>
            <div className="fee-item">
              <span>Due Amount</span>
              <span className="fee-amount due">${(stats.dueFees ?? ((stats.fees?.total ?? 0) - (stats.fees?.paid ?? 0)) ?? 0).toLocaleString()}</span>
            </div>
          </div>
          <div className="fee-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${(() => { const total = (stats.totalFees ?? stats.fees?.total ?? 0); const paid = (stats.paidFees ?? stats.fees?.paid ?? 0); return total > 0 ? (paid / total) * 100 : 0; })()}%` }}
              />
            </div>
            <span className="progress-text">
              {(() => { const total = (stats.totalFees ?? stats.fees?.total ?? 0); const paid = (stats.paidFees ?? stats.fees?.paid ?? 0); return total > 0 ? Math.round((paid / total) * 100) : 0; })()}% Paid
            </span>
          </div>
          <button className="btn btn-primary fee-pay-btn">
            Pay Now
          </button>
        </motion.div>
      </motion.div>
    </main>
      </div>
    </div>
  );
};

export default StudentDashboard;