const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
  degree: { type: String, required: true },
  field: { type: String, default: 'Computer Applications' },
  institution: { type: String, required: true },
  university: { type: String, default: '' },
  period: { type: String, required: true },
  score: { type: String, default: '' },
  description: { type: String, default: '' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Education', EducationSchema);
