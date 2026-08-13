const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  description: { type: String, required: true },
  highlights: [{ type: String }],
  techStack: [{ type: String, required: true }],
  category: { 
    type: String, 
    enum: ['AI & ML', 'Full Stack', 'Web Development', 'All'], 
    default: 'Full Stack' 
  },
  githubUrl: { type: String, default: 'https://github.com/hetvi111' },
  liveUrl: { type: String, default: '' },
  featured: { type: Boolean, default: true },
  badge: { type: String, default: 'Academic Project' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
