import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff, Lock, User, AlertCircle } from 'lucide-react';
import Logo from '../../components/Logo';
import { useApp } from '../../context/AppContext';
import { DEMO_CREDENTIALS, verifyDemoLogin } from '../../config/demoAuth';

function GoogleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const { login, notify, completeOnboarding } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter your username and password.');
      return;
    }
    if (verifyDemoLogin(username, password)) {
      setError('');
      login(DEMO_CREDENTIALS.username);
      navigate('/home', { replace: true });
    } else {
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <main className="onb onb-login">
      <div className="onb-wave" aria-hidden="true" />
      <div className="login-top">
        <button type="button" className="round-back" aria-label="Back" onClick={() => navigate('/intro/gold')}>
          <ChevronLeft size={22} />
        </button>
      </div>
      <header className="onb-top onb-top-center">
        <Logo size="lg" />
      </header>
      <h1 className="onb-title onb-title-lg">Welcome to Jwello</h1>
      <p className="onb-text">Sign in to explore schemes, shop jewellery and invest in digital gold.</p>

      <form className="login-form" onSubmit={submit} noValidate>
        <label className={`field ${error ? 'field-error' : ''}`}>
          <User size={22} strokeWidth={1.6} />
          <input
            type="text"
            placeholder="Username"
            autoComplete="username"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(''); }}
          />
        </label>
        <label className={`field ${error ? 'field-error' : ''}`}>
          <Lock size={22} strokeWidth={1.6} />
          <input
            type={show ? 'text' : 'password'}
            placeholder="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(''); }}
          />
          <button type="button" className="field-eye" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}>
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </label>

        {error && (
          <p className="form-error" role="alert"><AlertCircle size={16} /> {error}</p>
        )}

        <button type="button" className="forgot" onClick={() => notify('Password reset is not available in the demo')}>
          Forgot password?
        </button>

        <button type="submit" className="btn btn-primary btn-block">Sign In</button>

        <div className="or-divider"><span>or</span></div>

        <button type="button" className="btn btn-google btn-block" onClick={() => notify('Google sign-in is a demo preview')}>
          <GoogleIcon /> Continue with Google
        </button>

        <p className="signup-line">
          Don&apos;t have an account?{' '}
          <button type="button" onClick={() => { completeOnboarding(); notify('Account creation is coming soon'); }}>
            Create Account
          </button>
        </p>
      </form>
    </main>
  );
}
