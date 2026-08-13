import React, { useState, useEffect } from 'react';
import { 
  Database, 
  X, 
  MessageSquare, 
  Trash2, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck,
  Server,
  Cpu,
  Mail
} from 'lucide-react';
import { portfolioAPI } from '../services/api';

export function AdminDashboard({ isOpen, onClose, dbStatus, onMessageUpdated }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('messages');

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await portfolioAPI.getMessages();
      setMessages(res.data || []);
    } catch (err) {
      console.error('Error loading messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMessages();
    }
  }, [isOpen]);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to remove this message from the database?')) return;
    try {
      await portfolioAPI.deleteMessage(id);
      setMessages(prev => prev.filter(m => m._id !== id));
      if (onMessageUpdated) onMessageUpdated();
    } catch (err) {
      alert('Failed to delete message: ' + err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 250,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
      onClick={onClose}
    >
      <div 
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '750px',
          height: '650px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          background: '#0b0f19',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          padding: 0,
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div 
          style={{
            padding: '1.25rem 1.75rem',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85))',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div 
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #10b981, #38bdf8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}
            >
              <Database size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#ffffff' }}>
                Full-Stack Database & Admin Console
              </h3>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                Live MongoDB Persistence Inspector
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              onClick={fetchMessages}
              disabled={loading}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                color: '#94a3b8',
                padding: '0.4rem 0.8rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer'
              }}
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>

            <button
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                color: '#94a3b8',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Status Bar */}
        <div 
          style={{
            padding: '0.85rem 1.75rem',
            background: 'rgba(17, 24, 39, 0.7)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.82rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span>
            <span style={{ color: '#94a3b8' }}>Database Engine:</span>
            <strong style={{ color: '#38bdf8' }}>
              {dbStatus?.mode === 'mongodb' ? 'MongoDB (Mongoose)' : 'Local Resilient Store'}
            </strong>
          </div>

          <div style={{ color: '#94a3b8' }}>
            Total Inquiries: <strong style={{ color: '#ffffff' }}>{messages.length}</strong>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: '#94a3b8' }}>
              <RefreshCw size={24} className="animate-spin" style={{ margin: '0 auto 0.75rem auto' }} />
              <div>Querying database...</div>
            </div>
          ) : messages.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#94a3b8' }}>
              <Mail size={36} style={{ margin: '0 auto 0.75rem auto', color: '#64748b' }} />
              <div style={{ fontWeight: '600', color: '#cbd5e1', marginBottom: '0.25rem' }}>No messages stored yet</div>
              <p style={{ fontSize: '0.85rem' }}>
                Fill out the contact form on the homepage to see your submission appear here in real time!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {messages.map((msg) => (
                <div 
                  key={msg._id}
                  style={{
                    background: 'rgba(30, 41, 59, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                        {msg.name}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#38bdf8' }}>
                        {msg.email}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        {new Date(msg.createdAt).toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleDelete(msg._id)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.25)',
                          color: '#f87171',
                          padding: '0.3rem 0.5rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.75rem'
                        }}
                        title="Delete from database"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  {msg.subject && (
                    <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#e2e8f0' }}>
                      Subject: {msg.subject}
                    </div>
                  )}

                  <div style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: '1.5', background: 'rgba(15, 23, 42, 0.6)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.04)' }}>
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer */}
        <div 
          style={{
            padding: '1rem 1.75rem',
            background: 'rgba(15, 23, 42, 0.95)',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.82rem',
            color: '#64748b'
          }}
        >
          <span>Mongoose Database Model: <code>MessageSchema</code></span>
          <button 
            onClick={onClose} 
            className="btn btn-sm btn-secondary"
          >
            Close Panel
          </button>
        </div>

      </div>
    </div>
  );
}
