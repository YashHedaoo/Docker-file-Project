import React from 'react';
import { Sun, Moon, Sparkles, Activity } from 'lucide-react';

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="glass-panel" style={{ padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: 'var(--primary-gradient)',
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(124, 58, 237, 0.25)'
        }}>
          <Sparkles style={{ color: 'white', width: '20px', height: '20px' }} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-display)', fontWeight: 800, background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0, lineHeight: 1.2 }}>
            Aura React
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 500, letterSpacing: '0.02em', margin: 0 }}>
            PREMIUM STARTER KIT v1.0
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Dynamic Connected Status badge */}
        <div className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Activity style={{ width: '12px', height: '12px', animation: 'spin 4s linear infinite' }} />
          <span>System Active</span>
        </div>

        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className="btn-secondary" 
          aria-label="Toggle Theme"
          style={{ 
            width: '42px', 
            height: '42px', 
            padding: 0, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            borderRadius: '12px'
          }}
        >
          {theme === 'dark' ? (
            <Sun style={{ width: '18px', height: '18px', color: '#fbbf24', animation: 'pulse-glow 2s infinite' }} />
          ) : (
            <Moon style={{ width: '18px', height: '18px', color: '#4f46e5' }} />
          )}
        </button>
      </div>
    </header>
  );
}
