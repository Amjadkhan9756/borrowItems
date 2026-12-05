
import axios from 'axios';
import { useState, type FC, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google';
import { LockKeyhole, Mail } from 'lucide-react';

type LoginProps = {
  onAuthenticated?: (token: string) => void;
};

const inputClass =
  'h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 hover:border-teal-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/10';

type GoogleLoginButtonProps = {
  disabled: boolean;
  onAuthorizationCode: (code: string) => void;
  onError: () => void;
};

const GoogleLoginButton: FC<GoogleLoginButtonProps> = ({
  disabled,
  onAuthorizationCode,
  onError,
}) => {
  const googleLogin = useGoogleLogin({
    flow: 'auth-code',
    scope: 'openid email profile',
    onSuccess: ({ code }) => onAuthorizationCode(code),
    onError,
  });

  return (
    <button
      type="button"
      onClick={() => googleLogin()}
      disabled={disabled}
      className="auth-google-button h-12 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:opacity-60"
    >
      Continue with Google
    </button>
  );
};

const Login: FC<LoginProps> = ({ onAuthenticated }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const finishLogin = (token: string) => {
    localStorage.setItem('token', token);
    onAuthenticated?.(token);
    navigate('/home');
  };

  const handleGoogleAuthorization = async (code: string) => {
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(
        'http://localhost:3000/auth/api/google',
        { code },
        {
          headers: {
            "X-Requested-With": "XmlHttpRequest"
          }
        }
      );

      if (typeof res.data.token !== 'string') {
        throw new Error('The server did not return an authentication token.');
      }

      finishLogin(res.data.token);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;

      setError(message ?? 'Unable to sign in with Google.');
    } finally {
      setLoading(false);
    }
  };

  const formHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(
        'http://localhost:3000/auth/api/login',
        { email: email.trim(), password }
      );

      if (typeof res.data.token !== 'string') {
        throw new Error('The server did not return an authentication token.');
      }

      finishLogin(res.data.token);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;

      setError(message ?? 'Unable to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page auth-login relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-emerald-50 px-4 py-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />

      <form
        onSubmit={formHandler}
        className="auth-card relative z-10 flex w-full max-w-md flex-col gap-5 rounded-3xl border border-white/80 bg-white/90 px-7 py-10 shadow-2xl shadow-teal-900/10 backdrop-blur-xl sm:px-10"
      >
        <div className="auth-hero">
          <div className="auth-brand-line">
            <div className="auth-brand-mark">
            B
            </div>
            <span className="auth-brand-name">BorrowItems</span>
          </div>
          <img className="auth-illustration" src="/badminton-auth.svg" alt="" aria-hidden="true" />
        </div>

        <div className="auth-intro">
          <h1 className="auth-title text-3xl font-extrabold tracking-tight text-slate-900">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Login to your BorrowItems account.
          </p>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="auth-label text-sm font-semibold text-slate-700">
            Email address
          </label>

          <div className="auth-input-wrap">
            <Mail className="auth-input-icon" size={16} aria-hidden="true" />
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="auth-label text-sm font-semibold text-slate-700">
            Password
          </label>

          <div className="auth-input-wrap">
            <LockKeyhole className="auth-input-icon" size={16} aria-hidden="true" />
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="auth-alert rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {/* Login button */}
        <button
          type="submit"
          disabled={loading}
          className="auth-primary-button mt-2 h-12 rounded-xl bg-gradient-to-r from-teal-700 to-emerald-600 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-teal-800 hover:to-emerald-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {loading ? 'Logging in...' : 'Login to your account'}
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="h-px flex-1 bg-slate-200" />
          <span>OR</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() ? (
          <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID.trim()}>
            <GoogleLoginButton
              disabled={loading}
              onAuthorizationCode={handleGoogleAuthorization}
              onError={() => setError('Google sign-in failed. Please try again.')}
            />
          </GoogleOAuthProvider>
        ) : (
          <p role="status" className="text-center text-xs text-slate-400">
            Google sign-in is unavailable. Configure VITE_GOOGLE_CLIENT_ID to enable it.
          </p>
        )}

        <div className="border-t border-slate-100 pt-5 text-center">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-bold text-teal-700 transition-colors hover:text-emerald-600 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>

      </form>
    </main>
  );
};

export default Login;
