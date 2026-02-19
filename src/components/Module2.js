// components/Module2.js - Data Principal Rights
import React, { useState } from 'react';

const Module2 = ({ onComplete }) => {
  const [expandedRight, setExpandedRight] = useState(null);

  const rights = [
    {
      title: "Right to Access",
      icon: "👁️",
      description: "Obtain confirmation if their data is being processed and access it",
      details: [
        "Request confirmation of processing",
        "Obtain a copy of the personal data",
        "Get information about processing details",
        "Request should be responded within 30 days",
        "Organizations must provide data in portable format"
      ],
      example: "A customer asks to see all their data your company stores"
    },
    {
      title: "Right to Correction",
      icon: "✏️",
      description: "Request correction of inaccurate personal data",
      details: [
        "Rectify incomplete or inaccurate data",
        "Include reason for correction",
        "Organization must correct within 30 days",
        "Inform all processors of the correction",
        "Corrected data must be updated across systems"
      ],
      example: "A customer's address in your database is wrong"
    },
    {
      title: "Right to Erasure",
      icon: "🗑️",
      description: "Request deletion of personal data when no longer needed",
      details: [
        "Ask for deletion when purpose is fulfilled",
        "Request removal where storage isn't required by law",
        "Applicable when consent is withdrawn",
        "Organization must comply within 30 days",
        "Not applicable if law requires data retention"
      ],
      example: "A customer requests deletion after closing their account"
    },
    {
      title: "Right to Grievance Redressal",
      icon: "⚖️",
      description: "File complaints with Data Fiduciary or Data Protection Board",
      details: [
        "Lodge grievance with the data fiduciary",
        "Escalate to Data Protection Board if not resolved",
        "Receive acknowledgment within 24 hours",
        "Resolution within 30-45 days",
        "Can seek compensation for damages"
      ],
      example: "A customer's complaint about unauthorized data use"
    },
    {
      title: "Right to Nominate",
      icon: "👥",
      description: "Appoint a person to exercise rights in case of death/incapacity",
      details: [
        "Designate a nominee for after-death data handling",
        "Nominee can exercise access and erasure rights",
        "Beneficial for estate management",
        "Must be registered with data fiduciary",
        "Can be revoked anytime"
      ],
      example: "Designating a family member to manage your digital legacy"
    },
    {
      title: "Right to Withdraw Consent",
      icon: "🔄",
      description: "Stop data processing by withdrawing given consent",
      details: [
        "Withdraw consent for future processing",
        "Apply to ongoing or future processing",
        "Make withdrawal as easy as giving consent",
        "Don't process after withdrawal notice",
        "Retroactive effect not automatic (lawful processing before continues)"
      ],
      example: "Unsubscribing from marketing emails"
    }
  ];

  return (
    <div className="module">
      <h2>Data Principal Rights Under DPDP</h2>
      <p className="module-subtitle">
        Every individual has these fundamental rights. Understanding and respecting them is critical for your organization's compliance.
      </p>

      <div className="rights-grid">
        {rights.map((right, index) => (
          <div 
            key={index} 
            className="right-card"
            onClick={() => setExpandedRight(expandedRight === index ? null : index)}
            style={{ cursor: 'pointer' }}
          >
            <div className="right-icon">{right.icon}</div>
            <h4>{right.title}</h4>
            <p>{right.description}</p>
            {expandedRight === index && (
              <div style={{marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '2px solid #e2e8f0'}}>
                <div style={{fontSize: '0.9rem', lineHeight: '1.7'}}>
                  <strong style={{display: 'block', marginBottom: '0.75rem', color: '#0ea5e9'}}>How it works:</strong>
                  <ul style={{marginLeft: '1rem', marginBottom: '1rem'}}>
                    {right.details.map((detail, idx) => (
                      <li key={idx} style={{marginBottom: '0.5rem'}}>• {detail}</li>
                    ))}
                  </ul>
                  <strong style={{display: 'block', marginBottom: '0.5rem', color: '#0ea5e9'}}>Real Example:</strong>
                  <p style={{fontStyle: 'italic', color: '#64748b'}}>{right.example}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="scenario-section">
        <h3>📋 Employee Responsibility Scenarios</h3>
        <div style={{display: 'grid', gap: '1.5rem'}}>
          <div className="scenario">
            <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Scenario 1: Data Access Request</strong>
            <p><strong>Situation:</strong> A customer emails asking for their personal data</p>
            <p style={{marginTop: '0.75rem'}}><strong style={{color: '#10b981'}}>✓ Correct Action:</strong></p>
            <ul style={{marginLeft: '1.5rem', marginTop: '0.5rem'}}>
              <li>Verify identity immediately</li>
              <li>Compile all personal data they have with you</li>
              <li>Provide data summary within 72 hours</li>
              <li>Offer data in machine-readable format</li>
            </ul>
          </div>

          <div className="scenario">
            <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Scenario 2: Data Correction Request</strong>
            <p><strong>Situation:</strong> A customer reports their email is wrong in your system</p>
            <p style={{marginTop: '0.75rem'}}><strong style={{color: '#10b981'}}>✓ Correct Action:</strong></p>
            <ul style={{marginLeft: '1.5rem', marginTop: '0.5rem'}}>
              <li>Don't delay - correct immediately</li>
              <li>Update across all systems/databases</li>
              <li>Inform any third parties (processors) of change</li>
              <li>Send acknowledgment to customer</li>
            </ul>
          </div>

          <div className="scenario">
            <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Scenario 3: Withdrawal of Consent</strong>
            <p><strong>Situation:</strong> A customer wants to unsubscribe from all marketing communications</p>
            <p style={{marginTop: '0.75rem'}}><strong style={{color: '#10b981'}}>✓ Correct Action:</strong></p>
            <ul style={{marginLeft: '1.5rem', marginTop: '0.5rem'}}>
              <li>Process request immediately</li>
              <li>Don't send any future marketing messages</li>
              <li>Confirm the withdrawal</li>
              <li>Document the withdrawal in systems</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="warning-box">
        <h4>⚠️ Critical: Don't Ignore Data Principal Requests</h4>
        <ul>
          <li>Ignoring or delaying responses violates DPDP</li>
          <li>Data principals can file grievances with the board</li>
          <li>Non-compliance can result in penalties up to ₹50 crores</li>
          <li>Always escalate requests to your data protection officer</li>
        </ul>
      </div>

      <button className="complete-btn primary" onClick={onComplete} style={{marginTop: '2.5rem'}}>
        ✅ Mark Module Complete
      </button>
    </div>
  );
};

export default Module2;
