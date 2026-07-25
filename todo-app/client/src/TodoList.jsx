import { useState, useEffect } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo } from './api';

export default function TodoList({ user, onLogout }) {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    getTodos().then(({ data }) => setTodos(data)).catch(() => {});
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const { data } = await createTodo(title);
    setTodos([data, ...todos]);
    setTitle('');
  };

  const toggle = async (todo) => {
    const { data } = await updateTodo(todo.id, { completed: !todo.completed });
    setTodos(todos.map((t) => (t.id === data.id ? data : t)));
  };

  const remove = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl font-semibold text-primary">Tasks</h1>
            <p className="text-sm text-secondary mt-0.5">{user.name}</p>
          </div>
          <button onClick={onLogout} className="text-xs text-secondary hover:text-primary transition-colors uppercase tracking-wider font-medium">
            Sign out
          </button>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-4 mb-6">
          <form onSubmit={addTodo} className="flex gap-2">
            <input
              className="flex-1 border border-border rounded px-3 py-2 text-sm text-primary placeholder-secondary/50 focus:outline-none"
              placeholder="Add a new task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <button className="bg-accent text-white text-sm font-medium px-4 py-2 rounded hover:bg-accent-hover transition-colors">
              Add
            </button>
          </form>
        </div>

        <div className="bg-surface rounded-lg shadow-card">
          {todos.length === 0 && (
            <p className="text-sm text-secondary text-center py-10">No tasks yet. Add one above.</p>
          )}

          {todos.length > 0 && (
            <ul className="divide-y divide-border">
              {todos.map((todo) => (
                <li key={todo.id} className="flex items-center gap-3 px-4 py-3 group">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggle(todo)}
                  />
                  <span
                    className={`flex-1 text-sm ${
                      todo.completed
                        ? 'line-through text-secondary/60'
                        : 'text-primary'
                    }`}
                  >
                    {todo.title}
                  </span>
                  <button
                    onClick={() => remove(todo.id)}
                    className="text-xs text-secondary opacity-0 group-hover:opacity-100 hover:text-error transition-all"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          {todos.length > 0 && (
            <div className="px-4 py-2.5 border-t border-border">
              <p className="text-xs text-secondary">
                {todos.filter((t) => t.completed).length} of {todos.length} tasks completed
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}