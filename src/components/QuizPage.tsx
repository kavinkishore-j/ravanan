import { useState, useEffect, useCallback } from 'react';
import { Heart } from 'lucide-react';
import type { Question } from '../App';
import './QuizPage.css';

interface QuizPageProps {
  questions: Question[];
  onComplete: (answers: number[]) => void;
}

export default function QuizPage({ questions, onComplete }: QuizPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showReaction, setShowReaction] = useState<'correct' | 'wrong' | null>(null);

  const handleAnswer = useCallback((answerIndex: number) => {
    if (showReaction !== null) return;
    
    const isCorrect = answerIndex === questions[currentQuestion].correctAnswer;
    setShowReaction(isCorrect ? 'correct' : 'wrong');

    setTimeout(() => {
      const newAnswers = [...answers, answerIndex];
      setAnswers(newAnswers);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setTimeLeft(15);
        setShowReaction(null);
      } else {
        onComplete(newAnswers);
      }
    }, 1000);
  }, [answers, currentQuestion, questions, onComplete, showReaction]);

  useEffect(() => {
    if (timeLeft > 0 && showReaction === null) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && showReaction === null) {
      handleAnswer(-1);
    }
  }, [timeLeft, showReaction, handleAnswer]);

  return (
    <div className="quiz-page">
      <div className="quiz-background"></div>

      <div className="floating-hearts">
        {[...Array(8)].map((_, i) => (
          <Heart key={i} className="floating-heart" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.8}s`
          }} />
        ))}
      </div>

      <div className="quiz-container">
        <div className="quiz-header">
          <h1 className="quiz-title">Valentine's Day Quiz</h1>
          <div className="quiz-progress">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>

        <div className={`question-card ${showReaction ? `reaction-${showReaction}` : ''}`}>
          <div className="timer-container">
            <div className="cupid-timer">
              <div className="cupid-timer-icon">💘</div>
              <div className="cupid-timer-circle" style={{
                background: `conic-gradient(#ff1744 ${(timeLeft / 15) * 360}deg, rgba(255, 255, 255, 0.2) 0deg)`
              }}>
                <div className="cupid-timer-inner">
                  <span className="timer-text">{timeLeft}</span>
                </div>
              </div>
            </div>
          </div>

          <h2 className="question-text">{questions[currentQuestion].question}</h2>

          <div className="options-grid">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className="option-button"
                onClick={() => handleAnswer(index)}
                disabled={showReaction !== null}
              >
                <span className="option-number">{index + 1}</span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>
        </div>

        {showReaction && (
          <div className={`reaction-3d ${showReaction}`}>
            {showReaction === 'correct' ? (
              <div className="reaction-hearts">
                {[...Array(8)].map((_, i) => (
                  <Heart key={i} className="burst-heart" style={{
                    transform: `rotate(${i * 45}deg) translateY(-80px)`,
                    animationDelay: `${i * 0.1}s`
                  }} />
                ))}
              </div>
            ) : (
              <div className="reaction-sad">
                <div className="sad-particle"></div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}