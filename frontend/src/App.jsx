import { useEffect, useState } from 'react';
import TodoItem from './components/TodoItem.jsx';
import './App.css';

const STORAGE_KEY = 'react-todo-sample-items';

const DEFAULT_TODOS = [
  { id: 1, text: 'Learn React hooks and state', completed: true },
  { id: 2, text: 'Build a sample To-Do app', completed: false },
  { id: 3, text: 'Customize styles and add new features', completed: false },
];

function loadInitialTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_TODOS;
  } catch {
    return DEFAULT_TODOS;
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadInitialTodos);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setTodos((prev) => [
      { id: Date.now(), text: trimmed, completed: false },
      ...prev,
    ]);
    setInput('');
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function handleEdit(id, newText) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function handleClearCompleted() {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <main className="app-card">
      <header className="app-header">
        <h1>To-Do List</h1>
        <p>Add, edit, filter, and persist tasks in localStorage.</p>
      </header>

      <form className="todo-form" onSubmit={handleAdd}>
        <input
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!input.trim()}
        >
          Add
        </button>
      </form>

      <div className="toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
          {['all', 'active', 'completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              className={`btn filter-btn ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab[0].toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <span className="todo-count">
          {activeCount} {activeCount === 1 ? 'item' : 'items'} left
        </span>
      </div>

      {filteredTodos.length === 0 ? (
        <p className="empty-state">No tasks to show in this view.</p>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </ul>
      )}

      {completedCount > 0 && (
        <div className="footer-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleClearCompleted}
          >
            Clear completed ({completedCount})
          </button>
        </div>
      )}
    </main>
  );
}
