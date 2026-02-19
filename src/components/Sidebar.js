// components/Sidebar.js - Navigation & Progress
import React from 'react';

const Sidebar = ({ currentModule, setCurrentModule, progress, onStartCertificate }) => {
  const modules = [
    { 
      id: 'module1', 
      title: 'Fundamentals & Scope', 
      icon: '📋',
      description: 'DPDP Act basics'
    },
    { 
      id: 'module2', 
      title: 'Data Principal Rights', 
      icon: '👤',
      description: 'Rights & grievances'
    },
    { 
      id: 'module3', 
      title: 'Obligations & Consent', 
      icon: '✍️',
      description: 'Consent management'
    },
    { 
      id: 'module4', 
      title: 'Security & Breaches', 
      icon: '🔐',
      description: 'Incident response'
    },
    { 
      id: 'module5', 
      title: 'Best Practices', 
      icon: '✅',
      description: 'Daily compliance'
    },
    { 
      id: 'quiz', 
      title: 'Assessment Quiz', 
      icon: '❓',
      description: 'Test your knowledge'
    },
    { 
      id: 'certificate', 
      title: 'Get Certificate', 
      icon: '🏆',
      description: 'Complete training'
    }
  ];

  const isModuleAvailable = (moduleId) => {
    // First module is always available
    if (moduleId === 'module1') return true;
    
    // If previous modules are complete, next ones are available
    const moduleOrder = ['module1', 'module2', 'module3', 'module4', 'module5', 'quiz', 'certificate'];
    const currentIndex = moduleOrder.indexOf(moduleId);
    
    if (currentIndex <= 0) return true;
    const previousModuleId = moduleOrder[currentIndex - 1];
    return progress[previousModuleId] || false;
  };

  return (
    <aside className="sidebar">
      <nav className="nav">
        {modules.map((module) => {
          const isAvailable = isModuleAvailable(module.id);
          const isActive = currentModule === module.id;
          
          return (
            <button
              key={module.id}
              className={`nav-item ${isActive ? 'active' : ''} ${!isAvailable ? 'locked' : ''}`}
              onClick={() => {
                if (module.id === 'certificate') {
                  onStartCertificate();
                } else if (isAvailable) {
                  setCurrentModule(module.id);
                }
              }}
              disabled={!isAvailable}
              title={!isAvailable ? 'Complete previous modules first' : ''}
              style={{
                opacity: isAvailable ? 1 : 0.6,
                cursor: isAvailable ? 'pointer' : 'not-allowed'
              }}
            >
              <span className="nav-icon">{module.icon}</span>
              <div style={{textAlign: 'left', flex: 1}}>
                <div className="nav-text" style={{fontWeight: 600, fontSize: '0.95rem'}}>
                  {module.title}
                </div>
                <div style={{fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.25rem'}}>
                  {module.description}
                </div>
              </div>
              {progress[module.id] && (
                <span className="completed" style={{marginLeft: '0.75rem'}}>✓</span>
              )}
              {!isAvailable && (
                <span style={{marginLeft: '0.75rem', fontSize: '1.1rem'}}>🔒</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Progress Summary */}
      <div style={{
        marginTop: '2rem',
        paddingTop: '1.5rem',
        borderTop: '2px solid #e2e8f0'
      }}>
        <h4 style={{fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem'}}>
          📊 Progress
        </h4>
        <div style={{
          display: 'grid',
          gap: '0.75rem',
          fontSize: '0.9rem'
        }}>
          <div style={{display: 'flex', justifyContent: 'space-between', color: '#64748b'}}>
            <span>Modules Completed:</span>
            <strong style={{color: '#0ea5e9'}}>
              {Object.values(progress).filter(Boolean).length}/6
            </strong>
          </div>
          <div style={{
            width: '100%',
            height: '6px',
            background: '#f1f5f9',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(Object.values(progress).filter(Boolean).length / 6) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #0ea5e9, #06b6d4)',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      </div>

      {/* Training Tips */}
      <div style={{
        marginTop: '2rem',
        paddingTop: '1.5rem',
        borderTop: '2px solid #e2e8f0'
      }}>
        <h4 style={{fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem'}}>
          💡 Training Tips
        </h4>
        <ul style={{
          fontSize: '0.85rem',
          color: '#64748b',
          margin: 0,
          paddingLeft: '1rem',
          lineHeight: '1.6'
        }}>
          <li>Take your time with each module</li>
          <li>Review real-world scenarios</li>
          <li>Don't skip the checklists</li>
          <li>Ask questions when uncertain</li>
        </ul>
      </div>

      {/* Support Contact */}
      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(6, 182, 212, 0.1))',
        borderRadius: '8px',
        fontSize: '0.9rem',
        color: '#64748b'
      }}>
        <p style={{fontWeight: 600, color: '#0ea5e9', marginBottom: '0.5rem'}}>
          Need Help?
        </p>
        <p>Contact your Data Protection Officer or HR team</p>
      </div>
    </aside>
  );
};

export default Sidebar;
