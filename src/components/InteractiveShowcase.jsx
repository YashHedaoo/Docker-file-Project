import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Sliders, Copy, PlusCircle, Check, Play, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function InteractiveShowcase() {
  // Counter State
  const [count, setCount] = useState(0);

  // Task Manager State
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Initialize premium React base code', completed: true },
    { id: 2, text: 'Design glassmorphic CSS variables', completed: true },
    { id: 3, text: 'Integrate SVG telemetric dashboard charts', completed: false },
    { id: 4, text: 'Add canvas-confetti milestone effects', completed: false }
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  // Glassmorphism Slider States
  const [blur, setBlur] = useState(12);
  const [opacity, setOpacity] = useState(65);
  const [borderRadius, setBorderRadius] = useState(16);
  const [copied, setCopied] = useState(false);

  // Counter milestone check
  const handleIncrement = () => {
    const nextCount = count + 1;
    setCount(nextCount);
    if (nextCount > 0 && nextCount % 10 === 0) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#7c3aed', '#d946ef', '#06b6d4']
      });
    }
  };

  const handleDecrement = () => {
    setCount(prev => prev - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  // Task Handlers
  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      completed: false
    };
    setTasks([newTask, ...tasks]);
    setNewTaskText('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // CSS Copy Handler
  const generatedCSS = `background: rgba(124, 58, 237, ${opacity / 100});\nbackdrop-filter: blur(${blur}px);\nborder-radius: ${borderRadius}px;\nborder: 1px solid rgba(255, 255, 255, 0.12);\nbox-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);`;

  const copyCSS = () => {
    navigator.clipboard.writeText(generatedCSS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      
      {/* 2-Column Section */}
      <div className="grid-cols-2">
        
        {/* Interactive Counter Card */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>1. Counter Playground</h3>
              <span className="badge">Confetti Alert</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem', lineHeight: 1.5 }}>
              React state update demo. Reach multiples of <strong>10</strong> to trigger a canvas-confetti celebration explosion!
            </p>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2.5rem',
            background: 'var(--input-bg)',
            borderRadius: '16px',
            border: '1px dashed var(--glass-border)',
            position: 'relative'
          }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Current Count</span>
            <div style={{ 
              fontSize: '4.5rem', 
              fontFamily: 'var(--font-display)', 
              fontWeight: 800, 
              color: 'var(--text-primary)',
              lineHeight: 1,
              background: count % 10 === 0 && count !== 0 ? 'var(--primary-gradient)' : 'none',
              WebkitBackgroundClip: count % 10 === 0 && count !== 0 ? 'text' : 'none',
              WebkitTextFillColor: count % 10 === 0 && count !== 0 ? 'transparent' : 'inherit',
              transition: 'all 0.3s ease'
            }}>
              {count}
            </div>
            {count % 10 === 0 && count !== 0 && (
              <span style={{ fontSize: '0.8rem', color: '#d946ef', fontWeight: 600, marginTop: '0.5rem', animation: 'pulse-glow 1.5s infinite' }}>Milestone unlocked! ✨</span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={handleDecrement}>- Decrement</button>
            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={handleReset}>Reset</button>
            <button className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }} onClick={handleIncrement}>+ Increment</button>
          </div>
        </div>

        {/* Task Manager Card */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>2. Task Sandbox</h3>
            <span className="badge badge-success">{tasks.filter(t => t.completed).length}/{tasks.length} Completed</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>
            Dynamic rendering and list mutation. Try creating, toggling completion, or deleting tasks dynamically below.
          </p>

          <form onSubmit={addTask} style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              placeholder="Configure new task..." 
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              className="glass-input" 
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '0.75rem 1rem' }}>
              <Plus style={{ width: '18px', height: '18px' }} />
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '190px', overflowY: 'auto', paddingRight: '0.2rem' }}>
            {tasks.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
                All clear! Add a new task above.
              </div>
            ) : (
              tasks.map((task) => (
                <div 
                  key={task.id} 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    background: task.completed ? 'rgba(16, 185, 129, 0.04)' : 'rgba(255, 255, 255, 0.02)',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: task.completed ? 'rgba(16, 185, 129, 0.15)' : 'var(--glass-border)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, cursor: 'pointer' }} onClick={() => toggleTask(task.id)}>
                    <CheckCircle2 style={{ 
                      width: '18px', 
                      height: '18px', 
                      color: task.completed ? '#10b981' : 'var(--text-tertiary)',
                      fill: task.completed ? 'rgba(16, 185, 129, 0.1)' : 'none',
                      transition: 'color 0.2s'
                    }} />
                    <span style={{ 
                      fontSize: '0.85rem', 
                      color: task.completed ? 'var(--text-tertiary)' : 'var(--text-primary)',
                      textDecoration: task.completed ? 'line-through' : 'none',
                      transition: 'all 0.2s'
                    }}>
                      {task.text}
                    </span>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', opacity: 0.7, cursor: 'pointer', padding: '0.2rem' }}
                    onMouseEnter={(e) => e.target.style.opacity = 1}
                    onMouseLeave={(e) => e.target.style.opacity = 0.7}
                  >
                    <Trash2 style={{ width: '15px', height: '15px' }} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Glassmorphism Generator Playground - Responsive Horizontal/Vertical Panel */}
      <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>3. Glassmorphism CSS Builder</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.4rem', lineHeight: 1.5 }}>
            Adjust CSS backdrop properties in real-time. Aura applies these properties dynamically to create clean, responsive frosted overlays.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Sliders Control */}
          <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>Backdrop Blur: {blur}px</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="40" 
                value={blur} 
                onChange={(e) => setBlur(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: '#7c3aed', height: '6px', borderRadius: '3px', outline: 'none' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>Overlay Opacity: {opacity}%</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="95" 
                value={opacity} 
                onChange={(e) => setOpacity(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: '#7c3aed', height: '6px', borderRadius: '3px', outline: 'none' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>Corner Radius: {borderRadius}px</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="40" 
                value={borderRadius} 
                onChange={(e) => setBorderRadius(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: '#7c3aed', height: '6px', borderRadius: '3px', outline: 'none' }}
              />
            </div>
          </div>

          {/* Live Preview Display */}
          <div style={{ 
            flex: '1 1 300px', 
            height: '200px', 
            borderRadius: '16px',
            background: 'radial-gradient(circle at center, rgba(6, 182, 212, 0.4) 0%, rgba(124, 58, 237, 0.3) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            padding: '1.5rem'
          }}>
            {/* Ambient visual background element inside preview */}
            <div style={{
              width: '120px',
              height: '120px',
              background: '#f43f5e',
              borderRadius: '50%',
              position: 'absolute',
              top: '10%',
              left: '10%',
              zIndex: 1,
              filter: 'blur(10px)'
            }} />
            
            {/* Frosted glass preview container applying properties */}
            <div style={{
              zIndex: 2,
              width: '80%',
              height: '70%',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              color: 'white',
              textAlign: 'center',
              padding: '1rem',
              // Dynamic bindings
              background: `rgba(255, 255, 255, ${opacity / 150})`,
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              borderRadius: `${borderRadius}px`,
              transition: 'background 0.1s ease, backdrop-filter 0.1s ease, border-radius 0.15s ease'
            }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Preview Card</span>
              <h4 style={{ margin: '0.2rem 0', fontFamily: 'var(--font-display)', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Glass Container</h4>
              <span style={{ fontSize: '0.75rem', opacity: 0.9 }}>Adapts to sliders</span>
            </div>
          </div>

          {/* Generated Code Block */}
          <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Generated Style declarations</span>
            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '1rem',
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              color: '#34d399',
              whiteSpace: 'pre-wrap',
              position: 'relative'
            }}>
              {generatedCSS}
              <button 
                onClick={copyCSS}
                className="btn-secondary" 
                style={{ 
                  position: 'absolute', 
                  top: '8px', 
                  right: '8px', 
                  padding: '0.35rem 0.6rem', 
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  borderRadius: '6px'
                }}
              >
                {copied ? <Check style={{ width: '12px', height: '12px', color: '#10b981' }} /> : <Copy style={{ width: '12px', height: '12px' }} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
