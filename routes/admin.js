const express = require('express');
const router = express.Router();

const AdminStudent = require('../models/AdminStudent');
const AdminFaculty = require('../models/AdminFaculty');
const AdminCourse = require('../models/AdminCourse');
const Announcement = require('../models/Announcement');
const Event = require('../models/Event');

// Generic helpers
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Students CRUD
router.get('/students', asyncHandler(async (req, res) => {
  const items = await AdminStudent.find().sort({ createdAt: -1 });
  res.json(items);
}));
router.post('/students', asyncHandler(async (req, res) => {
  const created = await AdminStudent.create(req.body);
  res.status(201).json(created);
}));
router.put('/students/:id', asyncHandler(async (req, res) => {
  const updated = await AdminStudent.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}));
router.delete('/students/:id', asyncHandler(async (req, res) => {
  const deleted = await AdminStudent.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
}));

// Faculty CRUD
router.get('/faculty', asyncHandler(async (req, res) => {
  const items = await AdminFaculty.find().sort({ createdAt: -1 });
  res.json(items);
}));
router.post('/faculty', asyncHandler(async (req, res) => {
  const created = await AdminFaculty.create(req.body);
  res.status(201).json(created);
}));
router.put('/faculty/:id', asyncHandler(async (req, res) => {
  const updated = await AdminFaculty.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}));
router.delete('/faculty/:id', asyncHandler(async (req, res) => {
  const deleted = await AdminFaculty.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
}));

// Courses CRUD
router.get('/courses', asyncHandler(async (req, res) => {
  const items = await AdminCourse.find().sort({ createdAt: -1 });
  res.json(items);
}));
router.post('/courses', asyncHandler(async (req, res) => {
  const created = await AdminCourse.create(req.body);
  res.status(201).json(created);
}));
router.put('/courses/:id', asyncHandler(async (req, res) => {
  const updated = await AdminCourse.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}));
router.delete('/courses/:id', asyncHandler(async (req, res) => {
  const deleted = await AdminCourse.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
}));

// Announcements CRUD
router.get('/announcements', asyncHandler(async (req, res) => {
  const items = await Announcement.find().sort({ createdAt: -1 });
  res.json(items);
}));
router.post('/announcements', asyncHandler(async (req, res) => {
  const created = await Announcement.create(req.body);
  res.status(201).json(created);
}));
router.delete('/announcements/:id', asyncHandler(async (req, res) => {
  const deleted = await Announcement.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
}));

// Events CRUD
router.get('/events', asyncHandler(async (req, res) => {
  const items = await Event.find().sort({ createdAt: -1 });
  res.json(items);
}));
router.post('/events', asyncHandler(async (req, res) => {
  const created = await Event.create(req.body);
  res.status(201).json(created);
}));
router.put('/events/:id', asyncHandler(async (req, res) => {
  const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}));
router.delete('/events/:id', asyncHandler(async (req, res) => {
  const deleted = await Event.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
}));

module.exports = router;