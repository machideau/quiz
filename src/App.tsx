import { useState, useEffect } from 'react';
import QuizCard from './components/QuizCard';
import ScoreBoard from './components/ScoreBoard';
import { useQuizEngine } from './hooks/useQuizEngine';
import { Play, Brain, Trophy, Activity, Moon, Sun } from 'lucide-react';
import questionsData from './data/questions.json';
import { Question } from './types/quiz';

function App() {
  const { state, themes, bestScores, startQuiz, handleAnswer, restartQuiz, goHome } = useQuizEngine();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('quizTheme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('quizTheme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app-container">
      <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Background elements for glassmorphism */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="content-wrapper">
        {state.gameState === 'start' && (
          <div className="start-screen glass-panel">
            <div className="header">
              <div className="icon-container">
                <Brain className="icon-main" />
              </div>
              <h1>Data Science Quiz</h1>
              <p>Testez vos connaissances en Data, IA et Programmation.</p>
            </div>

            <div className="theme-grid">
              {themes.map(theme => {
                const totalQuestions = (questionsData as Question[]).filter(q => q.theme === theme).length;
                const bestScore = bestScores[theme];

                return (
                  <button key={theme} className="theme-card" onClick={() => startQuiz(theme)}>
                    <div className="theme-card-content">
                      <div className="theme-card-header">
                        <Activity className="theme-icon" size={24} />
                        <span className="theme-title">{theme}</span>
                      </div>
                      <div className="theme-card-stats">
                        <span className="theme-count">{totalQuestions} Questions</span>
                        {bestScore !== undefined && (
                          <span className="theme-best-score">
                            <Trophy size={14} className="trophy-icon"/> Record: {bestScore}/20
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="theme-card-hover">
                      <Play size={24} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {state.gameState === 'quiz' && (
          <QuizCard
            question={state.filteredQuestions[state.currentQuestionIndex]}
            currentQuestionIndex={state.currentQuestionIndex}
            totalQuestions={state.filteredQuestions.length}
            timeLeft={state.timeLeft}
            onAnswer={handleAnswer}
          />
        )}

        {state.gameState === 'result' && (
          <ScoreBoard
            score={state.score}
            totalQuestions={state.filteredQuestions.length}
            userAnswers={state.userAnswers}
            questions={state.filteredQuestions}
            onRestart={restartQuiz}
            onHome={goHome}
          />
        )}
      </div>
    </div>
  );
}

export default App;
