import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Sparkles, 
  Code2, 
  Database, 
  Cpu, 
  GraduationCap 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export function Hero({ profile, onOpenAi }) {
  const stats = [
    { label: 'Academic & AI Projects', value: '4+', icon: <Code2 size={18} /> },
    { label: 'BCA Graduation CGPA', value: '8.98', icon: <GraduationCap size={18} /> },
    { label: 'Tech Stack & Frameworks', value: '14+', icon: <Cpu size={18} /> },
    { label: 'MongoDB & Cloud Ready', value: '100%', icon: <Database size={18} /> }
  ];

  return (
    <section id="home" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="section-container">
        
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 0.75fr)',
            gap: '3.5rem',
            alignItems: 'center'
          }}
          className="hero-grid"
        >
          {/* Left Column: Introduction */}
          <div>
            {/* Status Pill */}
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.4rem 1.1rem',
                borderRadius: '9999px',
                background: 'rgba(56, 189, 248, 0.08)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                color: '#38bdf8',
                fontSize: '0.85rem',
                fontWeight: '600',
                marginBottom: '1.5rem'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' }}></span>
              <span>MCA Scholar @ UTU • Open to Full Stack & AI Roles</span>
            </div>

            {/* Main Headline */}
            <h1 
              style={{
                fontSize: '3.25rem',
                fontWeight: '800',
                lineHeight: '1.15',
                letterSpacing: '-0.03em',
                color: '#ffffff',
                marginBottom: '1.25rem'
              }}
              className="hero-title"
            >
              Hi, I'm <span className="gradient-text">Hetvi Malaviya</span>
              <br />
              Full Stack & AI Developer
            </h1>

            {/* Objective Description from PDF */}
            <p 
              style={{
                fontSize: '1.1rem',
                color: '#94a3b8',
                lineHeight: '1.7',
                marginBottom: '2rem',
                maxWidth: '620px'
              }}
            >
              I'm with a strong foundation in full-stack web development and database management. 
              Skilled in <strong style={{ color: '#f8fafc' }}>React.js, Node.js, Express.js, MongoDB, Python, FastAPI</strong>, 
              and building AI-powered solutions with <strong style={{ color: '#38bdf8' }}>Gemini API & RAG Architecture</strong>.
            </p>

            {/* CTA Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <a href="#projects" className="btn btn-primary">
                <span>View My Projects</span>
                <ArrowRight size={17} />
              </a>

              <a 
                href="/Mca_Hetvi.pdf" 
                download="Hetvi_Malaviya_Resume.pdf"
                className="btn btn-secondary"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </a>

              <button 
                onClick={onOpenAi} 
                className="btn btn-outline"
                style={{ gap: '0.5rem' }}
              >
                <Sparkles size={16} />
                <span>Ask AI Assistant</span>
              </button>
            </div>

            {/* Social & Contact Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <span style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Connect:
              </span>
              
              <a
                href={profile?.github || 'https://github.com/hetvi111'}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
              >
                <GithubIcon size={18} />
                <span>GitHub</span>
              </a>

              <a
                href={profile?.linkedin || 'https://www.linkedin.com/in/hetvi-malaviya-5a4'}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#38bdf8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
              >
                <LinkedinIcon size={18} />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile?.email || 'malaviyahetvi027@gmail.com'}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#38bdf8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
              >
                <Mail size={18} />
                <span>Email</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Profile Card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div 
              className="glass-card" 
              style={{ 
                width: '100%', 
                maxWidth: '400px', 
                textAlign: 'center', 
                position: 'relative',
                padding: '2.5rem 2rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                background: 'linear-gradient(180deg, rgba(17, 24, 39, 0.85) 0%, rgba(15, 23, 42, 0.95) 100%)'
              }}
            >
              {/* Profile Avatar Frame */}
              <div 
                style={{
                  position: 'relative',
                  width: '140px',
                  height: '140px',
                  margin: '0 auto 1.5rem auto',
                  borderRadius: '50%',
                  padding: '4px',
                  background: 'linear-gradient(135deg, #38bdf8, #6366f1, #a855f7)',
                  boxShadow: '0 0 30px rgba(56, 189, 248, 0.35)'
                }}
              >
                <div 
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.8rem',
                    fontWeight: '800',
                    color: '#ffffff',
                    overflow: 'hidden'
                  }}
                >
                  <span className="gradient-text">HM</span>
                </div>

                <div 
                  style={{
                    position: 'absolute',
                    bottom: '4px',
                    right: '4px',
                    background: '#10b981',
                    border: '3px solid #0f172a',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    boxShadow: '0 0 10px #10b981'
                  }}
                  title="Active for opportunities"
                ></div>
              </div>

              {/* Card Meta */}
              <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#ffffff', marginBottom: '0.25rem' }}>
                Hetvi Malaviya
              </h3>
              <p style={{ color: '#38bdf8', fontSize: '0.92rem', fontWeight: '600', marginBottom: '1rem' }}>
                MCA Student @ SRIMCA (UTU)
              </p>

              <div 
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '12px',
                  padding: '0.85rem',
                  fontSize: '0.85rem',
                  color: '#94a3b8',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6',
                  border: '1px solid rgba(255, 255, 255, 0.05)'
                }}
              >
                BCA Distinction: <strong style={{ color: '#10b981' }}>8.98 CGPA</strong><br />
                MCA Scholar @ UTU (SRIMCA)<br />
                Full Stack + RAG & GenAI
              </div>

              {/* Pill Tech Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', justifyContent: 'center' }}>
                {['React.js', 'MongoDB', 'Node.js', 'Python', 'FastAPI', 'Gemini API'].map(tag => (
                  <span key={tag} className="tech-tag" style={{ fontSize: '0.75rem' }}>
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* Stats Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
            marginTop: '4rem'
          }}
        >
          {stats.map((item, idx) => (
            <div 
              key={idx} 
              className="glass-card" 
              style={{ 
                padding: '1.5rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem',
                background: 'rgba(17, 24, 39, 0.6)'
              }}
            >
              <div 
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38bdf8'
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#ffffff', lineHeight: '1.1' }}>
                  {item.value}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: '500' }}>
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-title {
            font-size: 2.4rem !important;
          }
        }
      `}</style>
    </section>
  );
}
