// App.js - Enhanced DPDP Training Application
import React, { useState, useEffect } from 'react';
import './App.css';
import Module1 from './components/Module1';
import Module2 from './components/Module2';
import Module3 from './components/Module3';
import Module4 from './components/Module4';
import Module5 from './components/Module5';
import Quiz from './components/Quiz';
import Certificate from './components/Certificate';
import Sidebar from './components/Sidebar';

const App = () => {
  const [currentModule, setCurrentModule] = useState('intro');
  const [progress, setProgress] = useState({
    module1: false,
    module2: false,
    module3: false,
    module4: false,
    module5: false,
    quiz: false
  });
  const [userName, setUserName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const totalProgress = Object.values(progress).filter(Boolean).length;
  const isComplete = totalProgress === 6;

  const handleModuleComplete = (moduleName) => {
    setProgress(prev => ({ ...prev, [moduleName]: true }));
  };

  const handleQuizComplete = (score) => {
    setQuizScore(score);
    handleModuleComplete('quiz');
  };

  const startCertificate = () => {
    if (isComplete) setShowCertificate(true);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <h1>🛡️ DPDP Act 2023</h1>
          <p>Digital Personal Data Protection - Employee Awareness Program</p>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(totalProgress / 6) * 100}%` }}
          />
          <span className="progress-text">{totalProgress}/6 Complete</span>
        </div>
      </header>

      <div className="main-container">
        <Sidebar 
          currentModule={currentModule}
          setCurrentModule={setCurrentModule}
          progress={progress}
          onStartCertificate={startCertificate}
        />

        <main className="content">
          {currentModule === 'intro' && (
            <div className="intro">
              <h2>Welcome to DPDP 2023 Training</h2>
              <p>
                This comprehensive program will help you understand India's <strong>Digital Personal Data Protection Act, 2023</strong> 
                and how to protect personal data in your daily operations. Learn about your responsibilities as an employee and the rights 
                of data principals.
              </p>
              <div className="name-input">
                <input
                  type="text"
                  placeholder="Enter your name to begin"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="name-field"
                />
                <button 
                  onClick={() => setCurrentModule('module1')}
                  disabled={!userName.trim()}
                  className="start-btn"
                >
                  Start Training
                </button>
              </div>
            </div>
          )}

          {currentModule === 'module1' && (
            <Module1 onComplete={() => handleModuleComplete('module1')} />
          )}

          {currentModule === 'module2' && (
            <Module2 onComplete={() => handleModuleComplete('module2')} />
          )}

          {currentModule === 'module3' && (
            <Module3 onComplete={() => handleModuleComplete('module3')} />
          )}

          {currentModule === 'module4' && (
            <Module4 onComplete={() => handleModuleComplete('module4')} />
          )}

          {currentModule === 'module5' && (
            <Module5 onComplete={() => handleModuleComplete('module5')} />
          )}

          {currentModule === 'quiz' && (
            <Quiz onComplete={handleQuizComplete} />
          )}

          {showCertificate && (
            <Certificate name={userName} score={quizScore} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
