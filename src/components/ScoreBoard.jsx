import React from 'react';

function ScoreBoard({ score, totalQuestions, userAnswers, questions, onRestart }) {
    const percentage = Math.round((score / totalQuestions) * 100);

    let message = '';
    if (percentage === 100) message = 'Excellent ! 🏆';
    else if (percentage >= 70) message = 'Très bien ! 👏';
    else if (percentage >= 50) message = 'Pas mal ! 👍';
    else message = 'Continuez à vous entraîner ! 💪';

    return (
        <div className="scoreboard">
            <h2>Résultats</h2>
            <div className="score-circle">
                <span className="score-number">{score}</span>
                <span className="score-total">/ {totalQuestions}</span>
            </div>
            <p className="score-message">{message}</p>

            <div className="recap-section">
                <h3>Récapitulatif</h3>
                {questions.map((q, index) => {
                    const userAnswer = userAnswers[index];
                    const isCorrect = userAnswer === q.correctAnswer;

                    return (
                        <div key={q.id} className={`recap-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                            <div className="recap-header">
                                <span className="recap-number">#{index + 1}</span>
                                <span className="recap-question">{q.question}</span>
                            </div>

                            <div className="recap-answers">
                                <div className="answer-row">
                                    <span className="label">Votre réponse:</span>
                                    <span className={`value ${isCorrect ? 'text-success' : 'text-error'}`}>
                                        {q.options[userAnswer]}
                                    </span>
                                </div>
                                {!isCorrect && (
                                    <div className="answer-row">
                                        <span className="label">Réponse correcte:</span>
                                        <span className="value text-success">
                                            {q.options[q.correctAnswer]}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="explanation">
                                <strong>Explication:</strong> {q.explanation}
                            </div>
                        </div>
                    );
                })}
            </div>

            <button className="restart-button" onClick={onRestart}>
                Recommencer
            </button>
        </div>
    );
}

export default ScoreBoard;
