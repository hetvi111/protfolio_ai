import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  ArrowUpRight, 
  Sparkles, 
  Layers,
  Database,
  Bot
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { ProjectModal } from './ProjectModal';

export function Projects({ projects = [] }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const defaultProjects = [
    {
      title: "Personal Finance Tracker",
      subtitle: "AI-Powered Budget & Transaction Intelligence",
      description: "Built a full-stack finance tracking app with income/expense management, budget tracking, and category-wise analytics using React.js, Node.js, Express.js, and MongoDB. Integrated Gemini API to generate personalized spending insights and budget recommendations.",
      highlights: [
        "Income/expense management and category-wise analytics in React & Express.",
        "Integrated Gemini API for spending insights and budget recommendations.",
        "JWT authentication and interactive Recharts dashboards."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT", "Recharts"],
      category: "Full Stack",
      githubUrl: "https://github.com/hetvi111",
      featured: true,
      badge: "Full Stack + AI"
    },
    {
      title: "InterviewVerse AI",
      subtitle: "Smart Interview & Aptitude Preparation Platform",
      description: "Developed an AI-powered interview preparation platform with mock interviews, aptitude tests, and coding challenges. Integrated AI-based answer evaluation, performance analytics, and real-time feedback for candidates.",
      highlights: [
        "Mock interviews, aptitude tests, and coding challenges.",
        "AI-based answer evaluation and real-time candidate feedback.",
        "Engineered with Python, FastAPI, and MongoDB."
      ],
      techStack: ["Python", "FastAPI", "MongoDB", "Gemini API", "HTML", "CSS", "JavaScript"],
      category: "AI & ML",
      githubUrl: "https://github.com/hetvi111",
      featured: true,
      badge: "AI Platform"
    },
    {
      title: "SRIMCA AI Assistant",
      subtitle: "RAG Architecture Assistant with Vector Search",
      description: "Built an AI-powered assistant using RAG (Retrieval-Augmented Generation) architecture. Implemented vector search and LLM-based response generation for academic queries.",
      highlights: [
        "RAG architecture with semantic document chunking and vector search.",
        "LLM-based context generation and accurate answering.",
        "Built with Python, FastAPI, and MongoDB."
      ],
      techStack: ["Python", "FastAPI", "MongoDB", "RAG Architecture", "Vector Search"],
      category: "AI & ML",
      githubUrl: "https://github.com/hetvi111",
      featured: true,
      badge: "RAG / Vector Search"
    },
    {
      title: "Employee Management System",
      subtitle: "Role-Based Enterprise Workforce Management",
      description: "Developed a full-stack Employee Management System with role-based authentication and employee management features. Implemented attendance tracking, leave management, salary management, and admin dashboard.",
      highlights: [
        "Role-based authentication (Admin / Employee).",
        "Attendance tracking, leave approvals, and salary calculations.",
        "Constructed with React.js, Node.js, Express.js, MongoDB, JWT, Tailwind CSS."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
      category: "Full Stack",
      githubUrl: "https://github.com/hetvi111",
      featured: true,
      badge: "Enterprise Web App"
    }
  ];

  const projectList = projects.length > 0 ? projects : defaultProjects;

  const categories = ['All', 'Full Stack', 'AI & ML'];

  const filteredProjects = activeCategory === 'All'
    ? projectList
    : projectList.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <FolderGit2 size={14} />
            <span>Portfolio Work</span>
          </div>
          <h2 className="section-title">
            Academic & <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="section-subtitle">
            Explore my full-stack web applications, AI-powered systems, and database-driven solutions.
          </p>
        </div>

        {/* Category Tabs */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.6rem',
            marginBottom: '3rem'
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.55rem 1.4rem',
                borderRadius: '9999px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: activeCategory === cat ? 'linear-gradient(135deg, #38bdf8, #6366f1)' : 'rgba(255, 255, 255, 0.05)',
                color: activeCategory === cat ? '#ffffff' : '#94a3b8',
                border: activeCategory === cat ? '1px solid transparent' : '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: activeCategory === cat ? '0 4px 15px rgba(56, 189, 248, 0.35)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}
        >
          {filteredProjects.map((project, idx) => (
            <div 
              key={idx} 
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem',
                position: 'relative'
              }}
            >
              <div>
                {/* Top Badge & Category */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span 
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: '#38bdf8',
                      background: 'rgba(56, 189, 248, 0.12)',
                      padding: '0.2rem 0.65rem',
                      borderRadius: '9999px'
                    }}
                  >
                    {project.category}
                  </span>

                  {project.badge && (
                    <span 
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: '#10b981',
                        background: 'rgba(16, 185, 129, 0.12)',
                        padding: '0.2rem 0.65rem',
                        borderRadius: '9999px'
                      }}
                    >
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#ffffff', marginBottom: '0.35rem' }}>
                  {project.title}
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.86rem', fontWeight: '500', marginBottom: '1rem' }}>
                  {project.subtitle || project.category}
                </p>

                {/* Description */}
                <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
                  {(project.techStack || []).slice(0, 5).map((tech, tIdx) => (
                    <span key={tIdx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                  {(project.techStack || []).length > 5 && (
                    <span className="tech-tag" style={{ color: '#38bdf8' }}>
                      +{(project.techStack || []).length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingTop: '1rem',
                  marginTop: 'auto'
                }}
              >
                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#38bdf8',
                    fontWeight: '600',
                    fontSize: '0.88rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    cursor: 'pointer',
                    padding: '0.3rem 0'
                  }}
                >
                  <span>View Architecture</span>
                  <ArrowUpRight size={15} />
                </button>

                <a
                  href={project.githubUrl || 'https://github.com/hetvi111'}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: '#94a3b8',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.88rem',
                    fontWeight: '500',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Deep-Dive Architecture Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
}
