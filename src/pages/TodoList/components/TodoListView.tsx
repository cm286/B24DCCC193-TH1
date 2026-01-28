import React from 'react';
import { Todo } from '../index';
import TodoItem from './TodoItem';
import styles from '../index.less';

interface Props {
  todos: Todo[];
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}

const TodoListView: React.FC<Props> = ({ todos, onDelete, onEdit }) => {
  return (
    <ul className={styles.todoList}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
};

export default TodoListView;
