import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Admin endpoints
export const AdminAPI = {
  // Students
  listStudents: () => api.get('/admin/students').then(r => r.data),
  createStudent: (payload) => api.post('/admin/students', payload).then(r => r.data),
  updateStudent: (id, payload) => api.put(`/admin/students/${id}`, payload).then(r => r.data),
  deleteStudent: (id) => api.delete(`/admin/students/${id}`).then(r => r.data),

  // Faculty
  listFaculty: () => api.get('/admin/faculty').then(r => r.data),
  createFaculty: (payload) => api.post('/admin/faculty', payload).then(r => r.data),
  updateFaculty: (id, payload) => api.put(`/admin/faculty/${id}`, payload).then(r => r.data),
  deleteFaculty: (id) => api.delete(`/admin/faculty/${id}`).then(r => r.data),

  // Courses
  listCourses: () => api.get('/admin/courses').then(r => r.data),
  createCourse: (payload) => api.post('/admin/courses', payload).then(r => r.data),
  updateCourse: (id, payload) => api.put(`/admin/courses/${id}`, payload).then(r => r.data),
  deleteCourse: (id) => api.delete(`/admin/courses/${id}`).then(r => r.data),

  // Announcements
  listAnnouncements: () => api.get('/admin/announcements').then(r => r.data),
  createAnnouncement: (payload) => api.post('/admin/announcements', payload).then(r => r.data),
  deleteAnnouncement: (id) => api.delete(`/admin/announcements/${id}`).then(r => r.data),

  // Events
  listEvents: () => api.get('/admin/events').then(r => r.data),
  createEvent: (payload) => api.post('/admin/events', payload).then(r => r.data),
  updateEvent: (id, payload) => api.put(`/admin/events/${id}`, payload).then(r => r.data),
  deleteEvent: (id) => api.delete(`/admin/events/${id}`).then(r => r.data),
};

export const StudentAPI = {
  createFeesOrder: (amount, currency = 'INR') => api.post('/student/fees/create-order', { amount, currency }).then(r => r.data),
  verifyFeesPayment: (payload) => api.post('/student/fees/verify', payload).then(r => r.data),
  getProfile: () => api.get('/student/profile').then(r => r.data),
  updateProfile: (payload) => api.put('/student/profile', payload).then(r => r.data),
};

export default api;


