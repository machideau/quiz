import { useState, useEffect, useCallback } from 'react';
import questionsData from '../data/questions.json';
import { Question, GameState, QuizState } from '../types/quiz';

const TIME_PER_QUESTION = 30; // seconds

export const useQuizEngine = () => {
  const [state, setState] = useState<QuizState>({
    gameState: 'start',
    currentQuestionIndex: 0,
    score: 0,
    userAnswers: [],
    selectedCategory: null,
    filteredQuestions: [],
    timeLeft: TIME_PER_QUESTION,
  });

  const [bestScores, setBestScores] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('quizBestScores');
    return saved ? JSON.parse(saved) : {};
  });

  // Get unique themes
  const themes = [...new Set((questionsData as Question[]).map((q) => q.theme))];

  // Fisher-Yates Shuffle
  const shuffleArray = (array: Question[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const startQuiz = useCallback((category: string) => {
    const categoryQuestions = (questionsData as Question[]).filter((q) => q.theme === category);
    
    // Shuffle and pick 20 (or less if not enough questions)
    const shuffled = shuffleArray(categoryQuestions);
    const selectedQuestion = shuffled.slice(0, 20);

    setState({
      gameState: 'quiz',
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: [],
      selectedCategory: category,
      filteredQuestions: selectedQuestion,
      timeLeft: TIME_PER_QUESTION,
    });
  }, []);

  const handleAnswer = useCallback((selectedOptionIndex: number) => {
    setState((prevState) => {
      const currentQuestion = prevState.filteredQuestions[prevState.currentQuestionIndex];
      const isCorrect = selectedOptionIndex === currentQuestion.correctAnswer;
      
      const newScore = isCorrect ? prevState.score + 1 : prevState.score;
      const newUserAnswers = [...prevState.userAnswers, selectedOptionIndex];
      
      const nextQuestion = prevState.currentQuestionIndex + 1;
      const isFinished = nextQuestion >= prevState.filteredQuestions.length;

      let newGameState: GameState = isFinished ? 'result' : 'quiz';

      if (isFinished && prevState.selectedCategory) {
         // Update best score
         const currentBest = bestScores[prevState.selectedCategory] || 0;
         if (newScore > currentBest) {
            const newBestScores = { ...bestScores, [prevState.selectedCategory]: newScore };
            setBestScores(newBestScores);
            localStorage.setItem('quizBestScores', JSON.stringify(newBestScores));
         }
      }

      return {
        ...prevState,
        score: newScore,
        userAnswers: newUserAnswers,
        currentQuestionIndex: isFinished ? prevState.currentQuestionIndex : nextQuestion,
        gameState: newGameState,
        timeLeft: TIME_PER_QUESTION, // Reset timer for next question
      };
    });
  }, [bestScores]);

  // Handle timer
  useEffect(() => {
    if (state.gameState !== 'quiz') return;

    const timer = setInterval(() => {
      setState((prevState) => {
        if (prevState.timeLeft <= 1) {
          // Time is up, simulate a wrong answer (index -1)
          handleAnswer(-1);
          return prevState; // handleAnswer updates the state
        }
        return { ...prevState, timeLeft: prevState.timeLeft - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.gameState, state.currentQuestionIndex, handleAnswer]);

  const restartQuiz = useCallback(() => {
    if (state.selectedCategory) {
      startQuiz(state.selectedCategory);
    }
  }, [state.selectedCategory, startQuiz]);

  const goHome = useCallback(() => {
    setState({
      gameState: 'start',
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: [],
      selectedCategory: null,
      filteredQuestions: [],
      timeLeft: TIME_PER_QUESTION,
    });
  }, []);

  return {
    state,
    themes,
    bestScores,
    startQuiz,
    handleAnswer,
    restartQuiz,
    goHome,
  };
};
