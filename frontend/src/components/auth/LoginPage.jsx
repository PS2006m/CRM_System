import React, { useState } from 'react';
import { api } from '../../api';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await api.register(name, email, password);
      } else {
        await api.login(email, password);
      }
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-grid"></div>
      
      <div className="login-container">
        <div className="login-brand">
          <div className="login-logo"></div>
          <h1>CRM Suite</h1>
          <p className="login-subtitle">Structured Clarity for your business</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <h2>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="form-hint">
            {isRegister ? 'Fill in your details to get started' : 'Sign in to access your dashboard'}
          </p>

          {error && <div className="login-error">{error}</div>}

          {isRegister && (
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </div>
          )}

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@crm.com"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <span className="spinner"></span>
            ) : (
              isRegister ? 'Create Account' : 'Sign In'
            )}
          </button>

          <p className="toggle-text">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}
            <button type="button" className="toggle-btn" onClick={() => { setIsRegister(!isRegister); setError(''); }}>
              {isRegister ? 'Sign In' : 'Create Account'}
            </button>
          </p>
        </form>

        {!isRegister && (
          <div className="login-credentials-hint">
            <span>Demo credentials:</span>
            <code>admin@crm.com</code> / <code>password123</code>
          </div>
        )}

        <p className="login-footer">© 2026 CRM Suite · Structured Clarity</p>
      </div>
    </div>
  );
};

export default LoginPage;
