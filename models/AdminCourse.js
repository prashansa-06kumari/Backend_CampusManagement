const mongoose = require('mongoose');

const adminCourseSchema = new mongoose.Schema({
  code: { type: String, required: true, trim: true, uppercase: true },
  title: { type: String, required: true, trim: true },
  department: { type: String, default: '' },
  credits: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('AdminCourse', adminCourseSchema);


