import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Upload,
  Download,
  Eye,
  Calendar,
  Filter,
  Search
} from 'lucide-react';
import './StudentPages.css';

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: 'Calculus Problem Set 4',
      course: 'Advanced Mathematics',
      courseCode: 'MATH301',
      dueDate: '2024-01-25',
      submittedDate: '2024-01-23',
      status: 'submitted',
      grade: 'A-',
      maxPoints: 100,
      earnedPoints: 92,
      description: 'Solve the given calculus problems focusing on integration techniques.',
      attachments: ['problem_set_4.pdf'],
      submission: {
        files: ['solution_set_4.pdf'],
        submittedAt: '2024-01-23T14:30:00Z',
        feedback: 'Excellent work! Minor error in problem 3, but overall very good understanding.'
      }
    },
    {
      id: 2,
      title: 'Physics Lab Report - Pendulum',
      course: 'Physics Laboratory',
      courseCode: 'PHYS201',
      dueDate: '2024-01-28',
      submittedDate: null,
      status: 'in_progress',
      grade: null,
      maxPoints: 50,
      earnedPoints: null,
      description: 'Write a comprehensive lab report on the pendulum experiment conducted in class.',
      attachments: ['lab_guidelines.pdf', 'data_template.xlsx'],
      submission: null
    },
    {
      id: 3,
      title: 'Programming Assignment - Sorting Algorithms',
      course: 'Computer Science Fundamentals',
      courseCode: 'CS101',
      dueDate: '2024-01-30',
      submittedDate: null,
      status: 'not_started',
      grade: null,
      maxPoints: 75,
      earnedPoints: null,
      description: 'Implement and compare different sorting algorithms (bubble sort, merge sort, quick sort).',
      attachments: ['assignment_specs.pdf', 'starter_code.zip'],
      submission: null
    },
    {
      id: 4,
      title: 'Essay - Modern Physics Applications',
      course: 'Physics Laboratory',
      courseCode: 'PHYS201',
      dueDate: '2024-02-05',
      submittedDate: null,
      status: 'not_started',
      grade: null,
      maxPoints: 100,
      earnedPoints: null,
      description: 'Write a 2000-word essay on modern applications of physics in technology.',
      attachments: ['essay_guidelines.pdf'],
      submission: null
    },
    {
      id: 5,
      title: 'Mathematical Proof Assignment',
      course: 'Advanced Mathematics',
      courseCode: 'MATH301',
      dueDate: '2024-01-20',
      submittedDate: '2024-01-18',
      status: 'graded',
      grade: 'B+',
      maxPoints: 80,
      earnedPoints: 72,
      description: 'Provide formal proofs for the given mathematical theorems.',
      attachments: ['proof_problems.pdf'],
      submission: {
        files: ['proofs_solution.pdf'],
        submittedAt: '2024-01-18T16:45:00Z',
        feedback: 'Good proofs overall. Proof 2 needs more rigorous justification.'
      }
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [uploadFiles, setUploadFiles] = useState([]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted': return 'status-submitted';
      case 'graded': return 'status-graded';
      case 'in_progress': return 'status-progress';
      case 'not_started': return 'status-not-started';
      case 'overdue': return 'status-overdue';
      default: return 'status-default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted': return <Upload size={16} />;
      case 'graded': return <CheckCircle size={16} />;
      case 'in_progress': return <Clock size={16} />;
      case 'not_started': return <FileText size={16} />;
      case 'overdue': return <AlertCircle size={16} />;
      default: return <FileText size={16} />;
    }
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredAssignments = assignments.filter(assignment => {
    const matchesFilter = filter === 'all' || assignment.status === filter;
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.course.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setUploadFiles(prev => [...prev, ...files]);
  };

  const submitAssignment = (assignmentId) => {
    setAssignments(prev => prev.map(assignment => 
      assignment.id === assignmentId 
        ? { 
            ...assignment, 
            status: 'submitted',
            submittedDate: new Date().toISOString().split('T')[0],
            submission: {
              files: uploadFiles.map(f => f.name),
              submittedAt: new Date().toISOString(),
              feedback: null
            }
          }
        : assignment
    ));
    setUploadFiles([]);
    setSelectedAssignment(null);
  };

  return (
    <div className="student-assignments">
      <motion.div 
        className="page-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Assignments</h1>
          <p>Track and submit your course assignments</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <Calendar size={16} />
            Calendar View
          </button>
        </div>
      </motion.div>

      {!selectedAssignment ? (
        <>
          {/* Filters and Search */}
          <div className="assignments-controls">
            <div className="search-container">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search assignments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="filter-container">
              <Filter size={16} />
              <select 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Assignments</option>
                <option value="not_started">Not Started</option>
                <option value="in_progress">In Progress</option>
                <option value="submitted">Submitted</option>
                <option value="graded">Graded</option>
              </select>
            </div>
          </div>

          {/* Assignment Stats */}
          <div className="assignment-stats">
            <div className="stat-card">
              <div className="stat-number">{assignments.filter(a => a.status === 'not_started').length}</div>
              <div className="stat-label">Not Started</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{assignments.filter(a => a.status === 'in_progress').length}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{assignments.filter(a => a.status === 'submitted').length}</div>
              <div className="stat-label">Submitted</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{assignments.filter(a => a.status === 'graded').length}</div>
              <div className="stat-label">Graded</div>
            </div>
          </div>

          {/* Assignments List */}
          <div className="assignments-list">
            {filteredAssignments.map((assignment, index) => (
              <motion.div
                key={assignment.id}
                className="assignment-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedAssignment(assignment)}
              >
                <div className="assignment-header">
                  <div className="assignment-info">
                    <h3>{assignment.title}</h3>
                    <p>{assignment.course} ({assignment.courseCode})</p>
                  </div>
                  <div className={`assignment-status ${getStatusColor(assignment.status)}`}>
                    {getStatusIcon(assignment.status)}
                    <span>{assignment.status.replace('_', ' ').toUpperCase()}</span>
                  </div>
                </div>

                <div className="assignment-details">
                  <div className="detail-item">
                    <Calendar size={16} />
                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    <span className={`days-left ${getDaysUntilDue(assignment.dueDate) < 3 ? 'urgent' : ''}`}>
                      ({getDaysUntilDue(assignment.dueDate)} days left)
                    </span>
                  </div>
                  
                  {assignment.grade && (
                    <div className="detail-item">
                      <CheckCircle size={16} />
                      <span>Grade: {assignment.grade} ({assignment.earnedPoints}/{assignment.maxPoints})</span>
                    </div>
                  )}
                </div>

                <div className="assignment-actions">
                  <button className="btn btn-secondary btn-sm">
                    <Eye size={14} />
                    View Details
                  </button>
                  {assignment.status === 'not_started' || assignment.status === 'in_progress' ? (
                    <button className="btn btn-primary btn-sm">
                      <Upload size={14} />
                      Submit
                    </button>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <motion.div 
          className="assignment-detail"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="assignment-detail-header">
            <button 
              className="btn btn-secondary"
              onClick={() => setSelectedAssignment(null)}
            >
              ← Back to Assignments
            </button>
            <div className="assignment-title">
              <h2>{selectedAssignment.title}</h2>
              <p>{selectedAssignment.course} ({selectedAssignment.courseCode})</p>
            </div>
            <div className={`assignment-status ${getStatusColor(selectedAssignment.status)}`}>
              {getStatusIcon(selectedAssignment.status)}
              <span>{selectedAssignment.status.replace('_', ' ').toUpperCase()}</span>
            </div>
          </div>

          <div className="assignment-content">
            <div className="assignment-info-grid">
              <div className="info-card">
                <h3>Assignment Details</h3>
                <div className="info-item">
                  <strong>Due Date:</strong> {new Date(selectedAssignment.dueDate).toLocaleDateString()}
                </div>
                <div className="info-item">
                  <strong>Points:</strong> {selectedAssignment.maxPoints}
                </div>
                {selectedAssignment.submittedDate && (
                  <div className="info-item">
                    <strong>Submitted:</strong> {new Date(selectedAssignment.submittedDate).toLocaleDateString()}
                  </div>
                )}
                {selectedAssignment.grade && (
                  <div className="info-item">
                    <strong>Grade:</strong> {selectedAssignment.grade} ({selectedAssignment.earnedPoints}/{selectedAssignment.maxPoints})
                  </div>
                )}
              </div>

              <div className="info-card">
                <h3>Description</h3>
                <p>{selectedAssignment.description}</p>
              </div>
            </div>

            {/* Assignment Files */}
            <div className="assignment-files">
              <h3>Assignment Files</h3>
              <div className="files-list">
                {selectedAssignment.attachments.map((file, index) => (
                  <div key={index} className="file-item">
                    <FileText size={16} />
                    <span>{file}</span>
                    <button className="btn-icon">
                      <Download size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Submission Section */}
            {selectedAssignment.status === 'not_started' || selectedAssignment.status === 'in_progress' ? (
              <div className="submission-section">
                <h3>Submit Assignment</h3>
                <div className="upload-area">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="file-input"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="upload-label">
                    <Upload size={24} />
                    <span>Click to upload files or drag and drop</span>
                  </label>
                </div>
                
                {uploadFiles.length > 0 && (
                  <div className="uploaded-files">
                    <h4>Files to Submit:</h4>
                    {uploadFiles.map((file, index) => (
                      <div key={index} className="uploaded-file">
                        <FileText size={16} />
                        <span>{file.name}</span>
                        <button 
                          onClick={() => setUploadFiles(prev => prev.filter((_, i) => i !== index))}
                          className="remove-file"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button 
                      className="btn btn-primary"
                      onClick={() => submitAssignment(selectedAssignment.id)}
                    >
                      Submit Assignment
                    </button>
                  </div>
                )}
              </div>
            ) : selectedAssignment.submission ? (
              <div className="submission-section">
                <h3>Your Submission</h3>
                <div className="submission-info">
                  <div className="info-item">
                    <strong>Submitted:</strong> {new Date(selectedAssignment.submission.submittedAt).toLocaleString()}
                  </div>
                  <div className="submitted-files">
                    <strong>Files:</strong>
                    {selectedAssignment.submission.files.map((file, index) => (
                      <div key={index} className="file-item">
                        <FileText size={16} />
                        <span>{file}</span>
                      </div>
                    ))}
                  </div>
                  {selectedAssignment.submission.feedback && (
                    <div className="feedback">
                      <strong>Feedback:</strong>
                      <p>{selectedAssignment.submission.feedback}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default StudentAssignments;