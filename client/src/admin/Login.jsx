import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { auth } from '../lib/api.js';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (auth.isLoggedIn()) return <Navigate to="/admin" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await auth.login(username, password);
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-abyss flex items-center justify-center p-5">
      <div className="w-full max-w-sm bg-linen rounded-3xl p-8 shadow-2xl">
        <img src="/logo.png" alt="AJ Home Spa Services" className="w-full h-auto mb-3" />
        <p className="text-sm text-stone mb-6">CMS Admin Login</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">Username</label>
            <input
              autoFocus
              className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm bg-white"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">Password</label>
            <input
              type="password"
              className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm bg-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-sm text-oxblood">{error}</p>}
          <button type="submit" disabled={loading} className="brass-btn w-full py-3 rounded-full font-semibold text-sm disabled:opacity-60">
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
