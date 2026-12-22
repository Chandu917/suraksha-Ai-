'use client';

import { AuthGuard } from '@/components/auth-guard';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Send } from 'lucide-react';
import { analyzeUrl, loadPwChecks, loadScans } from '@/lib/security';

type Msg = { role: 'user' | 'assistant'; text: string };

function answer(input: string): string {
  const q = input.toLowerCase().trim();
  const urlMatch = input.match(/(https?:\/\/[^\s]+|www\.[^\s]+|[a-z0-9-]+\.[a-z]{2,}(?:\/[^\s]*)?)/i);
  if (urlMatch && /(http|www\.|\.com|\.in|\.xyz|\.top|\.click)/.test(q)) {
    const r = analyzeUrl(urlMatch[0]);
    const bad = r.findings.filter(f => !f.ok).map(f => `• ${f.text}`).join('\n');
    return `I checked ${r.host} locally: ${r.score}/100 risk (${r.level}).${bad ? `\nWarning signs:\n${bad}` : '\nNo strong warning signs in the link itself.'}\n${r.score >= 50 ? 'Do not open it — reach the service through its official app instead.' : 'Still verify the sender before entering any OTP or password.'} Full detail on the URL Scanner page.`;
  }
  if (/^(hi|hello|hey|namaste)\b/.test(q)) {
    const scans = loadScans();
    const pw = loadPwChecks()[0];
    const bits = [
      scans.length ? `${scans.length} URL check${scans.length === 1 ? '' : 's'} saved` : 'no URL checks saved yet',
      pw ? `last password health ${pw.score}% (${pw.label})` : 'no password check saved yet',
    ].join(', ');
    return `Hi! I am your local safety assistant — I answer from your saved checks (${bits}) and built-in guidance, with nothing sent to a server. Paste a suspicious link and I will score it, or ask about passwords, OTP scams, or what to do after a fraud.`;
  }
  if (/(otp|one.time|verification code)/.test(q)) {
    return 'Never share an OTP with anyone — banks and delivery companies never ask for it. If someone pressures you for an OTP, it is a scam: hang up, then call the bank on the number printed on your card. If you already shared one, block the card/account immediately and report at cybercrime.gov.in or call 1930.';
  }
  if (/(password|passphrase)/.test(q)) {
    return 'Use a passphrase: 3–4 random words plus a number and symbol (14+ characters), unique for every important account, with two-factor authentication on. Test yours on the Password Safety page — it is checked locally and never stored. I can also generate one there.';
  }
  if (/(scam|fraud|cheated|money|upi|bank|phish)/.test(q)) {
    return 'Act fast: 1) Call 1930 (India cyber fraud helpline) — reporting within the first hours gives the best chance to freeze the money. 2) Inform your bank and block the card/account. 3) File at cybercrime.gov.in with screenshots and transaction IDs. 4) Change passwords from a clean device and turn on two-factor authentication.';
  }
  if (/(score|dashboard|history|report)/.test(q)) {
    const scans = loadScans();
    const pw = loadPwChecks()[0];
    return `Your local record: ${scans.length} URL check${scans.length === 1 ? '' : 's'}${scans.length ? `, ${scans.filter(s => s.score >= 50).length} high-risk` : ''}${pw ? `, last password health ${pw.score}% (${pw.label})` : ', no password check yet'}. Open the dashboard for charts built from exactly this data.`;
  }
  if (/(who are you|what are you)/.test(q)) {
    return 'I am the SurakshaAI local safety assistant, built by Gujjala Ganga Chandu. I am not a cloud AI model — I answer from your saved checks and fixed safety guidance, entirely in your browser.';
  }
  return 'I can help with: scoring a suspicious link (paste it here), password strength, OTP scams, and steps after a fraud. For anything beyond that, verify with the official service directly — never through a link someone sent you.';
}

const CHIPS = ['Hi', 'Is this link safe? https://secure-bank-login-verify.example.xyz/otp', 'Someone is asking for my OTP', 'How do I make a strong password?', 'I was scammed, what now?'];

function ChatPageContent() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'assistant', text: 'Namaste. Paste a suspicious link and I will score it locally, or ask about OTP scams, passwords, or fraud steps. Nothing you type leaves this browser.' },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMessages(m => [...m, { role: 'user', text: t }, { role: 'assistant', text: answer(t) }]);
    setInput('');
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', maxWidth: 860, margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'grid', gap: 18 }}>
          <div>
            <p className="aegis-kicker">Safety Chat · Local assistant</p>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(26px, 3.6vw, 36px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 6px' }}>
              Ask. Verify. Stay safe.
            </h2>
            <p style={{ color: '#43566E', margin: 0, lineHeight: 1.6 }}>
              Answers come from your saved checks and built-in guidance — honestly labelled, no fake AI backend.
              Prefer the tools? <Link href="/scan-url" style={{ color: '#326BFF', fontWeight: 700 }}>URL Scanner</Link> · <Link href="/password-strength" style={{ color: '#326BFF', fontWeight: 700 }}>Password Safety</Link>
            </p>
          </div>

          <section className="aegis-panel" style={{ display: 'grid', gap: 14 }}>
            <div style={{ display: 'grid', gap: 12, maxHeight: 460, overflowY: 'auto', paddingRight: 4 }}>
              {messages.map((m, i) => (
                <div key={i} style={{
                  justifySelf: m.role === 'user' ? 'end' : 'start', maxWidth: '85%',
                  background: m.role === 'user' ? 'linear-gradient(135deg,#326BFF,#28C6B7 140%)' : '#F0F6FD',
                  color: m.role === 'user' ? '#fff' : '#14243A',
                  border: m.role === 'user' ? 'none' : '1px solid #E2EBF5',
                  borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  padding: '13px 16px', lineHeight: 1.6, fontSize: 15, whiteSpace: 'pre-line',
                }}>
                  {m.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {CHIPS.map(c => (
                <button key={c} className="aegis-btn aegis-btn-ghost" style={{ padding: '8px 13px', fontSize: 13 }} onClick={() => send(c)}>{c}</button>
              ))}
            </div>
            <form onSubmit={e => { e.preventDefault(); send(input); }} style={{ display: 'flex', gap: 10 }}>
              <label className="aegis-field" style={{ flex: 1 }}>
                <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>Message</span>
                <input value={input} onChange={e => setInput(e.target.value)} placeholder="Paste a link or ask a safety question…" autoComplete="off" />
              </label>
              <button className="aegis-btn" type="submit" disabled={!input.trim()}><Send size={16} /> Send</button>
            </form>
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function ChatPage() {
  return (
    <AuthGuard>
      <ChatPageContent />
    </AuthGuard>
  );
}
