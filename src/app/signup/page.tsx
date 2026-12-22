'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { AuthShell } from '@/components/auth-shell';


function safeNext(): string {
  if (typeof window === 'undefined') return '/dashboard';
  const next = new URLSearchParams(window.location.search).get('next') || '';
  // Internal paths only — never an external or protocol-relative URL.
  return /^\/(?!\/)[A-Za-z0-9\-_/]*$/.test(next) ? next : '/dashboard';
}

export default function SignupPage() {
  const { signup, user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!authLoading && user) router.replace(safeNext());
  }, [user, authLoading, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setBusy(true);
    const result = await signup(name, email, password);
    setBusy(false);
    if (result.success) router.replace(safeNext());
    else setError(result.error || 'Sign-up failed. Please try again.');
  };

  return (
    <AuthShell title="Create your workspace" sub="One step, no confirmation email. Your account and safety history stay in this browser.">
      {error && <div className="aegis-error"><AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />{error}</div>}
      <form onSubmit={submit} style={{ display: 'grid', gap: 16 }}>
        <label className="aegis-field">
          Full name
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" autoComplete="name" required />
        </label>
        <label className="aegis-field">
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
        </label>
        <label className="aegis-field">
          Password
          <span style={{ position: 'relative', display: 'block' }}>
            <input
              type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
              placeholder="At least 6 characters — longer is stronger" autoComplete="new-password" required style={{ paddingRight: 48 }}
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
          {busy ? 'Creating…' : <>Create account &amp; open dashboard <ArrowRight size={16} /></>}
        </button>
      </form>
      <p style={{ color: '#43566E', marginTop: 22, fontSize: 14.5 }}>
        Already have a workspace here? <Link href="/login" style={{ color: '#326BFF', fontWeight: 700 }}>Sign in</Link>
      </p>
      <p className="aegis-note">
        Your password is stored only as a salted hash in this browser. Test its strength on the
        <Link href="/#password" style={{ color: '#326BFF', fontWeight: 700 }}> password page</Link> before reusing it anywhere important.
      </p>
    </AuthShell>
  );
}
