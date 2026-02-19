// components/Module5.js - Best Practices & Daily Implementation
import React, { useState } from 'react';

const Module5 = ({ onComplete }) => {
  const [expandedRole, setExpandedRole] = useState(null);

  const bestPractices = [
    {
      category: "Consent & Data Collection",
      icon: "✍️",
      practices: [
        "Always obtain clear, explicit consent before processing",
        "Create simple, one-purpose consent forms",
        "Never use pre-ticked checkboxes",
        "Allow easy withdrawal - one-click or one-call",
        "Collect only data you actually need",
        "Document all consent for audit purposes"
      ]
    },
    {
      category: "Data Handling & Storage",
      icon: "💾",
      practices: [
        "Encrypt all sensitive and personal data",
        "Use secure, authenticated access controls",
        "Delete data when no longer needed",
        "Never share customer data without consent",
        "Anonymize data when possible",
        "Use secure cloud services with DPDP compliance"
      ]
    },
    {
      category: "Communication & Transparency",
      icon: "📢",
      practices: [
        "Provide clear privacy notices to users",
        "Use simple language, avoid legal jargon",
        "Disclose all data sharing with third parties",
        "Be transparent about data retention period",
        "Respond promptly to data principal requests",
        "Make policies easily accessible"
      ]
    },
    {
      category: "Security & Incident Management",
      icon: "🔐",
      practices: [
        "Implement multi-factor authentication",
        "Regular security training for employees",
        "Keep systems updated and patched",
        "Test incident response plans regularly",
        "Maintain detailed access logs",
        "Report breaches within 72 hours"
      ]
    },
    {
      category: "Employee Conduct",
      icon: "👥",
      practices: [
        "Never use personal devices for company data",
        "Lock computers when stepping away",
        "Report suspicious emails immediately",
        "Use secure networks only (no public WiFi for data)",
        "Don't screenshot or share customer data",
        "Follow secure file disposal procedures"
      ]
    },
    {
      category: "Organizational Governance",
      icon: "📋",
      practices: [
        "Conduct Data Protection Impact Assessments (DPIA)",
        "Maintain processing records",
        "Have written policies and procedures",
        "Regular compliance audits",
        "Annual DPDP training for all staff",
        "Designate responsible personnel for grievances"
      ]
    }
  ];

  const roleGuidelines = [
    {
      role: "Customer Service Representatives",
      responsibilities: [
        "Verify customer identity before sharing data",
        "Process data access requests within 30 days",
        "Document and escalate all data-related complaints",
        "Never discuss customer data in public areas",
        "Inform customers about their rights",
        "Use secure channels for sensitive information"
      ]
    },
    {
      role: "IT & System Administrators",
      responsibilities: [
        "Implement and maintain security controls",
        "Ensure encryption of all sensitive data",
        "Maintain access logs and audit trails",
        "Promptly apply security patches",
        "Test backup and recovery systems",
        "Monitor for unauthorized access attempts"
      ]
    },
    {
      role: "HR & Recruitment",
      responsibilities: [
        "Get consent before processing employee data",
        "Secure employee records with access controls",
        "Delete employee data after employment ends",
        "Inform employees about data usage",
        "Process data erasure requests",
        "Maintain background check records securely"
      ]
    },
    {
      role: "Marketing & Sales",
      responsibilities: [
        "Only market to consented contacts",
        "Honor unsubscribe requests immediately",
        "Maintain separate consent for each campaign",
        "Don't share leads without consent",
        "Keep contact lists updated",
        "Track opt-in/opt-out evidence"
      ]
    },
    {
      role: "Data Protection Officers",
      responsibilities: [
        "Monitor DPDP compliance organization-wide",
        "Conduct regular compliance audits",
        "Handle data principal grievances",
        "Coordinate breach response",
        "Train employees on DPDP",
        "Maintain compliance documentation"
      ]
    }
  ];

  const redFlags = [
    {
      flag: "👤 Unsolicited Data Requests",
      action: "Verify identity and authorization before sharing any data"
    },
    {
      flag: "📧 Suspicious Emails from 'Vendors'",
      action: "Never click links or download files. Report to IT security"
    },
    {
      flag: "🔓 Requests to Bypass Security Procedures",
      action: "Always decline. Escalate to management"
    },
    {
      flag: "💰 Pressure to Share Customer Data",
      action: "Refer to data protection officer. Don't be pressured"
    },
    {
      flag: "⚠️ Unusual Data Access Patterns",
      action: "Report to IT immediately"
    },
    {
      flag: "🗑️ Improper Data Disposal",
      action: "Use secure deletion methods, not regular trash"
    }
  ];

  const scenarios = [
    {
      title: "A customer emails asking for their data",
      action: "✓ CORRECT",
      steps: [
        "1. Verify their identity (match with account records)",
        "2. Compile all their personal data from your systems",
        "3. Send data summary within 72 hours",
        "4. Offer data in machine-readable format (CSV, JSON, etc.)",
        "5. Keep proof of delivery"
      ]
    },
    {
      title: "A vendor asks for your customer list",
      action: "❌ WRONG",
      steps: [
        "1. Don't share without explicit customer consent",
        "2. Customer data is not yours to share",
        "3. Sharing violates data fiduciary obligation",
        "4. Have customer consent for each sharing",
        "5. Document all data sharing arrangements"
      ]
    },
    {
      title: "You discover a potential data breach",
      action: "🚨 CRITICAL",
      steps: [
        "1. Immediately report to IT/security team",
        "2. Do not investigate yourself",
        "3. Preserve evidence - don't modify anything",
        "4. Escalate to Data Protection Officer",
        "5. Follow incident response plan",
        "6. Prepare for 72-hour notification"
      ]
    },
    {
      title: "Employee asks for personal device access to data",
      action: "❌ WRONG",
      steps: [
        "1. Never allow personal device access",
        "2. Company devices only, with security controls",
        "3. Remote access must use VPN",
        "4. Screen sharing must be authorized",
        "5. Enforce clear mobile/device policy"
      ]
    }
  ];

  return (
    <div className="module">
      <h2>Best Practices & Practical Implementation</h2>
      <p className="module-subtitle">
        Learn the day-to-day practices that keep your organization DPDP-compliant and protect customer trust.
      </p>

      {/* Best Practices Grid */}
      <h3 style={{marginTop: '2.5rem', marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
        6 Areas of Best Practices
      </h3>
      <div className="practices-grid">
        {bestPractices.map((practice, index) => (
          <div key={index} className="practice-card">
            <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>{practice.icon}</div>
            <h4>{practice.category}</h4>
            <ul style={{marginTop: '0.75rem'}}>
              {practice.practices.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Role-Based Guidelines */}
      <h3 style={{marginTop: '3rem', marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
        Role-Specific Responsibilities
      </h3>
      <p style={{color: '#64748b', marginBottom: '1.5rem'}}>
        Click on your role to see specific responsibilities:
      </p>
      <div style={{display: 'grid', gap: '1rem'}}>
        {roleGuidelines.map((item, index) => (
          <div 
            key={index}
            className="obligation-card"
            onClick={() => setExpandedRole(expandedRole === index ? null : index)}
            style={{ cursor: 'pointer' }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <h4 style={{margin: 0}}>{item.role}</h4>
              <span style={{fontSize: '1.2rem'}}>
                {expandedRole === index ? '▼' : '▶'}
              </span>
            </div>
            {expandedRole === index && (
              <ul style={{
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '2px solid #e2e8f0',
                fontSize: '0.95rem',
                lineHeight: '1.8',
                textAlign: 'left'
              }}>
                {item.responsibilities.map((resp, idx) => (
                  <li key={idx} style={{marginBottom: '0.75rem'}}>✓ {resp}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Real-World Scenarios */}
      <h3 style={{marginTop: '3rem', marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
        📋 Real-World Scenarios: What Would You Do?
      </h3>
      <div style={{display: 'grid', gap: '1.5rem'}}>
        {scenarios.map((scenario, index) => (
          <div 
            key={index}
            style={{
              padding: '1.75rem',
              background: scenario.action.includes('CORRECT') 
                ? 'linear-gradient(135deg, #f0fdf4, #dbeafe)' 
                : scenario.action.includes('CRITICAL')
                ? 'linear-gradient(135deg, #fef2f2, #fee2e2)'
                : 'linear-gradient(135deg, #fef2f2, #fecaca)',
              borderLeft: scenario.action.includes('CORRECT') 
                ? '4px solid #10b981' 
                : '4px solid #ef4444',
              borderRadius: '12px',
              border: scenario.action.includes('CORRECT')
                ? '1px solid #86efac'
                : '1px solid #fecaca'
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem'}}>
              <h4 style={{margin: 0, color: '#0f172a', fontFamily: 'Poppins'}}>{scenario.title}</h4>
              <span style={{
                padding: '0.5rem 1rem',
                background: scenario.action.includes('CORRECT') ? '#10b981' : '#ef4444',
                color: 'white',
                borderRadius: '6px',
                fontWeight: 700,
                fontSize: '0.85rem'
              }}>
                {scenario.action}
              </span>
            </div>
            <ol style={{
              marginLeft: '1.5rem',
              lineHeight: '1.8',
              color: scenario.action.includes('CORRECT') ? '#059669' : '#7f1d1d'
            }}>
              {scenario.steps.map((step, idx) => (
                <li key={idx} style={{marginBottom: '0.5rem'}}>{step}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      {/* Red Flags */}
      <h3 style={{marginTop: '3rem', marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
        🚩 Red Flags - Report Immediately
      </h3>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem'}}>
        {redFlags.map((item, index) => (
          <div 
            key={index}
            style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #fff5e6, #ffe9cc)',
              border: '2px solid #f59e0b',
              borderRadius: '12px'
            }}
          >
            <div style={{fontSize: '1.5rem', marginBottom: '0.75rem'}}>{item.flag.split(' ')[0]}</div>
            <p style={{fontWeight: 600, color: '#0f172a', marginBottom: '0.75rem'}}>
              {item.flag.replace(/[👤📧🔓💰⚠️🗑️]/g, '').trim()}
            </p>
            <p style={{color: '#64748b', fontSize: '0.95rem'}}>
              <strong>Action:</strong> {item.action}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Reference Checklist */}
      <div className="checklist-section" style={{marginTop: '3rem'}}>
        <h3>✅ Daily Compliance Checklist</h3>
        <div className="checklist">
          <label><input type="checkbox" /> I will not collect data I don't need</label>
          <label><input type="checkbox" /> I will honor all data access requests</label>
          <label><input type="checkbox" /> I will keep my computer locked when away</label>
          <label><input type="checkbox" /> I will report suspicious emails/access</label>
          <label><input type="checkbox" /> I will use secure networks only</label>
          <label><input type="checkbox" /> I will not share customer data without consent</label>
          <label><input type="checkbox" /> I will document all data handling</label>
          <label><input type="checkbox" /> I understand the penalties for violations</label>
        </div>
      </div>

      {/* Quick Contact Information */}
      <div style={{
        marginTop: '2.5rem',
        padding: '2rem',
        background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
        borderLeft: '4px solid #0ea5e9',
        borderRadius: '12px',
        border: '1px solid rgba(14, 165, 233, 0.3)'
      }}>
        <h3 style={{marginBottom: '1rem', color: '#0ea5e9', fontFamily: 'Poppins'}}>
          📞 Need Help? Contact These People
        </h3>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem'}}>
          <div>
            <strong style={{color: '#0f172a'}}>Data Protection Officer (DPO)</strong>
            <p style={{marginTop: '0.5rem', color: '#64748b', fontSize: '0.95rem'}}>For all DPDP compliance questions and requests</p>
          </div>
          <div>
            <strong style={{color: '#0f172a'}}>IT Security Team</strong>
            <p style={{marginTop: '0.5rem', color: '#64748b', fontSize: '0.95rem'}}>For security incidents, breaches, or suspicious activity</p>
          </div>
          <div>
            <strong style={{color: '#0f172a'}}>HR Department</strong>
            <p style={{marginTop: '0.5rem', color: '#64748b', fontSize: '0.95rem'}}>For employee data rights and termination procedures</p>
          </div>
          <div>
            <strong style={{color: '#0f172a'}}>Legal Compliance</strong>
            <p style={{marginTop: '0.5rem', color: '#64748b', fontSize: '0.95rem'}}>For policy questions and legal interpretation</p>
          </div>
        </div>
      </div>

      <button className="complete-btn primary" onClick={onComplete} style={{marginTop: '2.5rem'}}>
        ✅ Mark Module Complete
      </button>
    </div>
  );
};

export default Module5;
