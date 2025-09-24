const mongoose = require('mongoose');

const adminStudentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  course: { type: String, default: '' },
  year: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('AdminStudent', adminStudentSchema);


