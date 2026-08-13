import React, { useState } from 'react';
import { 
  Cpu, 
  Layout, 
  Server, 
  Database, 
  Wrench, 
  Sparkles,
  CheckCircle,
  Layers
} from 'lucide-react';

export function Skills({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools & Others', 'AI & Architecture'];

  // Default fallback if skills list is still loading
  const defaultSkills = [
    { name: 'React.js', category: 'Frontend', proficiency: 90, level: 'Advanced' },
    { name: 'JavaScript (ES6+)', category: 'Frontend', proficiency: 92, level: 'Advanced' },
    { name: 'HTML5 & CSS3', category: 'Frontend', proficiency: 95, level: 'Expert' },
    { name: 'Tailwind CSS', category: 'Frontend', proficiency: 90, level: 'Advanced' },
    { name: 'TypeScript (Basic)', category: 'Frontend', proficiency: 75, level: 'Intermediate' },
    { name: 'Node.js', category: 'Backend', proficiency: 88, level: 'Advanced' },
    { name: 'Express.js', category: 'Backend', proficiency: 88, level: 'Advanced' },
    { name: 'PHP', category: 'Backend', proficiency: 82, level: 'Intermediate' },
    { name: 'Python & FastAPI', category: 'Backend', proficiency: 85, level: 'Intermediate' },
    { name: 'REST APIs', category: 'Backend', proficiency: 90, level: 'Advanced' },
    { name: 'MongoDB (Mongoose)', category: 'Database', proficiency: 92, level: 'Advanced' },
    { name: 'MySQL', category: 'Database', proficiency: 86, level: 'Intermediate' },
    { name: 'Git / Version Control', category: 'Tools & Others', proficiency: 90, level: 'Advanced' },
    { name: 'Postman', category: 'Tools & Others', proficiency: 88, level: 'Advanced' },
    { name: 'Gemini API & LLMs', category: 'AI & Architecture', proficiency: 85, level: 'Intermediate' },
    { name: 'RAG Architecture', category: 'AI & Architecture', proficiency: 84, level: 'Intermediate' },
    { name: 'JWT Authentication', category: 'Tools & Others', proficiency: 88, level: 'Advanced' }
  ];

  const skillList = skills.length > 0 ? skills : defaultSkills;

  const filteredSkills = activeCategory === 'All'
    ? skillList
    : skillList.filter(s => s.category === activeCategory);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Frontend': return <Layout size={16} />;
      case 'Backend': return <Server size={16} />;
      case 'Database': return <Database size={16} />;
      case 'AI & Architecture': return <Sparkles size={16} />;
      case 'Tools & Others': return <Wrench size={16} />;
      default: return <Layers size={16} />;
    }
  };

  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={14} />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive overview of my programming languages, frameworks, databases, and AI tooling.
          </p>
        </div>

        {/* Category Filters */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.6rem',
            flexWrap: 'wrap',
            marginBottom: '2.5rem'
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.2rem',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: activeCategory === cat ? 'linear-gradient(135deg, #38bdf8, #6366f1)' : 'rgba(255, 255, 255, 0.05)',
                color: activeCategory === cat ? '#ffffff' : '#94a3b8',
                border: activeCategory === cat ? '1px solid transparent' : '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: activeCategory === cat ? '0 4px 15px rgba(56, 189, 248, 0.35)' : 'none'
              }}
            >
              {getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {filteredSkills.map((skill, idx) => (
            <div 
              key={idx} 
              className="glass-card"
              style={{
                padding: '1.4rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div 
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'rgba(56, 189, 248, 0.1)',
                      color: '#38bdf8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {getCategoryIcon(skill.category)}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#f8fafc' }}>
                      {skill.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      {skill.category}
                    </span>
                  </div>
                </div>

                <span 
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: '600',
                    color: '#38bdf8',
                    background: 'rgba(56, 189, 248, 0.1)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '9999px'
                  }}
                >
                  {skill.level || 'Proficient'}
                </span>
              </div>

              {/* Progress Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '0.35rem' }}>
                  <span>Proficiency</span>
                  <span style={{ fontWeight: '600', color: '#cbd5e1' }}>{skill.proficiency || 85}%</span>
                </div>
                <div 
                  style={{
                    width: '100%',
                    height: '6px',
                    borderRadius: '4px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    overflow: 'hidden'
                  }}
                >
                  <div 
                    style={{
                      width: `${skill.proficiency || 85}%`,
                      height: '100%',
                      borderRadius: '4px',
                      background: 'linear-gradient(90deg, #38bdf8, #6366f1)'
                    }}
                  ></div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
