const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Frontend', 'Backend', 'Database', 'Tools & Others', 'AI & Architecture'], 
    required: true 
  },
  proficiency: { type: Number, default: 85 }, // 0 to 100 percentage
  level: { type: String, default: 'Proficient' },
  icon: { type: String, default: 'code' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
