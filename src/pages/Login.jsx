import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    document.title = mode === 'signup' ? 'Sign Up – Roshani Technologies' : 'Sign In – Roshani Technologies';
  }, [mode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'signup' && name.trim().length < 2) {
      setStatus('Please enter your full name.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setStatus('Password must be at least 6 characters.');
      return;
    }
    setStatus('Authentication requires connecting the live /api/auth backend service.');
  };

  return (
    <div id="gate" className="auth-screen open is-page-open" role="dialog" aria-modal="true" aria-label="Roshani Technologies Sign In">
      <div className="auth-left">
        <p className="auth-left-eyebrow">Roshani Technologies Pvt. Ltd. · Vadodara</p>
        <h1>Engineering Ideas Into Reality.</h1>
        <p>Sign in to access your training dashboard, submit technical articles or manage your profile.</p>
      </div>

      <div className="auth-right">
        <Link className="auth-close" to="/" aria-label="Back to home">×</Link>
        <form className="auth-card" noValidate onSubmit={handleSubmit}>
          <h2>{mode === 'signup' ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="auth-sub">
            {mode === 'signup'
              ? 'Join Roshani Technologies to track courses and articles.'
              : 'Sign in with your Roshani Technologies account.'}
          </p>

          {mode === 'signup' && (
            <div className="auth-field">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="auth-pass">Password</label>
            <input
              id="auth-pass"
              type="password"
              placeholder="Enter your password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {status && (
            <p className="auth-err" role="alert" style={{ color: '#a34830', fontSize: '0.88rem', margin: '8px 0' }}>
              {status}
            </p>
          )}

          <button type="submit" className="btn p" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
            {mode === 'signup' ? 'Create Account' : 'Sign In'}
          </button>

          <p className="auth-switch" style={{ marginTop: '16px', textAlign: 'center', fontSize: '0.9rem' }}>
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 0, color: 'var(--or)', fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => {
                    setMode('login');
                    setStatus('');
                  }}
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 0, color: 'var(--or)', fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => {
                    setMode('signup');
                    setStatus('');
                  }}
                >
                  Sign Up
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
