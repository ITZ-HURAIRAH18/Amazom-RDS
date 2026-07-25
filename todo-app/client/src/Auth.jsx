import { useState } from 'react';
import { login, register } from './api';

export default function Auth({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const fn = isLogin ? login : register;
      const body = isLogin ? { email, password } : { name, email, password };
      const { data } = await fn(body);
      localStorage.setItem('token', data.token);
      onAuth(data.user);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-surface rounded-lg shadow-card p-8">
        <h1 className="text-xl font-semibold text-primary mb-1">Welcome</h1>
        <p className="text-sm text-secondary mb-6">
          {isLogin ? 'Sign in to your account' : 'Create a new account'}
        </p>

        {error && (
          <div className="text-sm text-error bg-red-50 border border-red-100 rounded px-3 py-2 mb-4">
            {error}
          </div>
        )}

        {!isLogin && (
          <div className="mb-4">
            <label className="block text-xs font-medium text-secondary uppercase tracking-wider mb-1.5">Name</label>
            <input
              className="w-full border border-border rounded px-3 py-2 text-sm text-primary placeholder-secondary/50 focus:outline-none"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block text-xs font-medium text-secondary uppercase tracking-wider mb-1.5">Email</label>
          <input
            className="w-full border border-border rounded px-3 py-2 text-sm text-primary placeholder-secondary/50 focus:outline-none"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-xs font-medium text-secondary uppercase tracking-wider mb-1.5">Password</label>
          <input
            className="w-full border border-border rounded px-3 py-2 text-sm text-primary placeholder-secondary/50 focus:outline-none"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="w-full bg-accent text-white text-sm font-medium py-2.5 rounded hover:bg-accent-hover transition-colors">
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>

        <p className="text-xs text-secondary text-center mt-4">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button type="button" className="text-accent hover:text-accent-hover underline" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Create one' : 'Sign in'}
          </button>
        </p>
      </form>
    </div>
  );
}