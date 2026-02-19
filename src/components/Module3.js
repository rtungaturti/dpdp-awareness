// components/Module3.js - Data Fiduciary Obligations & Consent
import React, { useState } from 'react';

const Module3 = ({ onComplete }) => {
  const [expandedObligation, setExpandedObligation] = useState(null);

  const obligations = [
    {
      title: "Transparency Obligations",
      icon: "📢",
      obligations: [
        "Provide clear notice before collecting data",
        "Disclose identity and contact details of data fiduciary",
        "Explain the purpose of data processing",
        "List all organizations who will access the data",
        "Explain retention period for data",
        "Inform about data principal rights"
      ]
    },
    {
      title: "Consent Management",
      icon: "✍️",
      obligations: [
        "Obtain explicit, free, and specific consent",
        "Make consent records and maintain them",
        "Withdraw option must be as easy as giving consent",
        "Cannot use pre-ticked consent boxes",
        "Separate consent for each processing purpose",
        "Document consent in clear language"
      ]
    },
    {
      title: "Data Security",
      icon: "🔐",
      obligations: [
        "Implement technical safeguards against breaches",
        "Encrypt sensitive personal data",
        "Restrict access to authorized personnel only",
        "Regular security audits and testing",
        "Incident response and recovery plans",
        "Maintain audit logs of all access"
      ]
    },
    {
      title: "Breach Notification",
      icon: "🚨",
      obligations: [
        "Notify affected data principals within 72 hours of breach",
        "Include nature, scope, and possible consequences",
        "Provide details about remedial actions",
        "Notify Data Protection Board if likely to cause harm",
        "Maintain breach records for minimum 3 years",
        "Cooperate with board investigations"
      ]
    },
    {
      title: "Data Processor Obligations",
      icon: "⚙️",
      obligations: [
        "Process data only on fiduciary's instruction",
        "Maintain confidentiality of personal data",
        "Not process for their own purpose",
        "Implement security measures",
        "Assist in fulfilling data principal rights",
        "Ensure employee confidentiality agreements"
      ]
    },
    {
      title: "Organizational Accountability",
      icon: "📋",
      obligations: [
        "Maintain data processing records",
        "Conduct Data Protection Impact Assessment (DPIA)",
        "Designate Data Protection Officer",
        "Document data processing activities",
        "Respond to grievances within 30 days",
        "Regular compliance audits and training"
      ]
    }
  ];

  const consentPrinciples = [
    {
      title: "What Makes Valid Consent?",
      points: [
        "✓ Given freely and voluntarily",
        "✓ Clear and specific about purpose",
        "✓ Explicit - not implied or assumed",
        "✓ Informed - person knows what they're agreeing to",
        "✓ Easy to withdraw anytime",
        "✓ NOT a condition of service (unless necessary)"
      ],
      badExample: "❌ 'By using our website, you consent to all data processing' (too vague)"
    },
    {
      title: "Invalid Consent - Don't Do This!",
      points: [
        "❌ Pre-ticked consent boxes",
        "❌ Bundled consent (all or nothing)",
        "❌ Lack of clear explanation",
        "❌ Making services conditional on non-essential data",
        "❌ Difficult withdrawal process",
        "❌ Silence as consent"
      ],
      badExample: "❌ Forcing customers to accept all cookies to access website"
    }
  ];

  return (
    <div className="module">
      <h2>Data Fiduciary Obligations & Consent</h2>
      <p className="module-subtitle">
        Your organization (as a data fiduciary) has critical obligations to protect data and obtain valid consent.
      </p>

      <h3 style={{marginTop: '2.5rem', marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
        6 Key Obligations of Data Fiduciaries
      </h3>

      <div className="obligations-grid">
        {obligations.map((obligation, index) => (
          <div 
            key={index}
            className="obligation-card"
            onClick={() => setExpandedObligation(expandedObligation === index ? null : index)}
            style={{ cursor: 'pointer', position: 'relative' }}
          >
            <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>{obligation.icon}</div>
            <h4>{obligation.title}</h4>
            {expandedObligation === index && (
              <ul style={{
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '2px solid #e2e8f0',
                fontSize: '0.9rem',
                lineHeight: '1.7',
                textAlign: 'left'
              }}>
                {obligation.obligations.map((item, idx) => (
                  <li key={idx} style={{marginBottom: '0.5rem'}}>• {item}</li>
                ))}
              </ul>
            )}
            <small style={{color: '#0ea5e9', marginTop: '1rem', display: 'block'}}>
              Click to expand →
            </small>
          </div>
        ))}
      </div>

      <h3 style={{marginTop: '3rem', marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
        🔑 Consent Management: Best Practices
      </h3>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.75rem', marginBottom: '2rem'}}>
        {consentPrinciples.map((section, index) => (
          <div key={index} className="obligation-card">
            <h4>{section.title}</h4>
            <ul style={{fontSize: '0.95rem', lineHeight: '1.8', marginTop: '1rem', textAlign: 'left'}}>
              {section.points.map((point, idx) => (
                <li key={idx} style={{marginBottom: '0.5rem'}}>
                  {point}
                </li>
              ))}
            </ul>
            {section.badExample && (
              <div style={{
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '2px solid #fee2e2',
                fontSize: '0.9rem',
                color: '#7f1d1d',
                fontStyle: 'italic'
              }}>
                <strong>Example:</strong> {section.badExample}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="scenario-section">
        <h3>📋 Real-World Consent Examples</h3>
        <div style={{display: 'grid', gap: '1.5rem'}}>
          <div className="scenario">
            <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>✓ CORRECT Consent (E-Commerce)</strong>
            <div style={{background: '#f0fdf4', padding: '1rem', borderRadius: '8px', marginTop: '0.75rem', fontSize: '0.95rem'}}>
              <p><strong>Checkbox 1:</strong> "I want to receive order updates via SMS" [  ]</p>
              <p style={{marginTop: '0.5rem'}}><strong>Checkbox 2:</strong> "I want to receive promotional emails" [  ]</p>
              <p style={{marginTop: '0.5rem'}}><strong>Checkbox 3:</strong> "I agree to store my payment info for future purchases" [  ]</p>
              <p style={{marginTop: '0.75rem', color: '#059669'}}>Each purpose has explicit, separate consent. User can choose any combination.</p>
            </div>
          </div>

          <div className="scenario">
            <strong style={{color: '#7f1d1d', display: 'block', marginBottom: '0.5rem'}}>❌ WRONG Consent (What NOT to do)</strong>
            <div style={{background: '#fef2f2', padding: '1rem', borderRadius: '8px', marginTop: '0.75rem', fontSize: '0.95rem'}}>
              <p><strong>Checkbox:</strong> "I agree to all terms and data processing" [✓ PRE-TICKED]</p>
              <p style={{marginTop: '0.5rem'}}><em>This bundles all consent into one. User cannot choose specific purposes. This violates DPDP.</em></p>
              <p style={{marginTop: '0.75rem', color: '#dc2626'}}>User cannot unsubscribe from marketing but agree to transactional emails.</p>
            </div>
          </div>

          <div className="scenario">
            <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>✓ CORRECT Withdrawal</strong>
            <p style={{marginTop: '0.75rem'}}>Marketing email footer has a simple one-click "Unsubscribe" link. User should be removed from lists within 24 hours.</p>
            <p style={{marginTop: '0.5rem', color: '#059669'}}>Same ease as giving consent = Compliant ✓</p>
          </div>

          <div className="scenario">
            <strong style={{color: '#7f1d1d', display: 'block', marginBottom: '0.5rem'}}>❌ WRONG Withdrawal</strong>
            <p style={{marginTop: '0.75rem'}}>To unsubscribe, user must: log in → go to settings → click account → find preferences → click "Communication" → scroll down → check a box → click save</p>
            <p style={{marginTop: '0.5rem', color: '#dc2626'}}>Process too difficult compared to subscribing = Non-compliant ✗</p>
          </div>
        </div>
      </div>

      <div className="warning-box">
        <h4>🚨 Consent Compliance Violations & Penalties</h4>
        <ul>
          <li><strong>Invalid consent collection:</strong> Up to ₹5 crores or 5% global revenue</li>
          <li><strong>Failure to maintain records:</strong> Up to ₹3 crores or 3% global revenue</li>
          <li><strong>Data breach notification delay:</strong> Escalated penalties</li>
          <li><strong>Employee negligence:</strong> Personal accountability possible</li>
        </ul>
      </div>

      <div className="checklist-section" style={{marginTop: '2.5rem'}}>
        <h3>✅ Consent Compliance Checklist</h3>
        <div className="checklist">
          <label><input type="checkbox" /> Each data purpose has separate, explicit consent</label>
          <label><input type="checkbox" /> Consent boxes are NOT pre-ticked</label>
          <label><input type="checkbox" /> Consent language is clear and simple (not legal jargon)</label>
          <label><input type="checkbox" /> Withdrawal is one-click or one-call</label>
          <label><input type="checkbox" /> No data processing after consent withdrawal</label>
          <label><input type="checkbox" /> All consent records are maintained for audit</label>
          <label><input type="checkbox" /> Sensitive data has explicit, separate consent</label>
        </div>
      </div>

      <button className="complete-btn primary" onClick={onComplete} style={{marginTop: '2.5rem'}}>
        ✅ Mark Module Complete
      </button>
    </div>
  );
};

export default Module3;
