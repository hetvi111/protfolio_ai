import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AdminDashboard } from './components/AdminDashboard';
import { portfolioAPI } from './services/api';
import { Sparkles, MessageSquare, Database } from 'lucide-react';

export function App() {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [messagesCount, setMessagesCount] = useState(0);

  const loadData = async () => {
    try {
      const res = await portfolioAPI.getPortfolioData();
      if (res && res.data) {
        setPortfolioData(res);
      }
    } catch (err) {
      console.error('Failed to load portfolio data:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadMessagesCount = async () => {
    try {
      const res = await portfolioAPI.getMessages();
      if (res && res.data) {
        setMessagesCount(res.data.length);
      }
    } catch (err) {
      console.warn('Notice loading messages count:', err.message);
    }
  };

  useEffect(() => {
    loadData();
    loadMessagesCount();
  }, []);

  const data = portfolioData?.data || {};
  const dbStatus = portfolioData?.dbStatus || { connected: false, mode: 'local' };

  return (
    <div className="app-container">
      
      {/* Ambient background glows */}
      <div className="bg-ambient">
        <div className="glow-orb-1"></div>
        <div className="glow-orb-2"></div>
        <div className="glow-orb-3"></div>
      </div>

      {/* Navigation Bar */}
      <Navbar 
        dbStatus={dbStatus} 
        onOpenAi={() => setIsAiOpen(true)} 
        onOpenAdmin={() => setIsAdminOpen(true)}
        unreadCount={messagesCount}
      />

      {/* Main Content Sections */}
      <main>
        <Hero 
          profile={data.profile} 
          onOpenAi={() => setIsAiOpen(true)} 
        />
        
        <About 
          profile={data.profile} 
        />
        
        <Skills 
          skills={data.skills} 
        />
        
        <Projects 
          projects={data.projects} 
        />
        
        <Education 
          education={data.education} 
        />
        
        <Contact 
          dbStatus={dbStatus} 
          onMessageSent={loadMessagesCount} 
        />
      </main>

      {/* Footer */}
      <Footer profile={data.profile} />

      {/* Floating Action Button (Ask Hetvi AI) */}
      <div 
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 90,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        <button
          onClick={() => setIsAiOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.8rem 1.3rem',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
            color: '#ffffff',
            border: 'none',
            fontWeight: '700',
            fontSize: '0.92rem',
            cursor: 'pointer',
            boxShadow: '0 10px 25px rgba(56, 189, 248, 0.4), 0 0 20px rgba(99, 102, 241, 0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; }}
          title="Ask Hetvi AI Assistant"
        >
          <Sparkles size={18} />
          <span>Ask Hetvi AI</span>
        </button>
      </div>

      {/* Interactive AI Assistant Modal */}
      <AiAssistantModal 
        isOpen={isAiOpen} 
        onClose={() => setIsAiOpen(false)} 
      />

      {/* Admin / Database Insights Drawer */}
      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        dbStatus={dbStatus}
        onMessageUpdated={loadMessagesCount}
      />

    </div>
  );
}

export default App;
