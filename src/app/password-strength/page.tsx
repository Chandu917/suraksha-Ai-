'use client';

import { AuthGuard } from '@/components/auth-guard';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Check, Copy, Eye, EyeOff, KeyRound, X } from 'lucide-react';
import { analyzePassword, generatePassphrase, savePwCheck } from '@/lib/security';

function PasswordStrengthPageContent() {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const result = useMemo(() => analyzePassword(pw), [pw]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', maxWidth: 960, margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'grid', gap: 24 }}>
          <div>
            <p className="aegis-kicker">Password Safety · Local only</p>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 6px' }}>
              Strong is a checklist, not a feeling.
            </h2>
            <p style={{ color: '#43566E', lineHeight: 1.65, margin: 0, maxWidth: 640 }}>
              Your password is tested on this device only. It is never sent to a server and never
              stored — saving a result keeps only the score for your dashboard.
            </p>
          </div>

          <section className="aegis-panel">
            <label className="aegis-field">
              Password to test
              <span style={{ position: 'relative', display: 'block' }}>
                <input type={show ? 'text' : 'password'} value={pw}
                  onChange={e => { setPw(e.target.value); setSaved(false); setCopied(false); }}
                  placeholder="Type here — it stays in your browser" autoComplete="off" style={{ paddingRight: 48 }} />
                <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(s => !s)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#43566E', display: 'flex' }}>
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>
            <div className="aegis-actions">
              <button className="aegis-btn" onClick={() => { setPw(generatePassphrase()); setShow(true); setSaved(false); setCopied(false); }}>
                <KeyRound size={16} /> Generate a passphrase
              </button>
              <button className="aegis-btn aegis-btn-ghost" disabled={!pw} onClick={() => { navigator.clipboard?.writeText(pw); setCopied(true); }}>
                {copied ? 'Copied' : 'Copy'} <Copy size={15} />
              </button>
              <button className="aegis-btn aegis-btn-ghost" disabled={!pw}
                onClick={() => { savePwCheck({ score: result.score, label: result.label, at: Date.now() }); setSaved(true); }}>
                Save score to dashboard
              </button>
            </div>
            {saved && <p className="aegis-note" style={{ color: '#0E7C6F', fontWeight: 700 }}>Score saved. The password itself was not stored — see <Link href="/dashboard" style={{ color: '#326BFF' }}>dashboard</Link>.</p>}

            <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 70px', gap: 16, alignItems: 'center', marginTop: 26 }}>
              <strong style={{ fontFamily: 'Manrope, sans-serif', fontSize: 18 }}>{result.label}</strong>
              <div className="aegis-bar"><i style={{ width: `${result.score}%` }} /></div>
              <strong style={{ textAlign: 'right', fontFamily: 'Manrope, sans-serif', fontSize: 20 }}>{result.score}%</strong>
            </div>
            <p className="aegis-note">
              Estimated entropy: <strong>{result.entropyBits} bits</strong>. Every extra character multiplies the
              guessing work — a long passphrase beats a short clever password, and a unique password per
              account stops one leak from opening everything.
            </p>
            <div className="aegis-checks">
              {result.checks.map(c => (
                <p className="aegis-finding" key={c.text}>
                  {c.ok ? <Check size={16} color="#28C6B7" /> : <X size={16} color="#F16B6B" />} {c.text}
                </p>
              ))}
            </div>
          </section>

          <section className="aegis-stat">
            <p className="lbl">Make it stick</p>
            <div style={{ display: 'grid', gap: 8, marginTop: 12, color: '#2A3D57', lineHeight: 1.6, fontSize: 15 }}>
              <p style={{ margin: 0 }}>1. Use a passphrase of 3–4 random words plus a number and symbol.</p>
              <p style={{ margin: 0 }}>2. Never reuse your email or banking password anywhere else.</p>
              <p style={{ margin: 0 }}>3. Turn on two-factor authentication wherever it is offered — it protects you even if a password leaks.</p>
            </div>
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function PasswordStrengthPage() {
  return (
    <AuthGuard>
      <PasswordStrengthPageContent />
    </AuthGuard>
  );
}
