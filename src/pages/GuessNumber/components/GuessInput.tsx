import React, { useState } from 'react';
import styles from '../index.less';

interface Props {
  onGuess: (value: number) => void;
  disabled: boolean;
}

/**
 * Component nhập số dự đoán
 */
const GuessInput: React.FC<Props> = ({ onGuess, disabled }) => {
  const [value, setValue] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Chỉ cho phép nhập số
    if (inputValue && !/^\d+$/.test(inputValue)) {
      setError('❌ Chỉ được nhập số!');
      return;
    }

    setError('');
    setValue(inputValue);
  };

  const handleGuess = () => {
    if (!value) {
      setError('❌ Vui lòng nhập số!');
      return;
    }

    const num = parseInt(value, 10);

    // Kiểm tra range 1-100
    if (num < 1 || num > 100) {
      setError('❌ Số phải từ 1 đến 100!');
      return;
    }

    setError('');
    onGuess(num);
    setValue('');
  };

  return (
    <>
      <div className={styles.inputSection}>
        <input
          type="text"
          disabled={disabled}
          placeholder="Nhập số từ 1-100..."
          value={value}
          onChange={handleInputChange}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleGuess();
            }
          }}
        />
        <button disabled={disabled} onClick={handleGuess}>
          Đoán
        </button>
      </div>
      {error && <div style={{ color: '#ff6b6b', textAlign: 'center', marginTop: '10px', fontWeight: 'bold' }}>
        {error}
      </div>}
    </>
  );
};

export default GuessInput;
