import React from 'react';
import styles from '../index.less';

interface Props {
  message: string;
  isGameOver: boolean;
}

/**
 * Hiển thị kết quả đoán
 */
const GuessResult: React.FC<Props> = ({ message, isGameOver }) => {
  const isSuccess = message.includes('Chúc mừng');
  const isError = message.includes('quá') || message.includes('hết lượt');

  return (
    <div className={`${styles.resultSection} ${isSuccess ? styles.success : isError ? styles.error : ''}`}>
      {message}
    </div>
  );
};

export default GuessResult;
