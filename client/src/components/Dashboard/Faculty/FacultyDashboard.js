import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Users, 
  FileText, 
  Calendar, 
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Upload,
  MessageSquare
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useLocation, useNavigate } from 'react-router-dom';
import { useData } from '../../../contexts/DataContext';
import { AdminAPI } from '../../../api';
import FacultyProfileCards from './FacultyProfileCards';
import FacultyCourses from './FacultyCourses';
import FacultyAssignments from './FacultyAssignments';
import FacultyAttendance from './FacultyAttendance';
import FacultyGradebook from './FacultyGradebook';
import FacultyTimetable from './FacultyTimetable';
import FacultyAnnouncements from './FacultyAnnouncements';
import './FacultyDashboard.css';
import './FacultyPages.css';
const FacultyDashboard = () => {
  const [stats] = useState({
    totalCourses: 4,
    totalStudents: 180,
    pendingAssignments: 12,
    gradedAssignments: 45,
    averageAttendance: 87,
    upcomingClasses: 3
  });

  const [myCourses] = useState([
    { id: 1, name: 'Advanced Mathematics', students: 45, completion: 78 },
    { id: 2, name: 'Calculus I', students: 52, completion: 85 },
    { id: 3, name: 'Statistics', students: 38, completion: 92 },
    { id: 4, name: 'Linear Algebra', students: 45, completion: 67 }
  ]);

  const [recentSubmissions] = useState([
    { student: 'John Doe', assignment: 'Calculus Assignment 3', submitted: '2 hours ago', status: 'pending' },
    { student: 'Jane Smith', assignment: 'Statistics Project', submitted: '5 hours ago', status: 'graded' },
    { student: 'Mike Johnson', assignment: 'Math Quiz 2', submitted: '1 day ago', status: 'pending' },
    { student: 'Sarah Wilson', assignment: 'Linear Algebra HW', submitted: '2 days ago', status: 'graded' }
  ]);

  const attendanceData = [
    { week: 'Week 1', attendance: 92 },
    { week: 'Week 2', attendance: 88 },
    { week: 'Week 3', attendance: 85 },
    { week: 'Week 4', attendance: 90 },
    { week: 'Week 5', attendance: 87 }
  ];

  const gradeDistribution = [
    { grade: 'A', count: 45 },
    { grade: 'B', count: 38 },
    { grade: 'C', count: 22 },
    { grade: 'D', count: 8 },
    { grade: 'F', count: 3 }
  ];

  const navigate = useNavigate();
  const location = useLocation();
  const { events, attendanceRecords } = useData();
  const [campusEvents, setCampusEvents] = useState([]);
  React.useEffect(() => {
    AdminAPI.listEvents().then(setCampusEvents).catch(() => {});
  }, []);

  // Deep-link support: /dashboard/faculty/<section>
  const path = (location.pathname || '').toLowerCase();
  const facultySection = ['courses','assignments','attendance','gradebook','timetable','announcements']
    .find(k => path.includes(`/faculty/${k}`));

  if (facultySection) {
    const BackBar = (
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>
      </div>
    );
    return (
      <div className="faculty-dashboard">
        {BackBar}
        {facultySection === 'courses' && <FacultyCourses />}
        {facultySection === 'assignments' && <FacultyAssignments />}
        {facultySection === 'attendance' && <FacultyAttendance />}
        {facultySection === 'gradebook' && <FacultyGradebook />}
        {facultySection === 'timetable' && <FacultyTimetable />}
        {facultySection === 'announcements' && <FacultyAnnouncements />}
      </div>
    );
  }

  return (
    <div className="faculty-dashboard">
      <motion.div 
        className="dashboard-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Faculty Dashboard</h1>
          <p>Manage your courses and track student progress</p>
        </div>
        <div className="header-actions" style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={() => navigate('/dashboard/faculty/assignments')}>
            <Upload size={16} />
            Upload Assignment
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard/faculty/timetable')}>
            <Calendar size={16} />
            Schedule
          </button>
        </div>
      </motion.div>
      {/* Campus Events - moved below header for better alignment */}
      <div className="dashboard-grid grid-cols-1" style={{ marginTop: 16 }}>
        <motion.div 
          className="premium-table"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="table-header"><h3 className="table-title">Campus Events</h3></div>
          <div style={{ padding: 16 }}>
            {campusEvents && campusEvents.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
                {campusEvents.slice(0,6).map(e => (
                  <div key={e._id} className="action-card" style={{ padding: 0, overflow: 'hidden' }}>
                    {e.imageUrl ? (
                      <img src={e.imageUrl} alt="event" style={{ width: '100%', height: 120, objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: 120, background: 'var(--bg-secondary)' }} />
                    )}
                    <div style={{ padding: 12 }}>
                      <div style={{ fontWeight: 700, marginBottom: 6 }}>{e.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                        {e.date} • {e.location}
                      </div>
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
        </motion.div>
      </div>
      {/* Faculty Profiles */}
      <div style={{ margin: '16px 0' }}>
        <FacultyProfileCards />
      </div>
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
              <BookOpen size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.totalCourses}</div>
          <div className="stat-label">My Courses</div>
          <div className="stat-change positive">
            <TrendingUp size={12} />
            Active this semester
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
              <Users size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.totalStudents}</div>
          <div className="stat-label">Total Students</div>
          <div className="stat-change positive">
            <TrendingUp size={12} />
            Across all courses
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
              <AlertCircle size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.pendingAssignments}</div>
          <div className="stat-label">Pending Grades</div>
          <div className="stat-change negative">
            <Clock size={12} />
            Needs attention
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="stat-header">
            <div className="stat-icon primary">
              <CheckCircle size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.averageAttendance}%</div>
          <div className="stat-label">Avg Attendance</div>
          <div className="stat-change positive">
            <TrendingUp size={12} />
            +3% from last month
          </div>
        </motion.div>
      </div>

      <div className="dashboard-grid grid-cols-2">
        {/* Attendance Trend */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="chart-header">
            <h3 className="chart-title">Attendance Trend</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="week" stroke="var(--text-muted)" />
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
                dataKey="attendance" 
                stroke="var(--primary-color)" 
                strokeWidth={3}
                dot={{ fill: 'var(--primary-color)', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Grade Distribution */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="chart-header">
            <h3 className="chart-title">Grade Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={gradeDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="grade" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="var(--primary-color)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="dashboard-grid grid-cols-2">
        {/* My Courses */}
        <motion.div 
          className="premium-table"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="table-header">
            <h3 className="table-title">My Courses</h3>
          </div>
          <div className="courses-list">
            {myCourses.map((course) => (
              <div key={course.id} className="course-item">
                <div className="course-info">
                  <h4>{course.name}</h4>
                  <p>{course.students} students enrolled</p>
                </div>
                <div className="course-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${course.completion}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{course.completion}%</span>
                </div>
                <div className="course-actions">
                  <button className="btn-icon" title="View Gradebook" onClick={() => navigate('/dashboard/faculty/gradebook')}>
                    <FileText size={16} />
                  </button>
                  <button className="btn-icon" title="Manage Students" onClick={() => navigate('/dashboard/faculty/attendance')}>
                    <Users size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Submissions */}
        <motion.div 
          className="premium-table"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="table-header">
            <h3 className="table-title">Recent Submissions</h3>
          </div>
          <div className="submissions-list">
            {recentSubmissions.map((submission, index) => (
              <div key={index} className="submission-item">
                <div className="submission-info">
                  <h4>{submission.student}</h4>
                  <p>{submission.assignment}</p>
                  <span className="submission-time">{submission.submitted}</span>
                </div>
                <div className="submission-status">
                  <span className={`status-badge ${submission.status}`}>
                    {submission.status === 'pending' ? 'Pending' : 'Graded'}
                  </span>
                </div>
                <div className="submission-actions">
                  {submission.status === 'pending' && (
                    <button className="btn btn-primary btn-sm" onClick={() => navigate('/dashboard/faculty/gradebook')}>Grade</button>
                  )}
                  <button className="btn-icon">
                    <MessageSquare size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Attendance */}
      <div className="dashboard-grid grid-cols-1">
        <motion.div 
          className="premium-table"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="table-header"><h3 className="table-title">Recent Attendance</h3>
            <div className="header-actions"><button className="btn btn-outline" onClick={() => navigate('/dashboard/faculty/attendance')}><Calendar size={14}/> Manage Attendance</button></div>
          </div>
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
                {attendanceRecords && attendanceRecords.length > 0 ? attendanceRecords.slice(-8).reverse().map(r => (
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
        </motion.div>
      </div>
    </div>
  );
};

export default FacultyDashboard;