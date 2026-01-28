import React, { useEffect, useState } from 'react';
import TodoInput from './components/TodoInput';
import TodoListView from './components/TodoListView';
import styles from './index.less';

export interface Todo {
  id: number;
  title: string;
}

const STORAGE_KEY = 'todo_list';

/**
 * Trang TodoList
 */
const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load todo từ localStorage
  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) setTodos(JSON.parse(data));
  }, []);

  // Lưu todo vào localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    setTodos([...todos, { id: Date.now(), title }]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id: number, title: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, title } : todo
      )
    );
  };

  return (
    <div className={styles.todoListContainer}>
      <h2>📝 Todo List</h2>
      <TodoInput onAdd={addTodo} />
      {todos.length > 0 ? (
        <TodoListView
          todos={todos}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      ) : (
        <div className={styles.emptyState}>
          Không có công việc nào. Hãy thêm một công việc mới!
        </div>
      )}
    </div>
  );
};

export default TodoList;
