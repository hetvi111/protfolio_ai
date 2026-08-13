import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Bot, 
  Menu, 
  X, 
  Download, 
  MessageSquare, 
  Terminal, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export function Navbar({ dbStatus, onOpenAi, onOpenAdmin, unreadCount = 0 }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: isScrolled ? 'rgba(11, 15, 25, 0.88)' : 'rgba(11, 15, 25, 0.5)',
        backdropFilter: 'blur(16px)',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        boxShadow: isScrolled ? '0 10px 30px rgba(0, 0, 0, 0.4)' : 'none'
      }}
    >
      <div className="section-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        
        {/* Brand Logo */}
        <a 
          href="#home" 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            textDecoration: 'none', 
            color: 'inherit' 
          }}
        >
          <div 
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: '800',
              fontSize: '1.1rem',
              boxShadow: '0 0 15px rgba(56, 189, 248, 0.4)'
            }}
          >
            HM
          </div>
          <div>
            <div style={{ fontWeight: '800', fontSize: '1.1rem', letterSpacing: '-0.01em', color: '#f8fafc' }}>
              Hetvi Malaviya
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
              Full Stack & AI Developer
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                fontSize: '0.92rem',
                fontWeight: '600',
                transition: 'color 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#38bdf8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
            >
              {link.name}
            </a>
          ))}

          {/* Database Live Status Indicator */}
          <button
            onClick={onOpenAdmin}
            title={dbStatus?.mode === 'mongodb' ? 'Connected to MongoDB Database' : 'Operating with Local Data Store'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.8rem',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: '600',
              background: dbStatus?.mode === 'mongodb' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(56, 189, 248, 0.12)',
              border: `1px solid ${dbStatus?.mode === 'mongodb' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(56, 189, 248, 0.3)'}`,
              color: dbStatus?.mode === 'mongodb' ? '#34d399' : '#38bdf8',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Database size={13} />
            <span>{dbStatus?.mode === 'mongodb' ? 'MongoDB: Live' : 'Local DB: Live'}</span>
          </button>

          {/* Inbox / Messages Drawer trigger */}
          <button
            onClick={onOpenAdmin}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#f8fafc',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            title="View Database Messages & Admin Panel"
          >
            <MessageSquare size={17} />
            {unreadCount > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 'bold',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Ask Hetvi AI Assistant Button */}
          <button
            onClick={onOpenAi}
            className="btn btn-sm btn-primary"
            style={{ padding: '0.45rem 1.1rem', gap: '0.45rem', fontSize: '0.86rem' }}
          >
            <Sparkles size={14} />
            <span>Ask Hetvi AI</span>
          </button>

          {/* Resume PDF Download */}
          <a
            href="/Mca_Hetvi.pdf"
            download="Hetvi_Malaviya_MCA_Resume.pdf"
            className="btn btn-sm btn-secondary"
            style={{ padding: '0.45rem 1.1rem', gap: '0.45rem', fontSize: '0.86rem' }}
          >
            <Download size={14} />
            <span>Resume</span>
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <div style={{ display: 'none' }} className="mobile-nav-toggle">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#f8fafc',
              cursor: 'pointer',
              padding: '0.5rem'
            }}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            background: '#0b0f19',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: '#f8fafc',
                textDecoration: 'none',
                fontSize: '1.05rem',
                fontWeight: '600',
                padding: '0.5rem 0'
              }}
            >
              {link.name}
            </a>
          ))}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAi(); }}
              className="btn btn-sm btn-primary"
              style={{ flex: 1 }}
            >
              <Sparkles size={14} />
              <span>Ask AI Bot</span>
            </button>
            <a
              href="/Mca_Hetvi.pdf"
              download
              className="btn btn-sm btn-secondary"
              style={{ flex: 1 }}
            >
              <Download size={14} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      )}

      {/* Responsive CSS Helper for Navbar */}
      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}
