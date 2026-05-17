import React, { useState, useEffect } from 'react';
import { Question } from '../types/quiz';
import { Timer, CheckCircle2, XCircle } from 'lucide-react';

interface QuizCardProps {
  question: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  timeLeft: number;
  onAnswer: (index: number) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({
  question,
  currentQuestionIndex,
  totalQuestions,
  timeLeft,
  onAnswer,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  // Reset local state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setIsAnswering(false);
  }, [question.id]);

  const handleOptionClick = (index: number) => {
    if (isAnswering) return; // Prevent multiple clicks
    
    setIsAnswering(true);
    setSelectedOption(index);

    // Add a slight delay to show the correct/incorrect animation before moving on
    setTimeout(() => {
      onAnswer(index);
    }, 1000);
  };

  const progressPercentage = ((currentQuestionIndex) / totalQuestions) * 100;
  
  // Timer visual feedback
  const isTimeLow = timeLeft <= 5;

  return (
    <div className="quiz-card glass-panel">
      <div className="quiz-header">
        <div className="progress-container">
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <span className="progress-text">
            Question {currentQuestionIndex + 1} / {totalQuestions}
          </span>
        </div>
        
        <div className={`timer-badge ${isTimeLow ? 'timer-low' : ''}`}>
          <Timer size={18} />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <div className="question-content">
        <span className="question-theme">{question.theme}</span>
        <h2 className="question-text">{question.question}</h2>
      </div>

      <div className="options-grid">
        {question.options.map((option, index) => {
          let btnClass = 'option-btn';
          let Icon = null;

          if (isAnswering) {
            if (index === question.correctAnswer) {
              btnClass += ' correct';
              Icon = <CheckCircle2 className="option-icon" />;
            } else if (index === selectedOption) {
              btnClass += ' incorrect';
              Icon = <XCircle className="option-icon" />;
            } else {
               btnClass += ' disabled';
            }
          }

          return (
            <button
              key={index}
              className={btnClass}
              onClick={() => handleOptionClick(index)}
              disabled={isAnswering}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span className="option-text">{option}</span>
              {Icon}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizCard;
