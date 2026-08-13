import React from 'react';
import { 
  User, 
  Mail, 
  CheckCircle2, 
  Sparkles,
  GraduationCap
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export function About({ profile }) {
  const highlights = [
    'Solid foundation in Full Stack Web Development (React.js, Node.js, Express.js).',
    'Robust database engineering with MongoDB, Mongoose, and MySQL.',
    'Experience building AI-powered apps with RAG architecture & Gemini API.',
    'BCA distinction graduate from VNSGU.',
    'Currently pursuing MCA at UTU (SRIMCA).',
    'Passionate about writing clean, maintainable code and scalable APIs.'
  ];

  return (
    <section id="about" className="section-padding" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <User size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">
            Passionate About <span className="gradient-text">Full Stack & AI</span>
          </h2>
          <p className="section-subtitle">
            Get to know my academic background, technical passions, and drive for engineering modern web solutions.
          </p>
        </div>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
            gap: '2.5rem',
            alignItems: 'start'
          }}
          className="about-grid"
        >
          {/* Bio & Key Highlights */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#ffffff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} className="text-cyan" />
              <span>Career Objective & Vision</span>
            </h3>

            <p style={{ color: '#94a3b8', lineHeight: '1.8', fontSize: '1.02rem', marginBottom: '1.5rem' }}>
              {profile?.bio || 
                "I'm with a strong foundation in web development and database management. Skilled in HTML, CSS, JavaScript, PHP, MySQL, and MongoDB, with a growing focus on React.js development. Experienced in developing academic and personal projects, including web applications and AI-powered solutions. Passionate about creating responsive, user-friendly applications and continuously learning modern technologies."}
            </p>

            <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#f8fafc', marginBottom: '1rem' }}>
              What I Bring to the Table:
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
              {highlights.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'start', gap: '0.6rem' }}>
                  <CheckCircle2 size={18} style={{ color: '#10b981', flexShrink: 0, marginTop: '3px' }} />
                  <span style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: '1.5' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Connect & Profiles Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#ffffff', marginBottom: '1.25rem' }}>
                Connect Directly
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600' }}>Email</div>
                    <a href="mailto:malaviyahetvi027@gmail.com" style={{ color: '#f8fafc', textDecoration: 'none', fontSize: '0.92rem', fontWeight: '500' }}>
                      malaviyahetvi027@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600' }}>Academic Focus</div>
                    <div style={{ color: '#f8fafc', fontSize: '0.92rem', fontWeight: '500' }}>
                      MCA @ UTU • BCA Distinction (8.98 CGPA)
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Links Banner */}
            <div className="glass-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: '600' }}>
                Online Profiles:
              </span>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a
                  href="https://github.com/hetvi111"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-secondary"
                  style={{ gap: '0.4rem' }}
                >
                  <GithubIcon size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/hetvi-malaviya-5a4"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-secondary"
                  style={{ gap: '0.4rem' }}
                >
                  <LinkedinIcon size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
