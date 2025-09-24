import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, Building, BookOpen, Award, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    // Additional fields based on role
    studentId: '',
    employeeId: '',
    department: '',
    semester: 1,
    batch: '',
    designation: '',
    qualification: '',
    adminLevel: 'super',
    departmentAccess: 'All Departments'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    // Prepare additional data based on role
    const additionalData = {};
    if (formData.role === 'student') {
      additionalData.studentId = formData.studentId || `STU${Date.now()}`;
      additionalData.department = '507f1f77bcf86cd799439011'; // Default department ID
      additionalData.semester = formData.semester;
      additionalData.batch = formData.batch || '2024';
    } else if (formData.role === 'faculty') {
      additionalData.employeeId = formData.employeeId || `FAC${Date.now()}`;
      additionalData.department = '507f1f77bcf86cd799439011'; // Default department ID
      additionalData.designation = formData.designation || 'Assistant Professor';
      additionalData.qualification = formData.qualification || 'PhD';
    } else if (formData.role === 'admin') {
      // Admin users have specific additional data
      additionalData.adminLevel = formData.adminLevel || 'super';
      additionalData.departmentAccess = formData.departmentAccess || 'All Departments';
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      additionalData
    };

    const result = await register(userData);
    
    if (result.success) {
      toast.success(`Welcome ${result.user.name}! Registration successful.`);
    } else {
      toast.error(result.message);
    }
    
    setIsLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'student': return <BookOpen size={20} />;
      case 'faculty': return <Award size={20} />;
      case 'admin': return <Users size={20} />;
      default: return <Building size={20} />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'student': return 'role-student';
      case 'faculty': return 'role-faculty';
      case 'admin': return 'role-admin';
      default: return 'role-default';
    }
  };

  return (
    <div className="auth-container register-container">
      <div className="auth-background">
        <div className="auth-gradient"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
      
      <div className="register-layout">
        {/* Left Side - Welcome Section */}
        <motion.div 
          className="register-welcome"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="welcome-content">
            <motion.div 
              className="welcome-logo"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
              <GraduationCap size={60} />
            </motion.div>
            <h1 className="welcome-title">Welcome to Campus</h1>
            <p className="welcome-subtitle">Join our premium education management platform</p>
            
            <div className="welcome-features">
              <motion.div 
                className="feature-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="feature-icon">
                  <BookOpen size={24} />
                </div>
                <div className="feature-text">
                  <h3>Smart Learning</h3>
                  <p>Advanced course management and tracking</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="feature-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="feature-icon">
                  <Award size={24} />
                </div>
                <div className="feature-text">
                  <h3>Excellence Tracking</h3>
                  <p>Real-time performance analytics</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="feature-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <div className="feature-icon">
                  <Users size={24} />
                </div>
                <div className="feature-text">
                  <h3>Community</h3>
                  <p>Connect with students and faculty</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Registration Form */}
        <motion.div 
          className="register-form-container"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="register-form-card">
            <div className="form-header">
              <h2 className="form-title">Create Account</h2>
              <p className="form-subtitle">Fill in your details to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="register-form">
              <div className="form-row">
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <div className="input-wrapper">
                    <User className="input-icon" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">Email Address</label>
                  <div className="input-wrapper">
                    <Mail className="input-icon" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Select Your Role</label>
                <div className="role-selector">
                  {['student', 'faculty', 'admin'].map((role) => (
                    <motion.div
                      key={role}
                      className={`role-option ${formData.role === role ? 'selected' : ''} ${getRoleColor(role)}`}
                      onClick={() => setFormData({...formData, role})}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="role-icon">
                        {getRoleIcon(role)}
                      </div>
                      <div className="role-info">
                        <h4>{role.charAt(0).toUpperCase() + role.slice(1)}</h4>
                        <p>
                          {role === 'student' && 'Access courses and assignments'}
                          {role === 'faculty' && 'Manage classes and students'}
                          {role === 'admin' && 'Full system administration'}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Role-specific fields */}
              {formData.role === 'student' && (
                <motion.div 
                  className="role-specific-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="form-row">
                    <div className="input-group">
                      <label className="input-label">Student ID (Optional)</label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={20} />
                        <input
                          type="text"
                          name="studentId"
                          value={formData.studentId}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="Auto-generated if empty"
                        />
                      </div>
                    </div>
                    <div className="input-group">
                      <label className="input-label">Semester</label>
                      <div className="input-wrapper">
                        <BookOpen className="input-icon" size={20} />
                        <select
                          name="semester"
                          value={formData.semester}
                          onChange={handleChange}
                          className="input-field"
                        >
                          {[1,2,3,4,5,6,7,8].map(sem => (
                            <option key={sem} value={sem}>Semester {sem}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {formData.role === 'faculty' && (
                <motion.div 
                  className="role-specific-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="form-row">
                    <div className="input-group">
                      <label className="input-label">Employee ID (Optional)</label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={20} />
                        <input
                          type="text"
                          name="employeeId"
                          value={formData.employeeId}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="Auto-generated if empty"
                        />
                      </div>
                    </div>
                    <div className="input-group">
                      <label className="input-label">Designation</label>
                      <div className="input-wrapper">
                        <Award className="input-icon" size={20} />
                        <input
                          type="text"
                          name="designation"
                          value={formData.designation}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="e.g., Assistant Professor"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {formData.role === 'admin' && (
                <motion.div 
                  className="role-specific-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="form-row">
                    <div className="input-group">
                      <label className="input-label">Admin Level</label>
                      <div className="input-wrapper">
                        <Users className="input-icon" size={20} />
                        <select
                          name="adminLevel"
                          value={formData.adminLevel || 'super'}
                          onChange={handleChange}
                          className="input-field"
                        >
                          <option value="super">Super Admin</option>
                          <option value="admin">Admin</option>
                          <option value="moderator">Moderator</option>
                        </select>
                      </div>
                    </div>
                    <div className="input-group">
                      <label className="input-label">Department Access</label>
                      <div className="input-wrapper">
                        <Building className="input-icon" size={20} />
                        <input
                          type="text"
                          name="departmentAccess"
                          value={formData.departmentAccess || 'All Departments'}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="e.g., All Departments"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="form-row">
                <div className="input-group">
                  <label className="input-label">Password</label>
                  <div className="input-wrapper">
                    <Lock className="input-icon" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Create a password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">Confirm Password</label>
                  <div className="input-wrapper">
                    <Lock className="input-icon" size={20} />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Confirm your password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>
              </div>

              <motion.button
                type="submit"
                className="btn btn-primary register-submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="loading-spinner"></div>
                ) : (
                  'Create Account'
                )}
              </motion.button>
            </form>

            <div className="form-footer">
              <p>Already have an account? <Link to="/login" className="login-link">Sign In</Link></p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;