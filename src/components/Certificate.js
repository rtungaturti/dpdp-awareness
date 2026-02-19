// components/Certificate.js - Professional Certificate
import React from 'react';

const Certificate = ({ name, score }) => {
  const certificateDate = new Date().toLocaleDateString('en-GB', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const handlePrint = () => {
    window.print();
  };

  const scorePercentage = Math.round((score / 15) * 100);

  return (
    <div className="certificate">
      <style>{`
        @media print {
          .certificate { 
            position: absolute; 
            top: 0; left: 0; 
            width: 100%; height: 100%; 
            background: white; 
            padding: 0;
            margin: 0;
          }
          .no-print { display: none !important; }
        }
      `}</style>
      
      <div className="certificate-container">
        <div className="certificate-border">
          <div className="certificate-header">
            <h1>🏆 CERTIFICATE OF COMPLETION</h1>
            <p>Digital Personal Data Protection Act, 2023</p>
          </div>

          <div className="certificate-body" style={{margin: '3rem 0'}}>
            <p style={{fontSize: '1.1rem', fontWeight: 500}}>This certifies that</p>
            <h2 className="recipient-name">{name.toUpperCase()}</h2>
            <p style={{fontSize: '1.1rem', fontWeight: 500}}>has successfully completed the</p>
            <h3 style={{fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', margin: '1rem 0'}}>
              DPDP Act 2023 Employee Awareness Program
            </h3>
            <p style={{fontSize: '1.05rem', fontWeight: 500}}>
              with a score of <strong style={{color: '#0ea5e9', fontSize: '1.2rem'}}>{score}/15 ({scorePercentage}%)</strong>
            </p>
            
            <div style={{margin: '2.5rem 0', padding: '2rem', background: 'rgba(14, 165, 233, 0.1)', borderRadius: '12px', borderLeft: '4px solid #0ea5e9'}}>
              <p style={{fontSize: '0.95rem', color: '#64748b', margin: '0.5rem 0'}}>
                The employee has demonstrated comprehensive understanding of:
              </p>
              <ul style={{fontSize: '0.95rem', color: '#64748b', margin: '1rem 0 0 1.5rem', lineHeight: '1.8'}}>
                <li>DPDP Act 2023 fundamentals, scope, and applicability</li>
                <li>Data Principal Rights and organizational obligations</li>
                <li>Consent management and data processing requirements</li>
                <li>Data security, breach management, and notification procedures</li>
                <li>Best practices for daily DPDP compliance</li>
              </ul>
            </div>

            <div className="certificate-footer">
              <p style={{fontSize: '1rem', fontWeight: 600, color: '#0f172a'}}>
                Date: {certificateDate}
              </p>
              <p style={{fontSize: '0.95rem', color: '#64748b'}}>
                Digital Personal Data Protection Act, 2023 - Compliant Training
              </p>
              <p style={{fontSize: '0.9rem', color: '#94a3b8', marginTop: '1rem'}}>
                This certificate recognizes the holder's commitment to data protection and privacy compliance.
              </p>
            </div>
          </div>

          <div className="certificate-seal">
            ✓ CERTIFIED
          </div>
        </div>
      </div>

      <div className="print-controls no-print" style={{marginTop: '3rem'}}>
        <button className="btn-primary" onClick={handlePrint}>
          🖨️ Print Certificate
        </button>
        <button className="btn-secondary" onClick={() => window.location.reload()}>
          ↺ Restart Training
        </button>
      </div>

      <div className="no-print" style={{
        marginTop: '2rem',
        padding: '2rem',
        background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
        borderRadius: '12px',
        border: '1px solid rgba(14, 165, 233, 0.3)',
        textAlign: 'center'
      }}>
        <h3 style={{color: '#0ea5e9', fontFamily: 'Poppins', fontWeight: 700, marginBottom: '1rem'}}>
          🎓 What's Next?
        </h3>
        <p style={{color: '#64748b', marginBottom: '1rem', lineHeight: '1.7'}}>
          You've completed the DPDP Act 2023 Employee Awareness Program. 
          Make sure to apply these principles in your daily work and help maintain your organization's compliance.
        </p>
        <ul style={{
          textAlign: 'left',
          margin: '1.5rem 0',
          paddingLeft: '1.5rem',
          color: '#64748b',
          lineHeight: '1.8'
        }}>
          <li>✓ Respect data principal rights</li>
          <li>✓ Maintain data security practices</li>
          <li>✓ Report breaches immediately</li>
          <li>✓ Seek guidance from Data Protection Officer when needed</li>
          <li>✓ Refresh this training annually</li>
        </ul>
      </div>
    </div>
  );
};

export default Certificate;
