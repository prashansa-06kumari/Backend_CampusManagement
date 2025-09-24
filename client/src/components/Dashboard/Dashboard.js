import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import Header from './Header';
import AdminDashboard from './Admin/AdminDashboard';
import FacultyDashboard from './Faculty/FacultyDashboard';
import StudentDashboard from './Student/StudentDashboard';
import FacultyCourses from './Faculty/FacultyCourses';
import FacultyAssignments from './Faculty/FacultyAssignments';
import FacultyAttendance from './Faculty/FacultyAttendance';
import FacultyGradebook from './Faculty/FacultyGradebook';
import FacultyAnnouncements from './Faculty/FacultyAnnouncements';
import FacultyTimetable from './Faculty/FacultyTimetable';

import { useAuth } from '../../contexts/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user } = useAuth();

  const getDashboardComponent = () => {
    switch (user?.role) {
      case 'admin':
        return <AdminDashboard />;
      case 'faculty':
        return <FacultyDashboard />;
      case 'student':
        return <StudentDashboard />;
      default:
        return <div>Invalid user role</div>;
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className={`dashboard-main ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header />
        
        <motion.div 
          className="dashboard-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={getDashboardComponent()} />
            <Route path="/*" element={getDashboardComponent()} />
            {/* Faculty nested routes */}
            <Route path="/faculty/courses" element={<FacultyCourses />} />
            <Route path="/faculty/assignments" element={<FacultyAssignments />} />
            <Route path="/faculty/attendance" element={<FacultyAttendance />} />
            <Route path="/faculty/gradebook" element={<FacultyGradebook />} />
            <Route path="/faculty/announcements" element={<FacultyAnnouncements />} />
            <Route path="/faculty/schedule" element={<FacultyTimetable />} />
          </Routes>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;