export type GameScreen = 'title' | 'levelSelect' | 'tutorial' | 'game' | 'result' | 'credits';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface MultiplicationQuestion {
  id: string;
  multiplicand: number; // 被乗数（かけられる数）
  multiplier: number;   // 乗数（かける数）
  answer: number;
  options: number[];
  textWithRuby?: string;
}

export interface WrongAnswer {
  question: MultiplicationQuestion;
  selectedAnswer: number;
  correctAnswer: number;
}

export interface GameState {
  currentScreen: GameScreen;
  difficulty: Difficulty;
  score: number;
  currentQuestion: MultiplicationQuestion | null;
  questionsAnswered: number;
  correctAnswers: number;
  maxQuestions: number;
  gameActive: boolean;
  wrongAnswers: WrongAnswer[];
  gameStartTime: number;
  totalGameTime: number;
}