'use client';

import { AuthGuard } from '@/components/auth-guard';

import { useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

function SettingsPageContent() {
  const { user, resetPassword, logout } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setError(''); setNotice(''); setBusy(true);
    const result = await resetPassword(user.email, password);
    setBusy(false);
    if (result.success) { setNotice('Local password updated. Use it next time you sign in on this browser.'); setPassword(''); }
    else setError(result.error || 'Could not update password.');
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', maxWidth: 760, margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'grid', gap: 24 }}>
          <div>
            <p className="aegis-kicker">Profile &amp; Security</p>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 6px' }}>Your local workspace.</h2>
            <p style={{ color: '#43566E', lineHeight: 1.65, margin: 0 }}>
              This account exists only in this browser. There is no cloud profile to sync —
              that is the honest trade-off of a local-first tool.
            </p>
          </div>

          {user ? (
            <>
              <section className="aegis-stat">
                <p className="lbl">Signed in as</p>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 24, fontWeight: 800, margin: '10px 0 2px' }}>{user.name}</p>
                <p style={{ color: '#43566E', margin: 0 }}>{user.email} · Local workspace</p>
              </section>
              <section className="aegis-panel">
                <p className="aegis-kicker" style={{ marginBottom: 14 }}>Change local password</p>
                {error && <div className="aegis-error"><AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />{error}</div>}
                {notice && <div className="aegis-error aegis-ok"><CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 1 }} />{notice}</div>}
                <form onSubmit={changePassword} style={{ display: 'grid', gap: 16 }}>
                  <label className="aegis-field">
                    New password
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                      placeholder="At least 6 characters — longer is stronger" autoComplete="new-password" required />
                  </label>
                  <button className="aegis-btn" type="submit" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button>
                </form>
                <p className="aegis-note">Stored only as a salted hash in this browser. Test it first on the <Link href="/password-strength" style={{ color: '#326BFF', fontWeight: 700 }}>password page</Link>.</p>
              </section>
              <section className="aegis-stat">
                <p className="lbl">Session</p>
                <p className="aegis-note" style={{ marginTop: 10 }}>Signing out keeps your saved check history in this browser.</p>
                <button className="aegis-btn aegis-btn-ghost" onClick={logout} style={{ marginTop: 14 }}>Sign out</button>
              </section>
            </>
          ) : (
            <div className="aegis-empty">
              You are not signed in.
              <div style={{ marginTop: 16 }}><Link className="aegis-btn" href="/login">Sign in</Link></div>
            </div>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function SettingsPage() {
  return (
    <AuthGuard>
      <SettingsPageContent />
    </AuthGuard>
  );
}
