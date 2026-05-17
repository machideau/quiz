export interface Question {
  id: number;
  theme: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export type GameState = 'start' | 'quiz' | 'result';

export interface QuizState {
  gameState: GameState;
  currentQuestionIndex: number;
  score: number;
  userAnswers: number[];
  selectedCategory: string | null;
  filteredQuestions: Question[];
  timeLeft: number;
}
