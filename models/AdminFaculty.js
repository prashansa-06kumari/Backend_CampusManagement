const mongoose = require('mongoose');

const adminFacultySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  department: { type: String, default: '' },
  load: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('AdminFaculty', adminFacultySchema);


