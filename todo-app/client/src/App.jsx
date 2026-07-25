import { useState } from 'react';
import Auth from './Auth';
import TodoList from './TodoList';

export default function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const handleAuth = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return user ? <TodoList user={user} onLogout={handleLogout} /> : <Auth onAuth={handleAuth} />;
}