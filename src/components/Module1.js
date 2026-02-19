// components/Module1.js - DPDP Act 2023: Fundamentals & Scope
import React, { useState } from 'react';

const Module1 = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showComplete, setShowComplete] = useState(false);

  const slides = [
    {
      title: "What is the DPDP Act 2023?",
      content: (
        <>
          <h3>India's First Comprehensive Data Privacy Law</h3>
          <p>The Digital Personal Data Protection Act, 2023 is:</p>
          <ul>
            <li><strong>India's first comprehensive data privacy law</strong> replacing the outdated IT Act, 2000 provisions</li>
            <li><strong>Enacted:</strong> Received Presidential assent on August 11, 2023</li>
            <li><strong>Effective Date:</strong> August 22, 2023 (with exemptions for state-owned entities until September 11, 2024)</li>
            <li><strong>Scope:</strong> Regulates processing of digital personal data</li>
            <li><strong>Jurisdiction:</strong> Applies globally to data about Indian residents or processed in India</li>
          </ul>
          <div className="key-terms">
            <strong>Key Definition:</strong> Personal Data = Any data about an individual who can be directly or indirectly identified
          </div>
        </>
      )
    },
    {
      title: "Scope & Applicability",
      content: (
        <>
          <h3>Who Does DPDP Apply To?</h3>
          <div className="obligations-grid">
            <div className="obligation-card">
              <h4>✅ Applies To</h4>
              <ul style={{textAlign: 'left', marginLeft: '0.5rem'}}>
                <li>All organizations processing digital personal data</li>
                <li>Businesses operating in India</li>
                <li>Companies dealing with Indian residents' data</li>
                <li>Data fiduciaries and processors</li>
              </ul>
            </div>
            <div className="obligation-card">
              <h4>⏸️ Exemptions</h4>
              <ul style={{textAlign: 'left', marginLeft: '0.5rem'}}>
                <li>Parliament, State Legislatures</li>
                <li>Judiciary operations</li>
                <li>Armed Forces & Intelligence agencies (partial exemption)</li>
                <li>State-owned enterprises (until Sept 11, 2024)</li>
                <li>Government security functions</li>
              </ul>
            </div>
          </div>
          <div className="scenario-section">
            <h4>💼 Example:</h4>
            <p>A software company in Bangalore processing customer data in India must comply with DPDP, even if its parent company is in Singapore.</p>
          </div>
        </>
      )
    },
    {
      title: "Key Players in DPDP",
      content: (
        <>
          <h3>Understanding The Roles</h3>
          <div className="players-grid">
            <div className="player-card">
              <h4>👤 Data Principal</h4>
              <p>The individual whose personal data is being processed. They are the subject of the data and have rights under the Act.</p>
              <strong style={{color: '#0ea5e9'}}>Example:</strong> A customer whose information you store
            </div>
            <div className="player-card">
              <h4>🏢 Data Fiduciary</h4>
              <p>Entity determining the purpose and means of processing personal data. They decide WHY and HOW data is processed.</p>
              <strong style={{color: '#0ea5e9'}}>Example:</strong> Your company
            </div>
            <div className="player-card">
              <h4>⚙️ Data Processor</h4>
              <p>Entity processing data on behalf of the fiduciary. They follow the fiduciary's instructions.</p>
              <strong style={{color: '#0ea5e9'}}>Example:</strong> Cloud service provider storing data
            </div>
            <div className="player-card">
              <h4>📋 Data Protection Board</h4>
              <p>Independent statutory authority that processes grievances, investigations, and enforcement.</p>
              <strong style={{color: '#0ea5e9'}}>Example:</strong> Hears complaints from data principals
            </div>
          </div>
        </>
      )
    },
    {
      title: "Seven Core Processing Principles",
      content: (
        <>
          <h3>Foundation of DPDP Compliance</h3>
          <div style={{display: 'grid', gap: '1rem', marginTop: '1.5rem'}}>
            <div className="principle">
              <span className="principle-icon">⚖️</span>
              <div className="principle-text">
                <strong>Lawfulness & Fairness</strong>
                <p style={{fontSize: '0.9rem', marginTop: '0.25rem', color: '#64748b'}}>Process data legally and fairly, not deceptively</p>
              </div>
            </div>
            <div className="principle">
              <span className="principle-icon">🎯</span>
              <div className="principle-text">
                <strong>Purpose Limitation</strong>
                <p style={{fontSize: '0.9rem', marginTop: '0.25rem', color: '#64748b'}}>Use data only for the stated purpose, don't repurpose without consent</p>
              </div>
            </div>
            <div className="principle">
              <span className="principle-icon">📊</span>
              <div className="principle-text">
                <strong>Data Minimization</strong>
                <p style={{fontSize: '0.9rem', marginTop: '0.25rem', color: '#64748b'}}>Collect only necessary data, nothing more</p>
              </div>
            </div>
            <div className="principle">
              <span className="principle-icon">✅</span>
              <div className="principle-text">
                <strong>Accuracy</strong>
                <p style={{fontSize: '0.9rem', marginTop: '0.25rem', color: '#64748b'}}>Keep data correct, complete, and up-to-date</p>
              </div>
            </div>
            <div className="principle">
              <span className="principle-icon">⏱️</span>
              <div className="principle-text">
                <strong>Storage Limitation</strong>
                <p style={{fontSize: '0.9rem', marginTop: '0.25rem', color: '#64748b'}}>Don't keep data longer than necessary</p>
              </div>
            </div>
            <div className="principle">
              <span className="principle-icon">🔐</span>
              <div className="principle-text">
                <strong>Security Safeguards</strong>
                <p style={{fontSize: '0.9rem', marginTop: '0.25rem', color: '#64748b'}}>Protect data from unauthorized access and breaches</p>
              </div>
            </div>
            <div className="principle">
              <span className="principle-icon">📝</span>
              <div className="principle-text">
                <strong>Accountability</strong>
                <p style={{fontSize: '0.9rem', marginTop: '0.25rem', color: '#64748b'}}>Document everything and be responsible for your processing</p>
              </div>
            </div>
          </div>
        </>
      )
    },
    {
      title: "Types of Personal Data",
      content: (
        <>
          <h3>What Constitutes Personal Data?</h3>
          <div className="obligations-grid">
            <div className="obligation-card">
              <h4>📋 General Personal Data</h4>
              <ul style={{textAlign: 'left', marginLeft: '0.5rem', fontSize: '0.95rem'}}>
                <li>Name & contact information</li>
                <li>Date of birth</li>
                <li>Address</li>
                <li>Employment details</li>
                <li>Online identifiers</li>
                <li>Location data</li>
              </ul>
            </div>
            <div className="obligation-card">
              <h4>🔴 Sensitive Personal Data</h4>
              <ul style={{textAlign: 'left', marginLeft: '0.5rem', fontSize: '0.95rem'}}>
                <li>Biometric data (fingerprints, iris)</li>
                <li>Genetic data</li>
                <li>Sex life information</li>
                <li>Medical/health records</li>
                <li>Caste/tribe information</li>
                <li>Financial/banking data</li>
              </ul>
            </div>
          </div>
          <div className="warning-box">
            <h4>⚠️ Important</h4>
            <p>Sensitive Personal Data requires <strong>explicit consent</strong> and higher security standards. Unauthorized processing can lead to severe penalties.</p>
          </div>
        </>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setShowComplete(true);
    }
  };

  const handleComplete = () => {
    onComplete();
    setShowComplete(false);
  };

  return (
    <div className="module">
      <div className="slide-counter">
        Slide {currentSlide + 1} of {slides.length}
      </div>
      
      <div className="slide-content">
        <h2>{slides[currentSlide].title}</h2>
        <div className="slide-body">
          {slides[currentSlide].content}
        </div>
      </div>

      <div className="slide-controls">
        <button 
          className="nav-btn secondary"
          onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
        >
          ← Previous
        </button>
        <button className="nav-btn primary" onClick={nextSlide}>
          {currentSlide === slides.length - 1 ? '✓ Complete Module' : 'Next →'}
        </button>
      </div>

      {showComplete && (
        <div className="completion-modal">
          <div className="modal-content">
            <h3>🎉 Module 1 Complete!</h3>
            <p>You've mastered the fundamentals and scope of DPDP Act 2023!</p>
            <button className="btn-success" onClick={handleComplete}>
              Continue to Next Module
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Module1;
