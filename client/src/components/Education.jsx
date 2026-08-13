import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  BookOpen, 
  CheckCircle2 
} from 'lucide-react';

export function Education({ education = [] }) {
  const defaultEducation = [
    {
      degree: "Master of Computer Applications (MCA)",
      field: "Computer Application",
      institution: "Shrimad Rajchandra Institute of Management and Computer Application (SRIMCA)",
      university: "Uka Tarsadia University (UTU)",
      period: "Pursuing (2025 - Present)",
      score: "Active MCA Scholar",
      description: "Advanced coursework in Full Stack Development, Cloud Computing, Database Engineering, Distributed Systems, and Artificial Intelligence."
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      field: "Computer Application",
      institution: "Smt. Z. S. Patel College of Computer Application",
      university: "Veer Narmad South Gujarat University (VNSGU)",
      period: "2023 - 2025",
      score: "CGPA: 8.98 / 10.0",
      description: "Graduated with top distinction (8.98 CGPA). Specialized in Object-Oriented Programming, Database Management Systems (DBMS), Web Technologies, and PHP/MySQL."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      field: "General / Science",
      institution: "RamKrishna Vidhya Bhavan",
      university: "Gujarat Secondary and Higher Secondary Education Board (GSEB)",
      period: "2021 - 2022",
      score: "Completed with Merit",
      description: "Higher secondary education with strong fundamentals in Mathematics and Computer Studies."
    },
    {
      degree: "Secondary School Certificate (SSC)",
      field: "General",
      institution: "RamKrishna Vidhya Bhavan",
      university: "Gujarat Secondary and Higher Secondary Education Board (GSEB)",
      period: "2020 - 2021",
      score: "Completed with Distinction",
      description: "Foundational secondary education with distinction."
    }
  ];

  const eduList = education.length > 0 ? education : defaultEducation;

  return (
    <section id="education" className="section-padding">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={14} />
            <span>Academic Journey</span>
          </div>
          <h2 className="section-title">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="section-subtitle">
            My formal academic trajectory in Computer Applications and Software Engineering.
          </p>
        </div>

        {/* Timeline Container */}
        <div 
          style={{
            maxWidth: '850px',
            margin: '0 auto',
            position: 'relative',
            paddingLeft: '2rem'
          }}
          className="timeline-wrapper"
        >
          {/* Vertical timeline line */}
          <div 
            style={{
              position: 'absolute',
              top: '10px',
              bottom: '10px',
              left: '7px',
              width: '2px',
              background: 'linear-gradient(180deg, #38bdf8, #6366f1, rgba(99, 102, 241, 0.2))'
            }}
          ></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {eduList.map((item, idx) => (
              <div 
                key={idx} 
                style={{ position: 'relative' }}
              >
                {/* Node Bullet */}
                <div 
                  style={{
                    position: 'absolute',
                    top: '24px',
                    left: '-2rem',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: idx === 0 ? '#38bdf8' : (idx === 1 ? '#10b981' : '#6366f1'),
                    border: '3px solid #0b0f19',
                    boxShadow: idx === 0 ? '0 0 12px #38bdf8' : 'none'
                  }}
                ></div>

                {/* Card */}
                <div className="glass-card" style={{ padding: '1.75rem' }}>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#ffffff' }}>
                        {item.degree}
                      </h3>
                      <div style={{ fontSize: '0.92rem', color: '#38bdf8', fontWeight: '600', marginTop: '0.2rem' }}>
                        {item.institution} {item.university ? `(${item.university})` : ''}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span 
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.8rem',
                          fontWeight: '600',
                          color: '#94a3b8',
                          background: 'rgba(255, 255, 255, 0.05)',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '9999px',
                          border: '1px solid rgba(255, 255, 255, 0.08)'
                        }}
                      >
                        <Calendar size={13} />
                        <span>{item.period}</span>
                      </span>

                      {item.score && (
                        <span 
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.8rem',
                            fontWeight: '700',
                            color: '#10b981',
                            background: 'rgba(16, 185, 129, 0.12)',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px'
                          }}
                        >
                          <Award size={13} />
                          <span>{item.score}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: '1.6' }}>
                    {item.description}
                  </p>

                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-wrapper {
            padding-left: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
