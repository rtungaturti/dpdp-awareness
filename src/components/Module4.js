// components/Module4.js - Security, Breach Management & Legal Framework
import React, { useState } from 'react';

const Module4 = ({ onComplete }) => {
  const [activeTab, setActiveTab] = useState('security');

  const securityMeasures = [
    {
      category: "Technical Controls",
      measures: [
        "Encryption of sensitive data (both in transit and at rest)",
        "Multi-factor authentication for access",
        "Regular security patches and updates",
        "Firewalls and intrusion detection systems",
        "Data anonymization/pseudonymization where possible",
        "API security and secure data transfer protocols"
      ]
    },
    {
      category: "Operational Controls",
      measures: [
        "Access control based on least privilege principle",
        "Regular audits of who accessed what data",
        "Segregation of duties",
        "Incident response plans",
        "Disaster recovery and backup systems",
        "Physical security of server rooms"
      ]
    },
    {
      category: "Administrative Controls",
      measures: [
        "Data Protection Impact Assessment (DPIA)",
        "Data processing agreements with processors",
        "Contractual clauses for third-party vendors",
        "Employee confidentiality agreements",
        "Regular compliance training",
        "Documentation and audit trails"
      ]
    }
  ];

  const breachProcess = [
    {
      step: "1. Detect & Assess",
      description: "Identify breach has occurred. Assess scope, affected data, and risk level"
    },
    {
      step: "2. Contain & Mitigate",
      description: "Stop further unauthorized access. Implement immediate protective measures"
    },
    {
      step: "3. Notify Affected Persons (72 hours)",
      description: "Tell data principals about breach, what happened, and remedial steps"
    },
    {
      step: "4. Notify Data Protection Board",
      description: "If breach likely to cause harm, notify board within same timeframe"
    },
    {
      step: "5. Investigate & Document",
      description: "Conduct full investigation. Document everything for board/legal purposes"
    },
    {
      step: "6. Remediate & Recover",
      description: "Fix the vulnerability. Restore systems. Compensate affected parties if needed"
    }
  ];

  const penalties = [
    {
      violation: "Violation of core principles or consent",
      penalty: "Up to ₹5 crores or 5% global annual revenue (whichever is higher)",
      example: "Processing data without valid consent"
    },
    {
      violation: "Failure to assist data principals in exercising rights",
      penalty: "Up to ₹3 crores or 3% global annual revenue",
      example: "Ignoring data access request or delaying erasure"
    },
    {
      violation: "Data breach notification failure",
      penalty: "Up to ₹3 crores or 3% global annual revenue",
      example: "Not notifying principals within 72 hours of breach"
    },
    {
      violation: "Defects in accountability procedures",
      penalty: "Up to ₹1 crore or 1% global annual revenue",
      example: "Not maintaining processing records or DPIA"
    }
  ];

  return (
    <div className="module">
      <h2>Data Security, Breach Management & Penalties</h2>
      <p className="module-subtitle">
        Protecting data is everyone's responsibility. Learn critical security practices and breach response procedures.
      </p>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        borderBottom: '2px solid #e2e8f0',
        paddingBottom: '1rem'
      }}>
        <button
          onClick={() => setActiveTab('security')}
          style={{
            padding: '0.75rem 1.5rem',
            background: activeTab === 'security' ? '#0ea5e9' : 'transparent',
            color: activeTab === 'security' ? 'white' : '#64748b',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'all 0.3s'
          }}
        >
          🔐 Security Measures
        </button>
        <button
          onClick={() => setActiveTab('breach')}
          style={{
            padding: '0.75rem 1.5rem',
            background: activeTab === 'breach' ? '#0ea5e9' : 'transparent',
            color: activeTab === 'breach' ? 'white' : '#64748b',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'all 0.3s'
          }}
        >
          🚨 Breach Response
        </button>
        <button
          onClick={() => setActiveTab('penalties')}
          style={{
            padding: '0.75rem 1.5rem',
            background: activeTab === 'penalties' ? '#0ea5e9' : 'transparent',
            color: activeTab === 'penalties' ? 'white' : '#64748b',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'all 0.3s'
          }}
        >
          ⚖️ Penalties
        </button>
      </div>

      {/* Security Measures */}
      {activeTab === 'security' && (
        <div>
          <h3 style={{marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
            Three Layers of Security Controls
          </h3>
          <div className="practices-grid">
            {securityMeasures.map((section, index) => (
              <div key={index} className="practice-card">
                <h4>{section.category}</h4>
                <ul style={{marginTop: '0.75rem'}}>
                  {section.measures.map((measure, idx) => (
                    <li key={idx}>{measure}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="scenario-section">
            <h3>💼 Employee Responsibilities for Security</h3>
            <div style={{display: 'grid', gap: '1.5rem'}}>
              <div className="scenario">
                <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>✓ DO THIS</strong>
                <ul style={{marginLeft: '1.5rem', marginTop: '0.75rem', lineHeight: '1.8'}}>
                  <li>Use strong, unique passwords and change regularly</li>
                  <li>Lock your computer when stepping away</li>
                  <li>Report suspicious emails or access attempts</li>
                  <li>Use VPN on public networks</li>
                  <li>Keep software and antivirus up-to-date</li>
                  <li>Never share credentials or write passwords down</li>
                </ul>
              </div>

              <div className="scenario" style={{borderLeft: '4px solid #ef4444'}}>
                <strong style={{color: '#7f1d1d', display: 'block', marginBottom: '0.5rem'}}>❌ NEVER DO THIS</strong>
                <ul style={{marginLeft: '1.5rem', marginTop: '0.75rem', lineHeight: '1.8', color: '#7f1d1d'}}>
                  <li>Share customer data with unauthorized people</li>
                  <li>Email sensitive data unencrypted</li>
                  <li>Download personal data to personal devices</li>
                  <li>Click suspicious links or download attachments</li>
                  <li>Store passwords in unsecured documents</li>
                  <li>Leave sensitive documents on desk unattended</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Breach Response */}
      {activeTab === 'breach' && (
        <div>
          <h3 style={{marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
            6-Step Breach Response Process
          </h3>
          <div style={{display: 'grid', gap: '1.25rem'}}>
            {breachProcess.map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                gap: '1.5rem',
                padding: '1.5rem',
                background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
                borderLeft: '4px solid #0ea5e9',
                borderRadius: '12px',
                border: '1px solid rgba(14, 165, 233, 0.3)'
              }}>
                <div style={{
                  minWidth: '60px',
                  height: '60px',
                  background: '#0ea5e9',
                  color: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '1.3rem',
                  flexShrink: 0
                }}>
                  {index + 1}
                </div>
                <div>
                  <h4 style={{color: '#0ea5e9', marginBottom: '0.5rem', fontFamily: 'Poppins'}}>{item.step}</h4>
                  <p style={{color: '#64748b', lineHeight: '1.6'}}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="warning-box" style={{marginTop: '2.5rem'}}>
            <h4>🚨 Critical: 72-Hour Notification Rule</h4>
            <p><strong>If a data breach occurs:</strong></p>
            <ul>
              <li>You have maximum 72 hours to notify affected data principals</li>
              <li>Provide clear information about what happened</li>
              <li>Explain the remedial steps being taken</li>
              <li>If breach causes harm, also notify Data Protection Board</li>
              <li>Delay in notification is a separate violation with heavy penalties</li>
            </ul>
          </div>

          <div className="scenario-section">
            <h3>📋 Breach Notification Content (What to Tell Users)</h3>
            <div className="scenario">
              <strong style={{display: 'block', marginBottom: '1rem'}}>Required Information:</strong>
              <ul style={{marginLeft: '1.5rem', lineHeight: '1.8'}}>
                <li><strong>Nature of breach:</strong> What happened? (e.g., "Unauthorized access to customer database")</li>
                <li><strong>Data affected:</strong> What types of data? (e.g., "Names, emails, phone numbers")</li>
                <li><strong>Scale:</strong> How many people? (transparency is critical)</li>
                <li><strong>Impact:</strong> What are the risks to individuals?</li>
                <li><strong>Timeline:</strong> When was it discovered? When did you get notified?</li>
                <li><strong>Actions taken:</strong> What are you doing to fix it?</li>
                <li><strong>Recommended steps:</strong> What can principals do to protect themselves?</li>
                <li><strong>Contact info:</strong> How to reach you with questions?</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Penalties */}
      {activeTab === 'penalties' && (
        <div>
          <h3 style={{marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
            DPDP Violation Penalties
          </h3>
          <div style={{display: 'grid', gap: '1.25rem'}}>
            {penalties.map((item, index) => (
              <div key={index} style={{
                padding: '1.75rem',
                background: index === 0 ? 'linear-gradient(135deg, #fff5e6, #ffe9cc)' : 'linear-gradient(135deg, #f5f3ff, #ede9fe)',
                borderLeft: `4px solid ${index === 0 ? '#f59e0b' : '#8b5cf6'}`,
                borderRadius: '12px',
                border: `1px solid ${index === 0 ? '#fcd34d' : '#ddd6fe'}`
              }}>
                <h4 style={{color: '#0f172a', marginBottom: '0.75rem', fontFamily: 'Poppins'}}>{item.violation}</h4>
                <p style={{color: '#dc2626', fontWeight: 700, marginBottom: '0.75rem', fontSize: '1.05rem'}}>
                  Penalty: {item.penalty}
                </p>
                <p style={{color: '#64748b', fontSize: '0.95rem'}}>
                  <strong>Example:</strong> {item.example}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #fef2f2, #fecaca)',
            border: '2px solid #fecaca',
            borderRadius: '12px',
            padding: '2rem',
            marginTop: '2rem'
          }}>
            <h4 style={{color: '#7f1d1d', marginBottom: '1rem', fontFamily: 'Poppins'}}>
              💰 Penalty Examples in Real Terms
            </h4>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', fontSize: '0.95rem'}}>
              <div>
                <strong style={{color: '#dc2626'}}>Small Startup (₹1 Cr annual revenue)</strong>
                <p style={{marginTop: '0.5rem', color: '#7f1d1d'}}>Worst case: ₹5 crores penalty (5x annual revenue!)</p>
              </div>
              <div>
                <strong style={{color: '#dc2626'}}>Mid-size Corp (₹100 Cr annual revenue)</strong>
                <p style={{marginTop: '0.5rem', color: '#7f1d1d'}}>Worst case: ₹5 crores penalty</p>
              </div>
              <div>
                <strong style={{color: '#dc2626'}}>Large Corp (₹1000 Cr annual revenue)</strong>
                <p style={{marginTop: '0.5rem', color: '#7f1d1d'}}>Worst case: ₹50 crores penalty (5% global revenue)</p>
              </div>
            </div>
          </div>

          <div className="scenario-section" style={{marginTop: '2rem'}}>
            <h3>⚖️ Beyond Financial Penalties</h3>
            <div style={{display: 'grid', gap: '1.25rem'}}>
              <div className="scenario">
                <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Reputational Damage</strong>
                <p>Public disclosure of breaches damages brand trust and customer confidence permanently</p>
              </div>
              <div className="scenario">
                <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Legal Liability</strong>
                <p>Data principals can sue for damages in civil courts separately from board proceedings</p>
              </div>
              <div className="scenario">
                <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Criminal Charges</strong>
                <p>Individual officers responsible for gross negligence may face personal criminal prosecution</p>
              </div>
              <div className="scenario">
                <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Business Impact</strong>
                <p>Loss of customer trust, operational disruption, regulatory scrutiny, and competitive disadvantage</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="checklist-section" style={{marginTop: '2.5rem'}}>
        <h3>✅ Security & Breach Readiness Checklist</h3>
        <div className="checklist">
          <label><input type="checkbox" /> Our organization has a designated Data Protection Officer</label>
          <label><input type="checkbox" /> We have data processing agreements with all processors</label>
          <label><input type="checkbox" /> All sensitive data is encrypted</label>
          <label><input type="checkbox" /> Access logs are maintained for audit</label>
          <label><input type="checkbox" /> We have a written incident response plan</label>
          <label><input type="checkbox" /> Breach notification process is documented and tested</label>
          <label><input type="checkbox" /> All employees receive annual DPDP training</label>
          <label><input type="checkbox" /> Security audits are conducted regularly</label>
        </div>
      </div>

      <button className="complete-btn primary" onClick={onComplete} style={{marginTop: '2.5rem'}}>
        ✅ Mark Module Complete
      </button>
    </div>
  );
};

export default Module4;
