import { useEffect, useState } from 'react';
import { Heart, HeartCrack } from 'lucide-react';
import type { Question } from '../App';
import './ResultPage.css';

interface ResultPageProps {
  score: number;
  totalQuestions: number;
  answers: number[];
  questions: Question[];
  onComplete: (passed: boolean) => void;
}

export default function ResultPage({ score, totalQuestions, answers, questions, onComplete }: ResultPageProps) {
  const [showAnimation, setShowAnimation] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const passed = score >= 7;

  useEffect(() => {
    sendEmail();

    // Loading animation with progress
    const progressTimer = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    const timer = setTimeout(() => {
      setShowAnimation(false);
      if (passed) {
        onComplete(passed);
      }
    }, 7000); // Extended to 7 seconds

    return () => {
      clearTimeout(timer);
      clearInterval(progressTimer);
    };
  }, []);

  const sendEmail = async () => {
    try {
      // Using EmailJS with your credentials
      await window.emailjs.send('service_lw5j41t', 'template_rah7ktl', {
        to_name: 'Kavin',
        to_email: 'rkavinkishore@gmail.com',
        from_name: 'Valentine Quiz App',
        reply_to: 'noreply@valentinequiz.com',
        subject: 'Valentine Quiz Results - Someone took your quiz!',
        message_html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #ff6b9d, #ff1744); color: white; border-radius: 15px;">
          <h1 style="text-align: center; color: #fff; margin-bottom: 20px;">💖 VALENTINE QUIZ RESULTS 💖</h1>
          <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="margin: 0; font-size: 24px;">Score: ${score}/${totalQuestions}</h2>
            <h3 style="margin: 10px 0; font-size: 20px;">Status: ${passed ? 'PASSED ✅' : 'FAILED ❌'}</h3>
            <p style="margin: 5px 0;">Time: ${new Date().toLocaleString()}</p>
          </div>
          <h3 style="color: #fff; margin-bottom: 15px;">📝 DETAILED ANSWERS:</h3>
          ${answers.map((answer, index) => {
            const q = questions[index];
            const selected = q.options[answer] || 'No answer';
            const correct = q.options[q.correctAnswer];
            const isCorrect = answer === q.correctAnswer;
            return `<div style="background: rgba(255,255,255,0.1); padding: 15px; margin-bottom: 15px; border-radius: 8px; border-left: 4px solid ${isCorrect ? '#4caf50' : '#f44336'};">
              <h4 style="margin: 0 0 10px 0; color: #fff;">Q${index + 1}: ${q.question}</h4>
              <p style="margin: 5px 0;"><strong>Selected:</strong> ${selected}</p>
              <p style="margin: 5px 0;"><strong>Correct:</strong> ${correct}</p>
              <p style="margin: 5px 0; font-weight: bold; color: ${isCorrect ? '#4caf50' : '#f44336'};">Result: ${isCorrect ? 'RIGHT ✅' : 'WRONG ❌'}</p>
            </div>`;
          }).join('')}
        </div>`
      });
      
      console.log('✅ Email sent automatically!');
    } catch (error) {
      console.log('❌ EmailJS error:', error);
    }
    
    // Store results locally as backup
    localStorage.setItem('quiz_results', JSON.stringify({
      score, totalQuestions, passed,
      timestamp: new Date().toISOString(),
      answers: answers.map((answer, index) => ({
        question: questions[index].question,
        selected: questions[index].options[answer] || 'No answer',
        correct: questions[index].options[questions[index].correctAnswer],
        isCorrect: answer === questions[index].correctAnswer
      }))
    }));
  };

  return (
    <div className={`result-page ${passed ? 'happy' : 'sad'}`}>
      <div className="result-background"></div>

      {showAnimation && (
        <div className="loading-overlay">
          <div className="loading-container">
            <div className="loading-hearts">
              {[...Array(20)].map((_, i) => (
                <Heart key={i} className="loading-heart" style={{
                  animationDelay: `${i * 0.1}s`,
                  left: `${20 + (i % 5) * 15}%`,
                  top: `${30 + Math.floor(i / 5) * 15}%`
                }} />
              ))}
            </div>
            <div className="loading-text">
              <h2>Preparing Your Results...</h2>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${loadingProgress}%` }}></div>
              </div>
              <p>{loadingProgress}% Complete</p>
            </div>
          </div>
        </div>
      )}

      {!showAnimation && passed ? (
        <div className="happy-moment-3d">
          <div className="celebration-container">
            <div className="floating-hearts-celebration">
              {[...Array(50)].map((_, i) => (
                <Heart key={i} className="celebration-heart" style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                  fontSize: `${20 + Math.random() * 40}px`
                }} />
              ))}
            </div>

            <div className="celebration-rays">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="ray" style={{
                  transform: `rotate(${i * 30}deg)`
                }} />
              ))}
            </div>

            <div className="result-card happy-card">
              <div className="trophy-3d">
                <Heart className="trophy-icon" size={120} />
              </div>
              <h1 className="result-title">Congratulations!</h1>
              <p className="result-score">You scored {score} out of {totalQuestions}</p>
              <p className="result-message">
                You've unlocked our special Valentine's timeline!
                Get ready for a magical journey...
              </p>
            </div>
          </div>
        </div>
      ) : !showAnimation && (
        <div className="sad-moment-3d">
          <div className="sad-container">
            <div className="falling-hearts-sad">
              {[...Array(30)].map((_, i) => (
                <HeartCrack key={i} className="sad-heart" style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }} />
              ))}
            </div>

            <div className="result-card sad-card">
              <div className="sad-icon-3d">
                <HeartCrack size={120} />
              </div>
              <h1 className="result-title">Happy Valentine's Day</h1>
              <p className="result-score">You scored {score} out of {totalQuestions}</p>
              <p className="result-message">
                You missed viewing our special page.<br/>
                To unlock it, you needed to score above 7.<br/>
                <button 
                  onClick={() => window.location.reload()} 
                  style={{
                    marginTop: '1rem',
                    padding: '0.5rem 1rem',
                    background: '#ff1744',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  Try Again
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}