import React from 'react';

function QuizCard({ question, currentQuestionIndex, totalQuestions, onAnswer }) {
    const { theme, question: questionText, options } = question;

    return (
        <div className="quiz-card">
            <div className="quiz-header">
                <span className="category-badge">{theme}</span>
                <span className="question-counter">
                    Question {currentQuestionIndex + 1} / {totalQuestions}
                </span>
            </div>

            <h2 className="question-text">{questionText}</h2>

            <div className="options-list">
                {options.map((option, index) => (
                    <button
                        key={index}
                        className="option-button"
                        onClick={() => onAnswer(index)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default QuizCard;
