// components/Quiz.js - Comprehensive Assessment
import React, { useState } from 'react';

const Quiz = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      question: "What does DPDP Act 2023 stand for?",
      options: [
        "Digital Protection and Data Processing",
        "Digital Personal Data Protection",
        "Data Privacy and Digital Policy",
        "Data Protection and Personal Digital"
      ],
      correct: 1,
      explanation: "DPDP = Digital Personal Data Protection Act, India's comprehensive data privacy law."
    },
    {
      question: "Who is a 'Data Principal' under DPDP?",
      options: [
        "The government agency overseeing data protection",
        "The individual whose personal data is being processed",
        "The company that owns the data",
        "The person processing the data"
      ],
      correct: 1,
      explanation: "Data Principal is the individual/person whose data is being processed. They have rights under DPDP."
    },
    {
      question: "Which principle requires collecting only necessary data?",
      options: [
        "Purpose Limitation",
        "Data Minimization",
        "Storage Limitation",
        "Accuracy Principle"
      ],
      correct: 1,
      explanation: "Data Minimization means you should collect only data that is necessary for your stated purpose."
    },
    {
      question: "What is the maximum time to notify a data breach to affected persons?",
      options: [
        "24 hours",
        "48 hours",
        "72 hours",
        "30 days"
      ],
      correct: 2,
      explanation: "Organizations must notify data principals within 72 hours of discovering a breach that causes harm."
    },
    {
      question: "Which of these is INVALID consent under DPDP?",
      options: [
        "Explicit consent with easy withdrawal option",
        "Pre-ticked consent checkboxes",
        "Separate consent for each processing purpose",
        "Consent obtained in clear language"
      ],
      correct: 1,
      explanation: "Pre-ticked checkboxes are explicitly prohibited under DPDP. Consent must be actively given."
    },
    {
      question: "What should you do if a customer requests their personal data?",
      options: [
        "Ignore the request",
        "Verify identity and provide data within 72 hours",
        "Inform them you'll never share their data",
        "Ask them to go to court"
      ],
      correct: 1,
      explanation: "You must verify identity and provide the data (Right to Access) within 72 hours of request."
    },
    {
      question: "Who is responsible for ensuring DPDP compliance in an organization?",
      options: [
        "Only the IT department",
        "Only the Data Protection Officer",
        "Only the CEO",
        "The entire organization - it's everyone's responsibility"
      ],
      correct: 3,
      explanation: "Compliance is a responsibility shared across the entire organization, from executives to employees."
    },
    {
      question: "What is a Data Protection Impact Assessment (DPIA)?",
      options: [
        "A yearly performance review",
        "Assessment of risks when processing data affects fundamental rights",
        "A marketing strategy document",
        "A contract with customers"
      ],
      correct: 1,
      explanation: "DPIA assesses potential privacy risks when data processing could affect individual rights/freedoms."
    },
    {
      question: "Can you share customer data with a third-party vendor without consent?",
      options: [
        "Yes, if the vendor is trustworthy",
        "Yes, if it's in a legal contract",
        "No, unless you have explicit customer consent",
        "Yes, but only with the CEO approval"
      ],
      correct: 2,
      explanation: "You cannot share personal data with third parties without explicit consent from the data principal."
    },
    {
      question: "What is the maximum penalty for serious DPDP violations?",
      options: [
        "₹10 lakhs",
        "₹1 crore",
        "₹5 crores or 5% global annual revenue (whichever is higher)",
        "₹25 lakhs"
      ],
      correct: 2,
      explanation: "Severe violations can result in penalties up to ₹5 crores or 5% of global annual revenue."
    },
    {
      question: "How should employees handle a suspicious email requesting data?",
      options: [
        "Forward it to the sender's boss",
        "Click the link to verify",
        "Report it immediately to IT/security team",
        "Delete it without telling anyone"
      ],
      correct: 2,
      explanation: "Always report suspicious emails to IT/security immediately. Never click suspicious links."
    },
    {
      question: "What must you do to withdraw customer consent?",
      options: [
        "Make it require multiple steps and confirmations",
        "Make withdrawal as easy as giving consent",
        "Tell them to contact customer service in person",
        "Withdraw consent yourself on their behalf"
      ],
      correct: 1,
      explanation: "Withdrawal must be as easy as giving consent - ideally one-click or one-call maximum."
    },
    {
      question: "Which of these is considered Sensitive Personal Data under DPDP?",
      options: [
        "Name and email address",
        "Biometric data (fingerprints, iris scan)",
        "Phone number",
        "Physical address"
      ],
      correct: 1,
      explanation: "Sensitive data includes biometrics, genetics, medical records, financial data - requires extra protection."
    },
    {
      question: "What should you do if you accidentally send customer data to the wrong person?",
      options: [
        "Hope they delete it",
        "Immediately report to your manager and Data Protection Officer",
        "Try to retrieve the email",
        "Keep it quiet to avoid trouble"
      ],
      correct: 1,
      explanation: "Report breaches immediately. This is a data breach requiring notification within 72 hours."
    },
    {
      question: "When should a Data Protection Officer be notified of a potential breach?",
      options: [
        "Only if the breach involves more than 1000 people",
        "Only at the end of the month",
        "Immediately upon discovery or suspicion",
        "Only after the CEO approves"
      ],
      correct: 2,
      explanation: "DPO must be notified immediately so breach response can begin without delay."
    }
  ];

  const handleAnswer = (selectedIndex) => {
    const newAnswers = { ...answers, [currentQuestion]: selectedIndex };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 500);
    } else {
      setTimeout(() => {
        const score = Object.values(newAnswers).filter((ans, idx) => 
          ans === questions[idx].correct
        ).length;
        onComplete(score);
        setShowResults(true);
      }, 1000);
    }
  };

  if (showResults) {
    const score = Object.values(answers).filter((ans, idx) => 
      ans === questions[idx].correct
    ).length;
    
    const percentage = Math.round((score / questions.length) * 100);
    const passed = score >= 11; // 73% passing
    
    return (
      <div className="quiz-results">
        <h2>Assessment Complete!</h2>
        <div className="score-circle">
          <span className="score-number">{score}/{questions.length}</span>
        </div>
        <p style={{fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem'}}>
          {percentage}% Correct
        </p>
        
        {passed ? (
          <div style={{
            background: 'linear-gradient(135deg, #f0fdf4, #dbeafe)',
            border: '2px solid #10b981',
            borderRadius: '12px',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <p style={{fontSize: '1.15rem', color: '#059669', fontWeight: 600}}>
              🎉 Excellent! You've demonstrated strong DPDP knowledge!
            </p>
            <p style={{marginTop: '0.75rem', color: '#64748b'}}>
              You're ready to handle data protection responsibilities in your role.
            </p>
          </div>
        ) : (
          <div style={{
            background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
            border: '2px solid #ef4444',
            borderRadius: '12px',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <p style={{fontSize: '1.15rem', color: '#dc2626', fontWeight: 600}}>
              📚 Keep Learning!
            </p>
            <p style={{marginTop: '0.75rem', color: '#64748b'}}>
              Review the modules again to strengthen your understanding of DPDP Act 2023 requirements.
            </p>
          </div>
        )}

        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          <h3 style={{marginBottom: '1.5rem', fontFamily: 'Poppins', fontWeight: 700}}>
            📊 Your Performance Breakdown
          </h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem'}}>
            <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0'}}>
              <p style={{fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem'}}>Correct Answers</p>
              <p style={{fontSize: '1.8rem', fontWeight: 700, color: '#10b981'}}>{score}</p>
            </div>
            <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0'}}>
              <p style={{fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem'}}>Incorrect Answers</p>
              <p style={{fontSize: '1.8rem', fontWeight: 700, color: '#ef4444'}}>{questions.length - score}</p>
            </div>
            <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0'}}>
              <p style={{fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem'}}>Accuracy Rate</p>
              <p style={{fontSize: '1.8rem', fontWeight: 700, color: '#0ea5e9'}}>{percentage}%</p>
            </div>
          </div>
        </div>

        <button className="btn-primary" onClick={() => window.location.reload()}>
          ✅ Proceed to Certificate
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  return (
    <div className="quiz">
      <div className="question-counter">
        Question {currentQuestion + 1} of {questions.length}
      </div>
      
      <h2 style={{marginBottom: '2rem'}}>{question.question}</h2>
      
      <div className="options-grid">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`option-btn ${selectedAnswer === index ? 'selected' : ''}`}
            onClick={() => handleAnswer(index)}
            disabled={selectedAnswer !== undefined}
          >
            {option}
          </button>
        ))}
      </div>

      {selectedAnswer !== undefined && (
        <div style={{
          marginTop: '2.5rem',
          padding: '1.5rem',
          background: selectedAnswer === question.correct 
            ? 'linear-gradient(135deg, #f0fdf4, #dbeafe)' 
            : 'linear-gradient(135deg, #fef2f2, #fee2e2)',
          border: selectedAnswer === question.correct 
            ? '2px solid #10b981' 
            : '2px solid #ef4444',
          borderRadius: '12px'
        }}>
          <p style={{
            fontWeight: 700,
            color: selectedAnswer === question.correct ? '#059669' : '#dc2626',
            marginBottom: '0.75rem'
          }}>
            {selectedAnswer === question.correct ? '✓ Correct!' : '✗ Incorrect'}
          </p>
          <p style={{color: '#64748b', lineHeight: '1.6'}}>
            <strong>Explanation:</strong> {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};

export default Quiz;
