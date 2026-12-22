'use client';

import { AuthGuard } from '@/components/auth-guard';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Check, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { analyzeUrl, saveScan } from '@/lib/security';

const riskColor = (score: number) => (score >= 50 ? '#F16B6B' : score >= 25 ? '#E8A13A' : '#28C6B7');
const NEXT_STEP: Record<string, string> = {
  'High risk': 'Do not open this link. If it claims to be your bank or a delivery, open the official app yourself or type the address manually. Report fraud at cybercrime.gov.in or call 1930 in India.',
  'Caution': 'Verify before you trust: check the sender, compare the domain letter by letter with the real one, and never enter OTPs or passwords from a link someone sent you.',
  'Lower risk': 'No strong warning signs in the link itself. Still confirm the page asks only for what you expect — a safe-looking link can lead to a copied page.',
};

function ScanUrlPageContent() {
  const [url, setUrl] = useState('');
  const [saved, setSaved] = useState(false);
  const result = useMemo(() => analyzeUrl(url), [url]);
  const hasInput = url.trim().length > 0;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', maxWidth: 960, margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'grid', gap: 24 }}>
          <div>
            <p className="aegis-kicker">URL Scanner · Local check</p>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 6px' }}>
              Check a link before you click.
            </h2>
            <p style={{ color: '#43566E', lineHeight: 1.65, margin: 0, maxWidth: 640 }}>
              Paste any suspicious link. The analysis runs in your browser — the link is not sent
              to a server — and every warning sign is explained, not just scored.
            </p>
          </div>

          <section className="aegis-panel">
            <label className="aegis-field">
              URL to check
              <input value={url} onChange={e => { setUrl(e.target.value); setSaved(false); }}
                placeholder="e.g. https://secure-bank-login-verify.example.xyz/otp" autoComplete="off" spellCheck={false} />
            </label>
            <div className="aegis-actions">
              <button className="aegis-btn" disabled={!hasInput}
                onClick={() => { saveScan({ host: result.host, score: result.score, level: result.level, at: Date.now() }); setSaved(true); }}>
                Save result to dashboard
              </button>
              <button className="aegis-btn aegis-btn-ghost" onClick={() => { setUrl('https://secure-bank-login-verify.example.xyz/otp'); setSaved(false); }}>Try a suspicious one</button>
              <button className="aegis-btn aegis-btn-ghost" onClick={() => { setUrl('https://github.com/Chandu917'); setSaved(false); }}>Try a normal one</button>
            </div>
            {saved && <p className="aegis-note" style={{ color: '#0E7C6F', fontWeight: 700 }}>Saved. Host and score only — see it in your <Link href="/dashboard" style={{ color: '#326BFF' }}>dashboard</Link>.</p>}

            {hasInput ? (
              <>
                <div className="aegis-result" aria-live="polite">
                  <div className="aegis-gauge">
                    {result.score >= 50
                      ? <ShieldAlert size={42} color="#F16B6B" style={{ margin: '0 auto 8px' }} />
                      : <ShieldCheck size={42} color="#28C6B7" style={{ margin: '0 auto 8px' }} />}
                    <strong style={{ color: riskColor(result.score) }}>{result.score}</strong>
                    <span>/100 risk<br />{result.level}</span>
                    <div className="aegis-bar" style={{ marginTop: 14 }}><i style={{ width: `${result.score}%`, background: riskColor(result.score) }} /></div>
                    <p className="aegis-note" style={{ wordBreak: 'break-all' }}>{result.host}</p>
                  </div>
                  <div>
                    {result.findings.map(f => (
                      <p className="aegis-finding" key={f.text}>
                        {f.ok ? <Check size={16} color="#28C6B7" /> : <X size={16} color="#F16B6B" />} {f.text}
                      </p>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 22, background: '#F7FAFC', border: '1px solid #E2EBF5', borderRadius: 16, padding: 20 }}>
                  <p className="aegis-kicker" style={{ margin: '0 0 8px' }}>What to do next</p>
                  <p style={{ margin: 0, lineHeight: 1.65, color: '#2A3D57' }}>{NEXT_STEP[result.level]}</p>
                </div>
              </>
            ) : (
              <div className="aegis-empty" style={{ marginTop: 24 }}>
                Paste a link above and the risk score with reasons appears instantly. Nothing is uploaded.
              </div>
            )}
            <p className="aegis-note">
              Honest limit: this checks the link itself for known phishing patterns. It is not a live
              threat-intelligence lookup and cannot guarantee a site is safe.
            </p>
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function ScanUrlPage() {
  return (
    <AuthGuard>
      <ScanUrlPageContent />
    </AuthGuard>
  );
}
