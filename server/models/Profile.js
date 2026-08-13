const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, required: true },
  bio: { type: String, required: true },
  email: { type: String, required: true },
  github: { type: String, required: true },
  linkedin: { type: String, required: true },
  resumeUrl: { type: String, default: '/Mca_Hetvi.pdf' },
  avatarUrl: { type: String, default: '' },
  stats: {
    projectsCount: { type: Number, default: 4 },
    cgpa: { type: String, default: '8.98' },
    skillsCount: { type: Number, default: 14 },
    experienceYears: { type: String, default: 'Fresher / MCA' }
  }
}, { timestamps: true });

module.exports = mongoose.model('Profile', ProfileSchema);
