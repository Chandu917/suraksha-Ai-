'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowRight, Check, Copy, Eye, EyeOff, Github, KeyRound, Link2,
  Linkedin, Lock, ScanSearch, ShieldAlert, ShieldCheck, X,
} from 'lucide-react';
import { Logo, Wordmark } from '@/components/icons/logo';
import { analyzePassword, analyzeUrl, generatePassphrase, savePwCheck, saveScan } from '@/lib/security';

const riskColor = (score: number) => (score >= 50 ? '#F16B6B' : score >= 25 ? '#E8A13A' : '#28C6B7');

export default function LandingPage() {
  const [url, setUrl] = useState('https://secure-bank-login-verify.example.xyz/otp');
  const [pw, setPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedNote, setSavedNote] = useState('');
  const urlResult = useMemo(() => analyzeUrl(url), [url]);
  const pwResult = useMemo(() => analyzePassword(pw), [pw]);

  const recordScan = () => {
    if (!urlResult.host) return;
    saveScan({ host: urlResult.host, score: urlResult.score, level: urlResult.level, at: Date.now() });
    setSavedNote('Saved to your local dashboard history (host + score only).');
  };
  const recordPw = () => {
    if (!pw) return;
    savePwCheck({ score: pwResult.score, label: pwResult.label, at: Date.now() });
    setSavedNote('Password score saved locally. The password itself was not stored.');
  };

  return (
    <main className="aegis-page">
      <header className="aegis-nav">
        <Link className="aegis-brand" href="/"><Logo className="w-10 h-10" /><Wordmark /></Link>
        <nav>
          <a href="#scanner">URL Scanner</a>
          <a href="#password">Password Safety</a>
          <a href="#how">How it works</a>
        </nav>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link className="aegis-btn aegis-btn-ghost" href="/login">Sign in</Link>
          <Link className="aegis-btn" href="/login?next=/dashboard">Open dashboard <ArrowRight size={16} /></Link>
        </div>
      </header>

      <section className="aegis-hero">
        <div className="aegis-hero-grid">
          <div>
            <p className="aegis-kicker">Aegis Flow · Intelligent Digital Protection</p>
            <h1>Your Digital World.<br /><span className="grad">Protected Intelligently.</span></h1>
            <p className="aegis-hero-sub">
              Check a link before you click, and test a password before you trust it.
              SurakshaAI shows the reasons behind every score — and the checks on this page
              run locally in your browser, so nothing you type is sent anywhere.
            </p>
            <div className="aegis-actions">
              <a className="aegis-btn" href="#scanner">Scan a URL <ArrowRight size={16} /></a>
              <Link className="aegis-btn aegis-btn-ghost" href="/login?next=/dashboard">Explore Security Dashboard</Link>
            </div>
            <div className="aegis-trust">
              <span><Link2 size={15} color="#326BFF" /> URL Analysis</span>
              <span><ScanSearch size={15} color="#326BFF" /> Threat Indicators</span>
              <span><KeyRound size={15} color="#28C6B7" /> Password Safety</span>
              <span><Lock size={15} color="#28C6B7" /> Runs in your browser</span>
            </div>
          </div>

          <div className="aegis-panel" id="scanner">
            <div className="aegis-panel-head">
              <strong style={{ fontFamily: 'Manrope, sans-serif', fontSize: 18 }}>Check a link before you click</strong>
              <span className="aegis-live"><i /> Local check</span>
            </div>
            <label className="aegis-field">
              Suspicious URL
              <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Paste a link — it stays in your browser" autoComplete="off" spellCheck={false} />
            </label>
            <div className="aegis-actions">
              <button className="aegis-btn" onClick={recordScan}>Save result to dashboard</button>
              <button className="aegis-btn aegis-btn-ghost" onClick={() => setUrl('https://secure-bank-login-verify.example.xyz/otp')}>Try a suspicious one</button>
              <button className="aegis-btn aegis-btn-ghost" onClick={() => setUrl('https://github.com/Chandu917')}>Try a normal one</button>
            </div>
            <div className="aegis-result" aria-live="polite">
              <div className="aegis-gauge">
                {urlResult.score >= 50
                  ? <ShieldAlert size={40} color="#F16B6B" style={{ margin: '0 auto 8px' }} />
                  : <ShieldCheck size={40} color="#28C6B7" style={{ margin: '0 auto 8px' }} />}
                <strong style={{ color: riskColor(urlResult.score) }}>{urlResult.score}</strong>
                <span>/100 risk<br />{urlResult.level}</span>
                <div className="aegis-bar" style={{ marginTop: 14 }}>
                  <i style={{ width: `${urlResult.score}%`, background: riskColor(urlResult.score) }} />
                </div>
              </div>
              <div>
                {urlResult.findings.map(f => (
                  <p className="aegis-finding" key={f.text}>
                    {f.ok ? <Check size={16} color="#28C6B7" /> : <X size={16} color="#F16B6B" />} {f.text}
                  </p>
                ))}
              </div>
            </div>
            <p className="aegis-note">
              Honest limit: this is a heuristic first check of the link itself, not a live threat-intelligence
              scan and not a guarantee. If a message pressures you, reach the service through its official
              app or a typed address instead of the link.
            </p>
            {savedNote && <p className="aegis-note" style={{ color: '#0E7C6F', fontWeight: 700 }}>{savedNote}</p>}
          </div>
        </div>
      </section>

      <section className="aegis-section" id="password">
        <div className="aegis-grid2">
          <div>
            <p className="aegis-kicker">Password Safety</p>
            <h2>Strong is a checklist,<br />not a feeling.</h2>
            <p style={{ color: '#43566E', fontSize: 17, lineHeight: 1.65, maxWidth: 480 }}>
              Test any password against the rules attackers exploit first. It is checked on this
              device only — never sent, never stored. Or generate a passphrase you can actually remember.
            </p>
            <div className="aegis-trust">
              <span><ShieldCheck size={15} color="#28C6B7" /> Never stored</span>
              <span><KeyRound size={15} color="#326BFF" /> Passphrase generator</span>
            </div>
          </div>
          <div className="aegis-panel">
            <label className="aegis-field">
              Test a password — local only
              <span style={{ position: 'relative', display: 'block' }}>
                <input
                  type={showPw ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)}
                  placeholder="Type here to test strength" autoComplete="off" style={{ paddingRight: 48 }}
                />
                <button
                  type="button" aria-label={showPw ? 'Hide password' : 'Show password'} onClick={() => setShowPw(s => !s)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#43566E', display: 'flex' }}
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>
            <div className="aegis-actions">
              <button className="aegis-btn" onClick={() => { setPw(generatePassphrase()); setShowPw(true); setCopied(false); }}>Generate a passphrase</button>
              <button className="aegis-btn aegis-btn-ghost" disabled={!pw} onClick={() => { navigator.clipboard?.writeText(pw); setCopied(true); }}>
                {copied ? 'Copied' : 'Copy'} <Copy size={15} />
              </button>
              <button className="aegis-btn aegis-btn-ghost" disabled={!pw} onClick={recordPw}>Save score</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr 64px', gap: 16, alignItems: 'center', marginTop: 24 }}>
              <strong style={{ fontFamily: 'Manrope, sans-serif' }}>{pwResult.label}</strong>
              <div className="aegis-bar"><i style={{ width: `${pwResult.score}%` }} /></div>
              <strong style={{ textAlign: 'right' }}>{pwResult.score}%</strong>
            </div>
            <p className="aegis-note">Estimated entropy: <strong>{pwResult.entropyBits} bits</strong> — higher means harder to brute-force. Length beats clever symbols.</p>
            <div className="aegis-checks">
              {pwResult.checks.map(c => (
                <p className="aegis-finding" key={c.text}>
                  {c.ok ? <Check size={16} color="#28C6B7" /> : <X size={16} color="#F16B6B" />} {c.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="aegis-darkband" id="how">
        <div className="aegis-section">
          <p className="aegis-kicker">How it works</p>
          <h2 style={{ color: '#fff' }}>Reasons first.<br />Scores second.</h2>
          <div className="aegis-grid3">
            {[
              { icon: <Link2 size={22} />, title: 'URL Analysis', text: 'HTTPS, raw IPs, punycode look-alikes, hyphen-stuffed fake brands, OTP/prize bait words and high-abuse endings — each indicator explained in plain language.' },
              { icon: <KeyRound size={22} />, title: 'Password Safety', text: 'Length, character mix, common-word and repetition checks with an entropy estimate, plus a passphrase generator. Your password never leaves this browser.' },
              { icon: <ScanSearch size={22} />, title: 'Your Dashboard', text: 'Sign in to a local workspace and your saved checks become honest charts — your scans, your risk mix, your password health. Nothing invented, nothing uploaded.' },
            ].map(c => (
              <article className="aegis-card" key={c.title} style={{ background: 'rgba(255,255,255,.05)', borderColor: 'rgba(255,255,255,.12)' }}>
                <div className="aegis-icon">{c.icon}</div>
                <h3 style={{ color: '#fff' }}>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
          <div className="aegis-actions" style={{ marginTop: 36 }}>
            <Link className="aegis-btn" href="/signup">Create your workspace <ArrowRight size={16} /></Link>
            <Link className="aegis-btn aegis-btn-ghost" href="/login?next=/scan-url">Full URL scanner</Link>
            <Link className="aegis-btn aegis-btn-ghost" href="/login?next=/password-strength">Full password check</Link>
          </div>
        </div>
      </section>

      <footer className="aegis-footer">
        <Link className="aegis-brand" href="/"><Logo className="w-9 h-9" /><Wordmark size={19} /></Link>
        <p>
          Designed and built by Gujjala Ganga Chandu. SurakshaAI is a first-check tool, not a guarantee of safety.
          If you were scammed in India, report it at <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" style={{ display: 'inline' }}>cybercrime.gov.in</a> or call <strong>1930</strong>.
        </p>
        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
          <a href="https://github.com/Chandu917/suraksha-Ai-" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a href="https://www.linkedin.com/in/gujjalagangachandu" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
        </div>
      </footer>
    </main>
  );
}
