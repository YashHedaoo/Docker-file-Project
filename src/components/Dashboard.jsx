import React, { useState } from 'react';
import { Cpu, ShieldCheck, Zap, Layers, RefreshCw, BarChart2 } from 'lucide-react';

export default function Dashboard() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);

  // SVG Chart data
  const data = [10, 25, 45, 30, 55, 75, 90, 85, 110];
  const chartWidth = 500;
  const chartHeight = 150;
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * chartWidth;
    const y = chartHeight - (val / 120) * chartHeight;
    return { x, y, value: val, index: idx };
  });

  const svgPath = points.reduce((acc, point, idx) => {
    return idx === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`;
  }, '');

  const areaPath = `${svgPath} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Dynamic Welcome card */}
      <div className="glass-panel" style={{
        padding: '2.5rem',
        background: 'radial-gradient(circle at 90% 20%, rgba(124, 58, 237, 0.15), transparent 50%), var(--glass-bg)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '600px', zIndex: 2, position: 'relative' }}>
          <span className="badge" style={{ marginBottom: '1rem' }}>🎉 GETTING STARTED</span>
          <h2 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem', lineHeight: 1.2 }}>
            Welcome to your React workspace.
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            Aura React is a high-fidelity development sandbox built for visual excellence and peak performance. Review live stats, try interactive showcases, and build your custom UI components with speed.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button 
              className="btn-primary" 
              onClick={() => {
                setRefreshCount(prev => prev + 1);
                // Simple feedback toast simulation
                alert("Sandbox system diagnostics refreshed!");
              }}
            >
              <RefreshCw style={{ width: '16px', height: '16px', animation: refreshCount > 0 ? 'spin 1s ease' : 'none' }} />
              Refresh Diagnostics
            </button>
          </div>
        </div>
        <div style={{
          position: 'absolute',
          right: '5%',
          bottom: '-10%',
          opacity: 0.1,
          pointerEvents: 'none',
          fontSize: '12rem',
          fontWeight: 800,
          fontFamily: 'var(--font-display)',
          userSelect: 'none',
          background: 'var(--primary-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          AURA
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid-cols-3">
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Performance</span>
            <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '0.5rem', borderRadius: '10px', color: '#06b6d4' }}>
              <Cpu style={{ width: '20px', height: '20px' }} />
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, margin: '0.2rem 0' }}>99.8%</h3>
            <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}>+0.4% from last audit</span>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>System Health</span>
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '0.5rem', borderRadius: '10px', color: '#10b981' }}>
              <ShieldCheck style={{ width: '20px', height: '20px' }} />
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, margin: '0.2rem 0' }}>Excellent</h3>
            <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}>All nodes fully operational</span>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Engine Latency</span>
            <div style={{ background: 'rgba(124, 58, 237, 0.15)', padding: '0.5rem', borderRadius: '10px', color: '#c084fc' }}>
              <Zap style={{ width: '20px', height: '20px' }} />
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, margin: '0.2rem 0' }}>2 ms</h3>
            <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}>Optimized compiled hot loads</span>
          </div>
        </div>
      </div>

      {/* Analytics SVG & Framework Cards */}
      <div className="grid-cols-2">
        {/* Interactive SVG Chart */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BarChart2 style={{ width: '18px', height: '18px', color: 'var(--text-secondary)' }} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Live Traffic Diagnostics</h3>
            </div>
            <span className="badge badge-success">Live telemetry</span>
          </div>

          <div style={{ width: '100%', overflow: 'hidden', padding: '1rem 0' }}>
            <svg 
              viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
              width="100%" 
              height="100%" 
              style={{ overflow: 'visible' }}
            >
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#d946ef" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="50%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              <line x1="0" y1={chartHeight * 0.25} x2={chartWidth} y2={chartHeight * 0.25} stroke="var(--glass-border)" strokeDasharray="4 4" />
              <line x1="0" y1={chartHeight * 0.5} x2={chartWidth} y2={chartHeight * 0.5} stroke="var(--glass-border)" strokeDasharray="4 4" />
              <line x1="0" y1={chartHeight * 0.75} x2={chartWidth} y2={chartHeight * 0.75} stroke="var(--glass-border)" strokeDasharray="4 4" />

              {/* Shaded Area under path */}
              <path d={areaPath} fill="url(#chartGradient)" />

              {/* Curved Line */}
              <path d={svgPath} fill="none" stroke="url(#lineGradient)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

              {/* Interactive nodes */}
              {points.map((point) => (
                <g 
                  key={point.index}
                  onMouseEnter={() => setHoveredIndex(point)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle 
                    cx={point.x} 
                    cy={point.y} 
                    r={hoveredIndex?.index === point.index ? '8' : '4.5'} 
                    fill={hoveredIndex?.index === point.index ? '#7c3aed' : '#ffffff'} 
                    stroke="var(--bg-app)" 
                    strokeWidth="2" 
                    style={{ transition: 'r 0.15s ease, fill 0.15s ease' }}
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Value Display */}
          <div style={{ height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {hoveredIndex ? (
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#c084fc' }}>
                Interval {hoveredIndex.index + 1}: <strong style={{ color: 'var(--text-primary)', fontSize: '1rem' }}>{hoveredIndex.value} requests/s</strong>
              </span>
            ) : (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
                Hover over data nodes to view detailed statistics
              </span>
            )}
          </div>
        </div>

        {/* Tech Stack Specs */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers style={{ width: '18px', height: '18px', color: 'var(--text-secondary)' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Architecture Specifications</h3>
          </div>
          
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Environment Engine</span>
              <strong style={{ fontSize: '0.9rem' }}>Vite & ESBuild</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>User Interface Library</span>
              <strong style={{ fontSize: '0.9rem' }}>React 18.3.1 (Modern Hooks)</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Styling Mechanism</span>
              <strong style={{ fontSize: '0.9rem' }}>Vanilla CSS Custom Variables</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.2rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Code Quality Standard</span>
              <strong style={{ fontSize: '0.9rem' }}>ESLint Strict Configuration</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
