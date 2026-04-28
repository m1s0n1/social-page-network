// src/components/Auth/LoginForm.jsx
// Handles user login. Uses controlled inputs and local error state.

import React, { useState } from 'react';
import { signIn } from '../../services/authService';

const LoginForm = ({ onSwitch }) => {
  // Controlled form state — React owns the input values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default browser form submission
    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
      // No need to redirect manually — useAuth hook detects the session change
      // and the ProtectedRoute will render the app automatically
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-logo">✦</div>
          <h1>Snapgram</h1>
          <p>Welcome back. Sign in to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="auth-switch">
          Don't have an account?
          <button onClick={onSwitch}>Sign up</button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;