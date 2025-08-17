import { create } from 'zustand';
import { GameState, MultiplicationQuestion, WrongAnswer, Difficulty } from '@/types/game';
import { generateQuestion, initializeQuestionPool } from '@/lib/questions';

interface GameStore extends GameState {
  // アクション
  startGame: (difficulty: Difficulty) => void;
  answerQuestion: (selectedAnswer: number) => void;
  nextQuestion: () => void;
  endGame: () => void;
  resetGame: () => void;
  quitGame: () => void;
  showCredits: () => void;
  showTutorial: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  // 初期状態
  currentScreen: 'title',
  difficulty: 'beginner',
  score: 0,
  currentQuestion: null,
  questionsAnswered: 0,
  correctAnswers: 0,
  maxQuestions: 5,
  gameActive: false,
  wrongAnswers: [],
  gameStartTime: 0,
  totalGameTime: 0,

  // ゲーム開始
  startGame: (difficulty) => {
    const now = Date.now();
    // 問題プールを初期化（10問生成）
    initializeQuestionPool(difficulty);
    
    set({
      currentScreen: 'game',
      difficulty,
      score: 0,
      questionsAnswered: 0,
      correctAnswers: 0,
      currentQuestion: generateQuestion(difficulty),
      gameActive: true,
      wrongAnswers: [],
      gameStartTime: now,
      totalGameTime: 0,
      maxQuestions: 5,
    });
  },

  // 問題に回答
  answerQuestion: (selectedAnswer) => {
    const { currentQuestion } = get();
    if (!currentQuestion) return;

    const isCorrect = selectedAnswer === currentQuestion.answer;
    
    if (isCorrect) {
      // 正解時の処理 - 10点獲得
      set((state) => ({
        score: state.score + 10,
        correctAnswers: state.correctAnswers + 1,
        questionsAnswered: state.questionsAnswered + 1,
      }));
    } else {
      // 不正解時の処理
      set((state) => ({
        questionsAnswered: state.questionsAnswered + 1,
        wrongAnswers: [
          ...state.wrongAnswers,
          {
            question: currentQuestion,
            selectedAnswer,
            correctAnswer: currentQuestion.answer,
          }
        ],
      }));
    }
    
    // 0.5秒後に次の問題または終了判定
    setTimeout(() => {
      if (get().questionsAnswered >= get().maxQuestions) {
        get().endGame();
      } else {
        get().nextQuestion();
      }
    }, 500);
  },

  // 次の問題へ
  nextQuestion: () => {
    const { difficulty } = get();
    set({
      currentQuestion: generateQuestion(difficulty),
    });
  },

  // ゲーム終了
  endGame: () => {
    const { gameStartTime } = get();
    const totalTime = Math.round((Date.now() - gameStartTime) / 1000);
    set({
      currentScreen: 'result',
      gameActive: false,
      totalGameTime: totalTime,
    });
  },

  // ゲーム終了（途中退出）
  quitGame: () => {
    const { gameStartTime } = get();
    const totalTime = Math.round((Date.now() - gameStartTime) / 1000);
    set({
      currentScreen: 'result',
      gameActive: false,
      totalGameTime: totalTime,
    });
  },

  // ゲームリセット
  resetGame: () => {
    set({
      currentScreen: 'title',
      score: 0,
      currentQuestion: null,
      questionsAnswered: 0,
      correctAnswers: 0,
      gameActive: false,
      wrongAnswers: [],
      gameStartTime: 0,
      totalGameTime: 0,
      maxQuestions: 5,
    });
  },

  // クレジットページ表示
  showCredits: () => {
    set({ currentScreen: 'credits' });
  },

  // チュートリアル表示
  showTutorial: () => {
    set({ currentScreen: 'tutorial' });
  },
}));