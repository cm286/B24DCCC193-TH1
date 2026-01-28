import React, { useState } from 'react';
import styles from '../index.less';

const TodoInput: React.FC<{ onAdd: (title: string) => void }> = ({ onAdd }) => {
  const [value, setValue] = useState('');

  return (
    <div className={styles.inputSection}>
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Nhập công việc cần làm..."
        onKeyPress={(e) => {
          if (e.key === 'Enter' && value.trim()) {
            onAdd(value);
            setValue('');
          }
        }}
      />
      <button
        onClick={() => {
          if (!value.trim()) return;
          onAdd(value);
          setValue('');
        }}
      >
        ➕ Thêm
      </button>
    </div>
  );
};

export default TodoInput;
