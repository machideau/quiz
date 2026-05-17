import React, { useState } from 'react';
import { Question } from '../types/quiz';
import { RotateCcw, Home, CheckCircle2, XCircle, Info, ChevronDown, ChevronUp } from 'lucide-react';

interface ScoreBoardProps {
  score: number;
  totalQuestions: number;
  userAnswers: number[];
  questions: Question[];
  onRestart: () => void;
  onHome: () => void;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({
  score,
  totalQuestions,
  userAnswers,
  questions,
  onRestart,
  onHome,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  let message = '';
  if (percentage >= 80) message = 'Excellent travail ! 🎉';
  else if (percentage >= 50) message = 'Bon résultat, continuez ! 👍';
  else message = 'Il y a de la marge de progression. 💪';

  const toggleExpand = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  return (
    <div className="scoreboard-container">
      <div className="score-summary glass-panel">
        <div className="score-circle-wrapper">
           <svg className="score-circle" viewBox="0 0 36 36">
              <path
                className="circle-bg"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="circle-progress"
                strokeDasharray={`${percentage}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">{percentage}%</text>
            </svg>
        </div>
        
        <div className="score-text">
            <h2>{message}</h2>
            <p>Vous avez obtenu <strong className="highlight">{score}</strong> sur {totalQuestions} questions correctes.</p>
        </div>

        <div className="action-buttons">
          <button className="btn-primary" onClick={onRestart}>
            <RotateCcw size={18} /> Rejouer
          </button>
          <button className="btn-secondary" onClick={onHome}>
            <Home size={18} /> Accueil
          </button>
        </div>
      </div>

      <div className="review-section">
        <h3>Résumé de vos réponses</h3>
        <div className="review-list">
          {questions.map((q, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === q.correctAnswer;
            const isTimeout = userAnswer === -1;
            const isExpanded = expandedIndex === index;

            return (
              <div key={index} className={`review-card ${isCorrect ? 'correct-bg' : 'incorrect-bg'}`}>
                <div className="review-header" onClick={() => toggleExpand(index)}>
                  <div className="review-status">
                    {isCorrect ? (
                      <CheckCircle2 className="status-icon correct-icon" />
                    ) : (
                      <XCircle className="status-icon incorrect-icon" />
                    )}
                    <span className="question-preview">{q.question}</span>
                  </div>
                  <button className="expand-btn">
                     {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>
                
                {isExpanded && (
                   <div className="review-details">
                      <div className="answer-row">
                         <span className="label">Votre réponse :</span>
                         <span className={`value ${isCorrect ? 'correct-text' : 'incorrect-text'}`}>
                            {isTimeout ? 'Temps écoulé' : q.options[userAnswer]}
                         </span>
                      </div>
                      {!isCorrect && (
                         <div className="answer-row">
                            <span className="label">Bonne réponse :</span>
                            <span className="value correct-text">{q.options[q.correctAnswer]}</span>
                         </div>
                      )}
                      
                      {q.explanation && (
                         <div className="explanation-box">
                            <Info size={16} className="info-icon" />
                            <p>{q.explanation}</p>
                         </div>
                      )}
                   </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;
