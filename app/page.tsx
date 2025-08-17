'use client';

import { useGameStore } from '@/store/gameStore';
import { Button } from '@/components/ui/Button';
import { TileVisualizer } from '@/components/game/TileVisualizer';
import { getDifficultyLabel } from '@/lib/questions';
import { useState, useEffect } from 'react';
import { audioManager } from '@/lib/audio';

export default function Home() {
  const { currentScreen } = useGameStore();

  if (currentScreen === 'title') {
    return <TitleScreen />;
  } else if (currentScreen === 'levelSelect') {
    return <LevelSelectScreen />;
  } else if (currentScreen === 'tutorial') {
    return <TutorialScreen />;
  } else if (currentScreen === 'game') {
    return <GameScreen />;
  } else if (currentScreen === 'result') {
    return <ResultScreen />;
  } else if (currentScreen === 'credits') {
    return <CreditsScreen />;
  }

  return <TitleScreen />;
}

function TitleScreen() {
  const { showCredits } = useGameStore();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* 背景のグリッドアニメーション */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-grid-pattern animate-grid-move"></div>
      </div>
      
      <div className="text-center bg-white p-12 rounded-2xl shadow-2xl max-w-2xl animate-fade-in relative z-10">
        
        <h1 className="text-6xl font-bold mb-8 text-blue-900">
          <ruby>掛<rt>か</rt></ruby>け<ruby>算<rt>ざん</rt></ruby>クリエイター
        </h1>
        
        <p className="text-xl text-blue-800 mb-12">
          タイルを<ruby>並<rt>なら</rt></ruby>べて、<ruby>数<rt>かず</rt></ruby>の<ruby>世界<rt>せかい</rt></ruby>を<ruby>組<rt>く</rt></ruby>み<ruby>立<rt>た</rt></ruby>てよう
        </p>

        <div className="space-y-4">
          <Button
            variant="primary"
            size="large"
            onClick={() => useGameStore.setState({ currentScreen: 'levelSelect' })}
          >
            はじめる
          </Button>
          
          <div>
            <Button
              variant="secondary"
              onClick={showCredits}
              className="text-sm"
            >
              <ruby>制作者<rt>せいさくしゃ</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LevelSelectScreen() {
  const startGame = useGameStore((state) => state.startGame);
  const showTutorial = useGameStore((state) => state.showTutorial);

  const levels: Array<{ id: 'beginner' | 'intermediate' | 'advanced' }> = [
    { id: 'beginner' },
    { id: 'intermediate' },
    { id: 'advanced' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-2xl animate-fade-in">
        <h2 className="text-4xl font-bold text-center mb-12 text-blue-900">
          レベルを<ruby>選択<rt>せんたく</rt></ruby>してください
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {levels.map((level, index) => {
            const levelInfo = getDifficultyLabel(level.id);
            return (
              <div
                key={level.id}
                className={`${levelInfo.color} rounded-xl p-6 text-white cursor-pointer hover:scale-105 transition-transform animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => startGame(level.id)}
              >
                <div className="text-5xl text-center mb-4">{levelInfo.icon}</div>
                <h3 className="text-2xl font-bold text-center mb-2">
                  <ruby>{levelInfo.title}<rt>{levelInfo.ruby}</rt></ruby>
                </h3>
                <p className="text-center text-white/90">{levelInfo.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8 space-y-4">
          <div>
            <Button
              variant="primary"
              size="large"
              onClick={showTutorial}
              className="mr-4"
            >
              <ruby>遊<rt>あそ</rt></ruby>び<ruby>方<rt>かた</rt></ruby>
            </Button>
          </div>
          <div>
            <Button
              variant="secondary"
              onClick={() => useGameStore.setState({ currentScreen: 'title' })}
            >
              <ruby>戻<rt>もど</rt></ruby>る
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TutorialScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-2xl animate-fade-in">
        <h2 className="text-4xl font-bold text-center mb-8 text-blue-900">
          <ruby>遊<rt>あそ</rt></ruby>び<ruby>方<rt>かた</rt></ruby>
        </h2>

        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-blue-800">
              <ruby>掛<rt>か</rt></ruby>け<ruby>算<rt>ざん</rt></ruby>とは？
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              3 × 4 は、<ruby>縦<rt>たて</rt></ruby>に3個、<ruby>横<rt>よこ</rt></ruby>に4個タイルを<ruby>並<rt>なら</rt></ruby>べることだよ
            </p>
          </div>

          <div className="flex justify-center">
            <TileVisualizer multiplicand={3} multiplier={4} />
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-700 mb-8">
              タイルを<ruby>数<rt>かず</rt></ruby>えて、<ruby>正<rt>ただ</rt></ruby>しい<ruby>答<rt>こた</rt></ruby>えを<ruby>選<rt>えら</rt></ruby>んでね！
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button
            variant="primary"
            size="large"
            onClick={() => useGameStore.setState({ currentScreen: 'levelSelect' })}
          >
            わかった！
          </Button>
        </div>
      </div>
    </div>
  );
}

function GameScreen() {
  const {
    currentQuestion,
    score,
    questionsAnswered,
    correctAnswers,
    maxQuestions,
    answerQuestion,
    quitGame,
  } = useGameStore();

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedbackState, setFeedbackState] = useState<'correct' | 'incorrect' | null>(null);
  const [bgmStarted, setBgmStarted] = useState(false);

  // BGM再生開始（ゲーム開始時に一度だけ）
  useEffect(() => {
    if (!bgmStarted) {
      // ユーザー操作後にBGMを開始（ブラウザの自動再生ポリシー対応）
      const startBGM = () => {
        audioManager.playBGM();
        setBgmStarted(true);
        // イベントリスナーを削除
        document.removeEventListener('click', startBGM);
        document.removeEventListener('keydown', startBGM);
      };
      
      document.addEventListener('click', startBGM);
      document.addEventListener('keydown', startBGM);
      
      return () => {
        document.removeEventListener('click', startBGM);
        document.removeEventListener('keydown', startBGM);
      };
    }
  }, [bgmStarted]);

  // ゲーム終了時にBGM停止
  useEffect(() => {
    return () => {
      audioManager.stopBGM();
    };
  }, []);

  const handleAnswerSelect = (answer: number) => {
    if (feedbackState) return; // フィードバック中は選択不可
    
    setSelectedIndex(answer);
    const isCorrect = answer === currentQuestion?.answer;
    
    // 音響効果を再生
    audioManager.playClickSound();
    
    if (isCorrect) {
      setFeedbackState('correct');
      audioManager.playCorrectSound();
    } else {
      setFeedbackState('incorrect');
      audioManager.playIncorrectSound();
    }
    
    answerQuestion(answer);
    
    // フィードバック表示後リセット
    setTimeout(() => {
      setSelectedIndex(null);
      setFeedbackState(null);
    }, 1000);
  };

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex justify-between items-center">
              <div className="text-center">
                <p className="text-blue-700 text-sm font-semibold mb-1">
                  <ruby>得点<rt>とくてん</rt></ruby>
                </p>
                <p className="text-2xl font-bold text-blue-600">{score}</p>
              </div>
              
              <div className="text-center">
                <p className="text-blue-700 text-sm font-semibold mb-1">
                  <ruby>問題<rt>もんだい</rt></ruby>
                </p>
                <p className="text-2xl font-bold text-purple-600">
                  {questionsAnswered} / {maxQuestions}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-blue-700 text-sm font-semibold mb-1">
                  <ruby>正解<rt>せいかい</rt></ruby>
                </p>
                <p className="text-2xl font-bold text-green-600">{correctAnswers}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 問題文 */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white px-8 py-4 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold text-blue-900">
              {currentQuestion.textWithRuby ? (
                <span dangerouslySetInnerHTML={{ __html: currentQuestion.textWithRuby }} />
              ) : (
                `${currentQuestion.multiplicand} × ${currentQuestion.multiplier} = ?`
              )}
            </h2>
          </div>
        </div>

        {/* タイル表示 */}
        <div className="flex justify-center mb-8">
          <TileVisualizer 
            multiplicand={currentQuestion.multiplicand} 
            multiplier={currentQuestion.multiplier} 
          />
        </div>

        {/* 回答選択肢 */}
        <div className="flex justify-center gap-4 mb-8">
          {currentQuestion.options.map((option) => (
            <Button
              key={option}
              variant={
                feedbackState === 'correct' && option === currentQuestion.answer
                  ? 'correct'
                  : feedbackState === 'incorrect' && selectedIndex === option
                  ? 'incorrect'
                  : 'primary'
              }
              size="large"
              onClick={() => handleAnswerSelect(option)}
              disabled={feedbackState !== null}
              className="min-w-[80px]"
            >
              {option}
            </Button>
          ))}
        </div>

        {/* 下部コントロール */}
        <div className="flex justify-center">
          <Button
            variant="secondary"
            onClick={quitGame}
          >
            ゲーム<ruby>終了<rt>しゅうりょう</rt></ruby>
          </Button>
        </div>
      </div>
    </div>
  );
}

function ResultScreen() {
  const {
    score,
    questionsAnswered,
    correctAnswers,
    wrongAnswers,
    totalGameTime,
    resetGame,
  } = useGameStore();

  const accuracy = questionsAnswered > 0
    ? Math.round((correctAnswers / questionsAnswered) * 100)
    : 0;

  // ゲーム完了音を再生（一度だけ）
  useEffect(() => {
    audioManager.playGameCompleteSound();
    
    // 30点以上の場合は「よくできたね」音声を再生
    if (score >= 30) {
      // ファンファーレの後に音声を再生
      setTimeout(() => {
        audioManager.playGoodJobSound();
      }, 1500); // 1.5秒後に再生
    }
  }, [score]);

  const getMessage = () => {
    if (questionsAnswered === 0) {
      return 'ゲームを途中で終了しました。';
    }
    
    if (correctAnswers === 0) {
      return 'もう一度挑戦してみよう！';
    }
    
    if (accuracy >= 90) return '素晴らしい成績です！';
    if (accuracy >= 70) return 'よくできました！';
    if (accuracy >= 50) return 'がんばりました！';
    return 'もう一度挑戦してみよう！';
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-8 text-blue-900">
            ゲーム<ruby>終了<rt>しゅうりょう</rt></ruby>
          </h2>

          <div className="space-y-6 mb-8">
            <div>
              <p className="text-blue-700 mb-2 text-lg font-semibold">
                <ruby>最終<rt>さいしゅう</rt></ruby><ruby>得点<rt>とくてん</rt></ruby>
              </p>
              <p className="text-5xl font-bold text-blue-600">{score}</p>
            </div>

            <div>
              <p className="text-blue-700 mb-2 text-lg font-semibold">
                <ruby>正解数<rt>せいかいすう</rt></ruby>
              </p>
              <p className="text-3xl font-bold text-green-600">
                {questionsAnswered > 0 ? `${correctAnswers} / ${questionsAnswered}` : '0 / 0'}
              </p>
            </div>

            <div>
              <p className="text-blue-700 mb-2 text-lg font-semibold">
                <ruby>正答率<rt>せいとうりつ</rt></ruby>
              </p>
              <p className="text-3xl font-bold text-purple-600">
                {questionsAnswered > 0 ? `${accuracy}%` : '-'}
              </p>
            </div>

            <div>
              <p className="text-blue-700 mb-2 text-lg font-semibold">
                <ruby>総<rt>そう</rt></ruby><ruby>時間<rt>じかん</rt></ruby>
              </p>
              <p className="text-3xl font-bold text-orange-600">{totalGameTime}秒</p>
            </div>
          </div>

          <p className="text-2xl font-bold text-blue-800 mb-8">
            {getMessage()}
          </p>

          <div className="flex gap-4 justify-center">
            <Button
              variant="primary"
              size="large"
              onClick={() => useGameStore.setState({ currentScreen: 'levelSelect' })}
            >
              もう<ruby>一回<rt>いっかい</rt></ruby>
            </Button>
            
            <Button
              variant="secondary"
              size="large"
              onClick={resetGame}
            >
              タイトルへ
            </Button>
          </div>
        </div>

        {/* 間違えた問題の振り返り */}
        {wrongAnswers.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-center mb-6 text-red-600">
              <ruby>間違<rt>まちが</rt></ruby>えた<ruby>問題<rt>もんだい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>しよう
            </h3>
            
            <div className="space-y-6">
              {wrongAnswers.map((wrongAnswer, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-lg font-semibold mb-2">
                        {wrongAnswer.question.multiplicand} × {wrongAnswer.question.multiplier} = ?
                      </p>
                      <p className="text-red-600">
                        あなたの<ruby>答<rt>こた</rt></ruby>え: {wrongAnswer.selectedAnswer}
                      </p>
                      <p className="text-green-600">
                        <ruby>正<rt>ただ</rt></ruby>しい<ruby>答<rt>こた</rt></ruby>え: {wrongAnswer.correctAnswer}
                      </p>
                    </div>
                    
                    <div className="flex justify-center flex-col items-center">
                      <TileVisualizer 
                        multiplicand={wrongAnswer.question.multiplicand} 
                        multiplier={wrongAnswer.question.multiplier}
                        className="scale-75"
                        showTileNumbers={true}
                      />
                      <div className="mt-4 text-center">
                        <p className="text-lg text-blue-700 font-semibold">
                          <ruby>縦<rt>たて</rt></ruby>{wrongAnswer.question.multiplicand}<ruby>個<rt>こ</rt></ruby> × <ruby>横<rt>よこ</rt></ruby>{wrongAnswer.question.multiplier}<ruby>個<rt>こ</rt></ruby> = <span className="text-blue-900 font-bold">{wrongAnswer.question.answer}<ruby>個<rt>こ</rt></ruby></span>
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                          タイルの<ruby>番号<rt>ばんごう</rt></ruby>を<ruby>数<rt>かぞ</rt></ruby>えて<ruby>確認<rt>かくにん</rt></ruby>してみよう！
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CreditsScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 animate-fade-in">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-800 mb-2">
            <ruby>制作者<rt>せいさくしゃ</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded"></div>
        </div>

        {/* メインコンテンツ */}
        <div className="space-y-8">
          {/* 制作者クレジット */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-center text-blue-800 mb-4">
              <ruby>制作<rt>せいさく</rt></ruby>・<ruby>開発<rt>かいはつ</rt></ruby>
            </h2>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-700 mb-2">
                ZEAL BOOT CAMP
              </div>
              <p className="text-gray-600">
                プログラミング<ruby>教育<rt>きょういく</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じて、<ruby>子<rt>こ</rt></ruby>どもたちの<ruby>学習<rt>がくしゅう</rt></ruby>を<ruby>支援<rt>しえん</rt></ruby>しています
              </p>
            </div>
          </div>

          {/* 技術情報 */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-center text-green-800 mb-4">
              <ruby>技術<rt>ぎじゅつ</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                  <ruby>使用<rt>しよう</rt></ruby><ruby>技術<rt>ぎじゅつ</rt></ruby>
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    React 19 (JavaScript<ruby>フレームワーク<rt>フレームワーク</rt></ruby>)
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Next.js 15 (Web<ruby>フレームワーク<rt>フレームワーク</rt></ruby>)
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    TypeScript (<ruby>型<rt>かた</rt></ruby><ruby>安全<rt>あんぜん</rt></ruby>)
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                    Tailwind CSS (スタイリング)
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                    Zustand (<ruby>状態<rt>じょうたい</rt></ruby><ruby>管理<rt>かんり</rt></ruby>)
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                  <ruby>実装<rt>じっそう</rt></ruby><ruby>機能<rt>きのう</rt></ruby>
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    SVG<ruby>掛<rt>か</rt></ruby>け<ruby>算<rt>ざん</rt></ruby><ruby>視覚化<rt>しかくか</rt></ruby>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                    タイル<ruby>視覚化<rt>しかくか</rt></ruby><ruby>機能<rt>きのう</rt></ruby>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    <ruby>間違<rt>まちが</rt></ruby>い<ruby>復習<rt>ふくしゅう</rt></ruby><ruby>機能<rt>きのう</rt></ruby>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
                    レスポンシブ<ruby>対応<rt>たいおう</rt></ruby>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                    <ruby>段階的<rt>だんかいてき</rt></ruby><ruby>難易度<rt>なんいど</rt></ruby><ruby>設定<rt>せってい</rt></ruby>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 運用方針 */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-center text-orange-800 mb-4">
              <ruby>運用<rt>うんよう</rt></ruby><ruby>方針<rt>ほうしん</rt></ruby>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-2">💝</div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  <ruby>完全<rt>かんぜん</rt></ruby><ruby>無料<rt>むりょう</rt></ruby>
                </h3>
                <p className="text-gray-600 text-sm">
                  すべての<ruby>機能<rt>きのう</rt></ruby>を<ruby>無料<rt>むりょう</rt></ruby>で<ruby>提供<rt>ていきょう</rt></ruby>しています
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🚫</div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  <ruby>広告<rt>こうこく</rt></ruby>なし
                </h3>
                <p className="text-gray-600 text-sm">
                  <ruby>学習<rt>がくしゅう</rt></ruby>に<ruby>集中<rt>しゅうちゅう</rt></ruby>できるよう<ruby>広告<rt>こうこく</rt></ruby>は<ruby>一切<rt>いっさい</rt></ruby><ruby>表示<rt>ひょうじ</rt></ruby>しません
                </p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <div className="bg-white p-4 rounded-lg border-2 border-orange-200">
                <p className="text-gray-700">
                  <strong><ruby>目的<rt>もくてき</rt></ruby>:</strong> <ruby>子<rt>こ</rt></ruby>どもたちが<ruby>楽<rt>たの</rt></ruby>しく<ruby>掛<rt>か</rt></ruby>け<ruby>算<rt>ざん</rt></ruby>を<ruby>学<rt>まな</rt></ruby>べる<ruby>環境<rt>かんきょう</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>すること
                </p>
              </div>
            </div>
          </div>

          {/* 音響技術情報 */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-center text-indigo-800 mb-4">
              <ruby>音響<rt>おんきょう</rt></ruby><ruby>技術<rt>ぎじゅつ</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                  <ruby>音響<rt>おんきょう</rt></ruby><ruby>システム<rt>システム</rt></ruby>
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                    Web Audio API (<ruby>音響<rt>おんきょう</rt></ruby><ruby>生成<rt>せいせい</rt></ruby>)
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    <ruby>動的<rt>どうてき</rt></ruby><ruby>音響<rt>おんきょう</rt></ruby><ruby>合成<rt>ごうせい</rt></ruby>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    <ruby>効果音<rt>こうかおん</rt></ruby><ruby>最適化<rt>さいてきか</rt></ruby>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                  <ruby>著作権<rt>ちょさくけん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    <ruby>自作<rt>じさく</rt></ruby><ruby>音響<rt>おんきょう</rt></ruby><ruby>エフェクト<rt>エフェクト</rt></ruby>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    <ruby>著作権<rt>ちょさくけん</rt></ruby><ruby>フリー<rt>フリー</rt></ruby><ruby>素材<rt>そざい</rt></ruby>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                    <ruby>商用<rt>しょうよう</rt></ruby><ruby>利用<rt>りよう</rt></ruby><ruby>可能<rt>かのう</rt></ruby>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* デプロイメント情報 */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
              <ruby>配信<rt>はいしん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>
            </h2>
            <div className="text-center">
              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Version 1.0.0
                </span>
              </div>
              <p className="text-gray-600 mb-2">
                Vercel <ruby>静的<rt>せいてき</rt></ruby>サイト<ruby>生成<rt>せいせい</rt></ruby> (SSG) による<ruby>高速<rt>こうそく</rt></ruby><ruby>配信<rt>はいしん</rt></ruby>
              </p>
              <p className="text-sm text-gray-500">
                <ruby>世界中<rt>せかいじゅう</rt></ruby>どこからでも<ruby>高速<rt>こうそく</rt></ruby>アクセス<ruby>可能<rt>かのう</rt></ruby>
              </p>
            </div>
          </div>
        </div>

        {/* 戻るボタン */}
        <div className="text-center mt-8">
          <Button
            variant="primary"
            size="large"
            onClick={() => useGameStore.setState({ currentScreen: 'title' })}
          >
            タイトル<ruby>画面<rt>がめん</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>る
          </Button>
        </div>
      </div>
    </div>
  );
}