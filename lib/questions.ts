import { MultiplicationQuestion, Difficulty } from '@/types/game';

// 問題プールを保存するための変数
let questionPool: MultiplicationQuestion[] = [];
let usedQuestionIds: Set<string> = new Set();

const generateOptions = (correctAnswer: number): number[] => {
  const options = [correctAnswer];
  
  // 正解以外の選択肢を生成（3つの選択肢）
  while (options.length < 3) {
    let option: number;
    
    // 正解の周辺の数値を生成
    const variance = Math.floor(Math.random() * 5) + 1; // 1-5の範囲
    const isHigher = Math.random() > 0.5;
    
    if (isHigher) {
      option = correctAnswer + variance;
    } else {
      option = Math.max(1, correctAnswer - variance);
    }
    
    // 重複チェック
    if (!options.includes(option)) {
      options.push(option);
    }
  }
  
  // 配列をシャッフル
  return options.sort(() => Math.random() - 0.5);
};

// 問題プールを初期化
export const initializeQuestionPool = (difficulty: Difficulty): void => {
  questionPool = [];
  usedQuestionIds.clear();
  
  // 10問の問題を生成
  for (let i = 0; i < 10; i++) {
    let multiplicand: number;
    let multiplier: number;
    
    switch (difficulty) {
      case 'beginner':
        // 初級: 1×1 ~ 4×4
        multiplicand = Math.floor(Math.random() * 4) + 1;
        multiplier = Math.floor(Math.random() * 4) + 1;
        break;
      case 'intermediate':
        // 中級: 1×1 ~ 9×9
        multiplicand = Math.floor(Math.random() * 9) + 1;
        multiplier = Math.floor(Math.random() * 9) + 1;
        break;
      case 'advanced':
        // 上級: 5×5 ~ 12×12
        multiplicand = Math.floor(Math.random() * 8) + 5;
        multiplier = Math.floor(Math.random() * 8) + 5;
        break;
      default:
        multiplicand = 2;
        multiplier = 3;
    }
    
    const answer = multiplicand * multiplier;
    const options = generateOptions(answer);
    
    questionPool.push({
      id: `${Date.now()}-${i}-${Math.random()}`,
      multiplicand,
      multiplier,
      answer,
      options,
      textWithRuby: `<ruby>${multiplicand}<rt></rt></ruby> × <ruby>${multiplier}<rt></rt></ruby> = ?`,
    });
  }
  
  // プールをシャッフル
  questionPool.sort(() => Math.random() - 0.5);
};

// プールから未使用の問題を取得
export const generateQuestion = (difficulty: Difficulty): MultiplicationQuestion => {
  // プールが空の場合は初期化
  if (questionPool.length === 0) {
    initializeQuestionPool(difficulty);
  }
  
  // 未使用の問題を探す
  const availableQuestions = questionPool.filter(q => !usedQuestionIds.has(q.id));
  
  // 未使用の問題がない場合（すべて使い切った場合）はプールをリセット
  if (availableQuestions.length === 0) {
    usedQuestionIds.clear();
    return questionPool[0];
  }
  
  // ランダムに未使用の問題を選択
  const question = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
  usedQuestionIds.add(question.id);
  
  return question;
};

export const getDifficultyLabel = (difficulty: Difficulty): { title: string; ruby: string; description: string; icon: string; color: string } => {
  switch (difficulty) {
    case 'beginner':
      return {
        title: '初級',
        ruby: 'しょきゅう',
        description: '1×1 〜 4×4 の範囲',
        icon: '🌱',
        color: 'bg-green-500'
      };
    case 'intermediate':
      return {
        title: '中級',
        ruby: 'ちゅうきゅう',
        description: '1×1 〜 9×9 の範囲',
        icon: '🌿',
        color: 'bg-blue-500'
      };
    case 'advanced':
      return {
        title: '上級',
        ruby: 'じょうきゅう',
        description: '大きな数の掛け算',
        icon: '🌳',
        color: 'bg-purple-500'
      };
    default:
      return {
        title: '初級',
        ruby: 'しょきゅう',
        description: '1×1 〜 4×4 の範囲',
        icon: '🌱',
        color: 'bg-green-500'
      };
  }
};