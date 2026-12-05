
import axios from 'axios';
import { useState, type FC, type FormEvent } from 'react';
import { LockKeyhole, Mail, Phone, UserRound } from 'lucide-react';

type RegisterProps = {
  onAuthenticated?: (token: string) => void;
};

const inputClass =
  'h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 hover:border-teal-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/10';

const labelClass = 'text-sm font-semibold text-slate-700';

const Register: FC<RegisterProps> = ({ onAuthenticated }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [number, setNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const formHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (password.length < 8 || !/[A-Za-z]/.test(password)) {
      setError('Use at least 8 characters and include at least one letter in your password.');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        'http://localhost:3000/auth/api/register',
        { name, email: email.trim(), password, number }
      );
      onAuthenticated?.(res.data.token);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;
      setError(message ?? 'Could not create the account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page auth-register relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-emerald-50 px-4 py-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />

      <form
        onSubmit={formHandler}
        className="auth-card relative z-10 flex w-full max-w-md flex-col gap-5 rounded-3xl border border-white/80 bg-white/90 px-7 py-9 shadow-2xl shadow-teal-900/10 backdrop-blur-xl sm:px-10"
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
            Create your account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Join BorrowItems and start sharing with your community.
          </p>
        </div>

        {/* Full name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={`auth-label ${labelClass}`}>
            Full name
          </label>
          <div className="auth-input-wrap">
            <UserRound className="auth-input-icon" size={16} aria-hidden="true" />
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={`auth-label ${labelClass}`}>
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

        {/* Phone */}
        <div className="flex flex-col gap-2">
          <label htmlFor="number" className={`auth-label ${labelClass}`}>
            Phone number
          </label>
          <div className="auth-input-wrap">
            <Phone className="auth-input-icon" size={16} aria-hidden="true" />
            <input
              id="number"
              type="tel"
              placeholder="Enter your phone number"
              autoComplete="tel"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className={`auth-label ${labelClass}`}>
            Password
          </label>
          <div className="auth-input-wrap">
            <LockKeyhole className="auth-input-icon" size={16} aria-hidden="true" />
            <input
              id="password"
              type="password"
              placeholder="Create a strong password"
              autoComplete="new-password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              pattern="(?=.*[A-Za-z]).{8,}"
              title="Use at least 8 characters and include at least one letter."
              className={inputClass}
            />
          </div>
          <span className="text-xs text-slate-400">
            At least 8 characters and at least one letter.
          </span>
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

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="auth-primary-button mt-2 h-12 rounded-xl bg-gradient-to-r from-teal-700 to-emerald-600 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-teal-800 hover:to-emerald-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {loading ? 'Creating account...' : 'Create account'}
        </button>

        <p className="text-center text-xs text-slate-400">
          By creating an account, you agree to use BorrowItems responsibly.
        </p>
      </form>
    </main>
  );
};

export default Register;
