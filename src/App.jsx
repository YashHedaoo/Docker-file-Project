import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import InteractiveShowcase from './components/InteractiveShowcase';
import { LayoutDashboard, PlayCircle, FolderGit2, Code2, ExternalLink } from 'lucide-react';

export default function App() {
  // Theme state synced with localStorage
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('aura-theme') || 'dark';
  });

  // Active view tab state ('dashboard' or 'showcase')
  const [activeTab, setActiveTab] = useState('dashboard');

  // Side drawer mobile responsive state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync theme selection to document element attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aura-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="layout-container">
      {/* Animated Mesh Backdrop elements */}
      <div className="ambient-bg">
        <div className="ambient-blob-1" />
        <div className="ambient-blob-2" />
        <div className="ambient-grid" />
      </div>

      {/* Sidebar Navigation Drawer */}
      <aside className="sidebar">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', justifyContent: 'space-between' }}>
          <div>
            {/* Header section of side drawer */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem' }}>
              <FolderGit2 style={{ width: '22px', height: '22px', color: '#c084fc' }} />
              <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                Aura Sandbox
              </h2>
            </div>

            {/* Nav list elements */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={activeTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}
                style={{ 
                  width: '100%', 
                  justifyContent: 'flex-start',
                  padding: '0.8rem 1.2rem',
                  fontSize: '0.85rem'
                }}
              >
                <LayoutDashboard style={{ width: '16px', height: '16px' }} />
                Overview
              </button>

              <button 
                onClick={() => setActiveTab('showcase')}
                className={activeTab === 'showcase' ? 'btn-primary' : 'btn-secondary'}
                style={{ 
                  width: '100%', 
                  justifyContent: 'flex-start',
                  padding: '0.8rem 1.2rem',
                  fontSize: '0.85rem'
                }}
              >
                <PlayCircle style={{ width: '16px', height: '16px' }} />
                Interactive Sandbox
              </button>
            </nav>
          </div>

          {/* Sidebar Footer Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontWeight: 500, letterSpacing: '0.02em' }}>
              ACTIVE WORKSPACE
            </span>
            <div style={{
              background: 'rgba(0,0,0,0.2)',
              border: '1px solid var(--glass-border)',
              borderRadius: '8px',
              padding: '0.5rem 0.75rem',
              fontSize: '0.75rem',
              fontFamily: 'monospace',
              color: 'var(--text-secondary)',
              wordBreak: 'break-all'
            }}>
              /react-base-app
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', textDecoration: 'none' }}
                onMouseEnter={(e) => e.target.style.color = '#c084fc'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
              >
                <Code2 style={{ width: '14px', height: '14px' }} />
                GitHub
              </a>
              <a 
                href="https://react.dev" 
                target="_blank" 
                rel="noreferrer" 
                style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', textDecoration: 'none' }}
                onMouseEnter={(e) => e.target.style.color = '#c084fc'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
              >
                Docs
                <ExternalLink style={{ width: '10px', height: '10px' }} />
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        {/* Render Active View View Component */}
        <div style={{ animation: 'fade-in 0.4s ease' }}>
          {activeTab === 'dashboard' ? (
            <Dashboard />
          ) : (
            <InteractiveShowcase />
          )}
        </div>
      </main>
    </div>
  );
}
