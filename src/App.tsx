import { useState, useEffect } from 'react';
import QuizPage from './components/QuizPage';
import ResultPage from './components/ResultPage';
import TimelinePage from './components/TimelinePage';
import './App.css';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What is the date of first attempt propose?",
    options: ["jun 5", "jul 5", "jun 4", "july 4", "jun 3", "jul 3 "],
    correctAnswer: 5
  },
  {
    id: 2,
    question: "What is the date of oue first meetup?",
    options: ["aug 5", "jul 5", "aug 4", "july 4", "aug 3", "jul 3 "],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "When did you gift me for first time ?",
    options: ["oct 1", "oct 2", "oct 5", "oct 3", "oct 4", "oct 6 "],
    correctAnswer: 4
  },
  {
    id: 4,
    question: "Which date is Valentine's Day?",
    options: ["February 12", "February 13", "February 14", "February 15", "February 16", "March 14"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "When did you give me a first time kiss 😘?",
    options: ["oct 4", "oct 6", "nov 6 ", "sep 23 ", "aug 23 ", "aug 24 "],
    correctAnswer: 4
  },
  {
    id: 6,
    question: "What did we get engaged 💍?",
    options: ["dec 13",  "dec14 ", "dec 16 ", "nov 13", "nov 14", "nov 16"],
    correctAnswer: 5
  },
  {
    id: 7,
    question: "When did i said you, i missed you lot ?",
    options: ["dec 13",  "dec14 ", "dec 16 ", "nov 13", "nov 14", "nov 16"],
    correctAnswer: 5
  },
  {
    id: 8,
    question: "Do you think we will marry ?",
    options: ["yes","no"],
    correctAnswer: 0
  },
  {
    id: 9,
    question: "do you think i have hope on you ? ",
    options: ["yes","no","sometimes"],
    correctAnswer: 0
  },
  {
    id: 10,
    question: "Are you happy with me??",
    options: ["yes","no"],
    correctAnswer: 0
  }
];

function App() {
  const [stage, setStage] = useState<'quiz' | 'result' | 'timeline'>('quiz');
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const handleQuizComplete = (userAnswers: number[]) => {
    const correctCount = userAnswers.reduce((acc, answer, index) => {
      return answer === questions[index].correctAnswer ? acc + 1 : acc;
    }, 0);

    setAnswers(userAnswers);
    setScore(correctCount);
    setStage('result');
  };

  const handleResultComplete = (passed: boolean) => {
    if (passed) {
      setStage('timeline');
    }
  };

  return (
    <div className="app">
      {stage === 'quiz' && (
        <QuizPage
          questions={questions}
          onComplete={handleQuizComplete}
        />
      )}
      {stage === 'result' && (
        <ResultPage
          score={score}
          totalQuestions={questions.length}
          answers={answers}
          questions={questions}
          onComplete={handleResultComplete}
        />
      )}
      {stage === 'timeline' && (
        <TimelinePage />
      )}
    </div>
  );
}

export default App;