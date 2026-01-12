import React, { useState } from 'react';
import QuizCard from './components/QuizCard';
import ScoreBoard from './components/ScoreBoard';
import questionsData from './data/questions.json';

function App() {
  const [gameState, setGameState] = useState('start'); // start, quiz, result
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [filteredQuestions, setFilteredQuestions] = useState([]);

  // Get unique themes
  const themes = [...new Set(questionsData.map(q => q.theme))];

  // Fisher-Yates Shuffle
  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const startQuiz = (category) => {
    const categoryQuestions = questionsData.filter(q => q.theme === category);

    // Shuffle and pick 20
    const shuffled = shuffleArray(categoryQuestions);
    const selectedQuestion = shuffled.slice(0, 20);

    setFilteredQuestions(selectedQuestion);
    setSelectedCategory(category);
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
  };

  const restartQuiz = () => {
    // Restart with same category, new shuffle
    startQuiz(selectedCategory);
  };

  const goHome = () => {
    setGameState('start');
    setSelectedCategory(null);
    setFilteredQuestions([]);
    setUserAnswers([]);
    setScore(0);
  };

  const handleAnswer = (selectedOptionIndex) => {
    const currentQuestion = filteredQuestions[currentQuestionIndex];
    if (selectedOptionIndex === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    // Track user answer
    setUserAnswers([...userAnswers, selectedOptionIndex]);

    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < filteredQuestions.length) {
      setCurrentQuestionIndex(nextQuestion);
    } else {
      setGameState('result');
    }
  };

  return (
    <div className="app-container">
      {gameState === 'start' && (
        <div className="start-screen">
          <h1>⚡ Data Science Quiz</h1>
          <p>Choisissez un thème pour commencer votre entraînement.</p>

          <div className="theme-grid">
            {themes.map(theme => (
              <button key={theme} className="theme-card" onClick={() => startQuiz(theme)}>
                <span className="theme-title">{theme}</span>
                <span className="theme-count">
                  {questionsData.filter(q => q.theme === theme).length} Questions
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {gameState === 'quiz' && (
        <QuizCard
          question={filteredQuestions[currentQuestionIndex]}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={filteredQuestions.length}
          onAnswer={handleAnswer}
        />
      )}

      {gameState === 'result' && (
        <ScoreBoard
          score={score}
          totalQuestions={filteredQuestions.length}
          userAnswers={userAnswers}
          questions={filteredQuestions}
          onRestart={restartQuiz}
          onHome={goHome}
        />
      )}
    </div>
  );
}

export default App;
