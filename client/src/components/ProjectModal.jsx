import React from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle, 
  Sparkles, 
  Code2, 
  Database,
  Cpu
} from 'lucide-react';
import { GithubIcon } from './Icons';

export function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
      onClick={onClose}
    >
      <div 
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#0f172a',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          padding: '2rem',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'rgba(255, 255, 255, 0.08)',
            border: 'none',
            color: '#f8fafc',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          aria-label="Close Modal"
        >
          <X size={20} />
        </button>

        {/* Badge & Category */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <span 
            style={{
              fontSize: '0.78rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#38bdf8',
              background: 'rgba(56, 189, 248, 0.12)',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px'
            }}
          >
            {project.category}
          </span>
          {project.badge && (
            <span 
              style={{
                fontSize: '0.78rem',
                fontWeight: '600',
                color: '#10b981',
                background: 'rgba(16, 185, 129, 0.12)',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px'
              }}
            >
              {project.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#ffffff', marginBottom: '0.35rem' }}>
          {project.title}
        </h3>
        <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
          {project.subtitle}
        </p>

        {/* Description */}
        <div style={{ color: '#cbd5e1', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '1.5rem' }}>
          {project.description}
        </div>

        {/* Key Features & Architecture Highlights from PDF */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Sparkles size={16} className="text-cyan" />
            <span>Key Engineering Highlights</span>
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {(project.highlights || []).map((highlight, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'start', gap: '0.6rem' }}>
                <CheckCircle size={16} style={{ color: '#38bdf8', flexShrink: 0, marginTop: '3px' }} />
                <span style={{ fontSize: '0.92rem', color: '#94a3b8', lineHeight: '1.5' }}>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.75rem' }}>
            Technologies & Frameworks
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {(project.techStack || []).map((tech, idx) => (
              <span key={idx} className="tech-tag" style={{ background: 'rgba(56, 189, 248, 0.1)', borderColor: 'rgba(56, 189, 248, 0.25)', color: '#e0f2fe' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1.25rem' }}>
          <a
            href={project.githubUrl || 'https://github.com/hetvi111'}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            style={{ flex: 1 }}
          >
            <GithubIcon size={16} />
            <span>View on GitHub</span>
          </a>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{ flex: 1 }}
          >
            <span>Close Details</span>
          </button>
        </div>

      </div>
    </div>
  );
}
