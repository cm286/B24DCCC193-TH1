import React, { useEffect, useState } from 'react';
import GuessInput from './components/GuessInput';
import GuessResult from './components/GuessResult';
import styles from './index.less';

/**
 * Trang chính của game đoán số
 */
const GuessNumber: React.FC = () => {
  const [target, setTarget] = useState<number>(0);
  const [message, setMessage] = useState<string>('');
  const [turns, setTurns] = useState<number>(10);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  // Sinh số ngẫu nhiên khi bắt đầu game
  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setTurns(10);
    setMessage('');
    setIsGameOver(false);
  };

  const handleGuess = (value: number) => {
    if (isGameOver) return;

    const newTurns = turns - 1;
    setTurns(newTurns);

    if (value < target) {
      setMessage('Bạn đoán quá thấp!');
    } else if (value > target) {
      setMessage('Bạn đoán quá cao!');
    } else {
      setMessage('🎉 Chúc mừng! Bạn đã đoán đúng!');
      setIsGameOver(true);
      return;
    }

    if (newTurns === 0) {
      setMessage(`❌ Bạn đã hết lượt! Số đúng là ${target}`);
      setIsGameOver(true);
    }
  };

  return (
    <div className={styles.guessNumberContainer}>
      <h2>🎯 Trò chơi đoán số</h2>
      <div className={`${styles.turnsInfo} ${turns <= 3 ? styles.danger : ''}`}>
        Số lượt còn lại: <strong>{turns}</strong>
      </div>

      <GuessInput onGuess={handleGuess} disabled={isGameOver} />
      <GuessResult message={message} isGameOver={isGameOver} />

      {isGameOver && (
        <button className={styles.resetButton} onClick={resetGame}>
          🔄 Chơi lại
        </button>
      )}
    </div>
  );
};

export default GuessNumber;
