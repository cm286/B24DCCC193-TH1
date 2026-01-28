import React, { useState } from 'react';
import { Todo } from '../index';
import styles from '../index.less';

interface Props {
  todo: Todo;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}

const TodoItem: React.FC<Props> = ({ todo, onDelete, onEdit }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [value, setValue] = useState(todo.title);

  const handleSave = () => {
    if (value.trim()) {
      onEdit(todo.id, value);
      setIsEdit(false);
    }
  };

  return (
    <li>
      <div className={`${styles.todoContent} ${isEdit ? styles.editMode : ''}`}>
        {isEdit ? (
          <input
            autoFocus
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSave();
              }
            }}
          />
        ) : (
          <span>✓ {todo.title}</span>
        )}
      </div>
      <div className={styles.todoActions}>
        {isEdit ? (
          <button
            className={styles.saveBtn}
            onClick={handleSave}
          >
            💾 Lưu
          </button>
        ) : (
          <button
            className={styles.editBtn}
            onClick={() => setIsEdit(true)}
          >
            ✏️ Sửa
          </button>
        )}
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(todo.id)}
        >
          🗑️ Xóa
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
