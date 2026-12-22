'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { AuthShell } from '@/components/auth-shell';


function safeNext(): string {
  if (typeof window === 'undefined') return '/dashboard';
  const next = new URLSearchParams(window.location.search).get('next') || '';
  // Internal paths only — never an external or protocol-relative URL.
  return /^\/(?!\/)[A-Za-z0-9\-_/]*$/.test(next) ? next : '/dashboard';
}

export default function LoginPage() {
  const { login, resetPassword, user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [nextPath, setNextPath] = useState('/dashboard');
  useEffect(() => { setNextPath(safeNext()); }, []);

  useEffect(() => {
    if (!authLoading && user) router.replace(safeNext());
  }, [user, authLoading, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setNotice(''); setBusy(true);
    const result = await login(email, password);
    setBusy(false);
    if (result.success) router.replace(safeNext());
    else setError(result.error || 'Sign-in failed. Please try again.');
  };

  const reset = async () => {
    setError(''); setNotice(''); setBusy(true);
    const result = await resetPassword(email, password);
    setBusy(false);
    if (result.success) router.replace(safeNext());
    else setError(result.error || 'Reset failed. Enter your email and a new password first.');
  };

  return (
    <AuthShell title="Sign in" sub="First time in this browser? Signing in creates your local workspace instantly — no confirmation email, no waiting.">
      {error && <div className="aegis-error"><AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />{error}</div>}
      {notice && <div className="aegis-error aegis-ok"><CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 1 }} />{notice}</div>}
      <form onSubmit={submit} style={{ display: 'grid', gap: 16 }}>
        <label className="aegis-field">
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
        </label>
        <label className="aegis-field">
          Password
          <span style={{ position: 'relative', display: 'block' }}>
            <input
              type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
              placeholder="At least 6 characters" autoComplete="current-password" required style={{ paddingRight: 48 }}
            />
            <button
              type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(s => !s)}
              style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#43566E', display: 'flex' }}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
        </label>
        <button className="aegis-btn" type="submit" disabled={busy} style={{ width: '100%', padding: 15 }}>
          {busy ? 'Signing in…' : <>Sign in <ArrowRight size={16} /></>}
        </button>
        <button className="aegis-btn aegis-btn-ghost" type="button" disabled={busy} onClick={reset} style={{ width: '100%' }}>
          Forgot it? Reset local password &amp; sign in
        </button>
      </form>
      <p style={{ color: '#43566E', marginTop: 22, fontSize: 14.5 }}>
        Prefer a named workspace? <Link href={`/signup?next=${encodeURIComponent(nextPath)}`} style={{ color: '#326BFF', fontWeight: 700 }}>Create an account</Link>
      </p>
      <p className="aegis-note">
        Honest note: this is a local workspace, not a cloud account. Your password is stored only as a
        salted hash in this browser, and the same login will not exist on another device until you create it there.
      </p>
    </AuthShell>
  );
}
