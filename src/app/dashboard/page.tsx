'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { ArrowRight, KeyRound, Link2, ShieldAlert, ShieldCheck } from 'lucide-react';
import { loadPwChecks, loadScans, type PwRecord, type ScanRecord } from '@/lib/security';
import { useAuth } from '@/lib/auth-context';

const riskColor = (score: number) => (score >= 50 ? '#F16B6B' : score >= 25 ? '#E8A13A' : '#28C6B7');

function Donut({ segments }: { segments: { value: number; color: string }[] }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = 52, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 140 140" style={{ width: 150, height: 150 }} role="img" aria-label="Risk breakdown chart">
      <circle cx="70" cy="70" r={r} fill="none" stroke="#EAF1F8" strokeWidth="18" />
      {total > 0 && segments.filter(s => s.value > 0).map((s, i) => {
        const frac = s.value / total;
        const el = (
          <circle key={i} cx="70" cy="70" r={r} fill="none" stroke={s.color} strokeWidth="18"
            strokeDasharray={`${frac * c} ${c}`} strokeDashoffset={-offset * c}
            transform="rotate(-90 70 70)" strokeLinecap="butt" />
        );
        offset += frac;
        return el;
      })}
      <text x="70" y="66" textAnchor="middle" style={{ fontFamily: 'Manrope, sans-serif', fontSize: 30, fontWeight: 800, fill: '#14243A' }}>{total}</text>
      <text x="70" y="86" textAnchor="middle" style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2, fill: '#43566E' }}>CHECKS</text>
    </svg>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [pwChecks, setPwChecks] = useState<PwRecord[]>([]);

  useEffect(() => {
    setScans(loadScans());
    setPwChecks(loadPwChecks());
  }, []);

  const stats = useMemo(() => {
    const high = scans.filter(s => s.score >= 50).length;
    const caution = scans.filter(s => s.score >= 25 && s.score < 50).length;
    const lower = scans.filter(s => s.score < 25).length;
    const avgRisk = scans.length ? Math.round(scans.reduce((a, s) => a + s.score, 0) / scans.length) : null;
    const lastPw = pwChecks[0] || null;
    // Honest security score: starts at 100, drops with average link risk and weak last password.
    let security: number | null = null;
    if (scans.length || pwChecks.length) {
      security = 100;
      if (avgRisk !== null) security -= Math.round(avgRisk * 0.5);
      if (lastPw) security -= Math.round((100 - lastPw.score) * 0.4);
      security = Math.max(0, Math.min(100, security));
    }
    const trend = [...scans].reverse().slice(-10);
    return { high, caution, lower, avgRisk, lastPw, security, trend };
  }, [scans, pwChecks]);

  const hasData = scans.length > 0 || pwChecks.length > 0;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', display: 'grid', gap: 24, maxWidth: 1240, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <p className="aegis-kicker">Aegis Flow · Security Overview</p>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 6px' }}>
                {user ? `Namaste, ${user.name.split(' ')[0]}.` : 'Your safety, clearly seen.'}
              </h2>
              <p style={{ color: '#43566E', margin: 0, lineHeight: 1.6 }}>
                Charts below are built only from checks saved in this browser. No saved checks, no invented numbers.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link className="aegis-btn" href="/scan-url">Scan a URL <ArrowRight size={16} /></Link>
              <Link className="aegis-btn aegis-btn-ghost" href="/password-strength">Test a password</Link>
            </div>
          </div>

          {!user && (
            <div className="aegis-empty" style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <span><strong style={{ color: '#14243A' }}>You are viewing as a guest.</strong> Sign in to keep this workspace under your name — first sign-in creates it instantly.</span>
              <Link className="aegis-btn" href="/login">Sign in</Link>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 18 }}>
            <div className="aegis-stat">
              <p className="lbl">Security Score</p>
              <p className="val" style={{ color: stats.security === null ? '#9DB4CC' : stats.security >= 70 ? '#0E7C6F' : stats.security >= 45 ? '#C47F17' : '#D64545' }}>
                {stats.security === null ? '—' : stats.security}<span style={{ fontSize: 17, color: '#9DB4CC' }}>/100</span>
              </p>
              <p className="aegis-note" style={{ marginTop: 4 }}>{stats.security === null ? 'Run a check to earn your first score.' : 'From your average link risk + last password check.'}</p>
            </div>
            <div className="aegis-stat">
              <p className="lbl">URLs Checked</p>
              <p className="val">{scans.length}</p>
              <p className="aegis-note" style={{ marginTop: 4 }}>{stats.avgRisk === null ? 'No scans saved yet.' : `Average risk ${stats.avgRisk}/100 across saved scans.`}</p>
            </div>
            <div className="aegis-stat">
              <p className="lbl">High-Risk Links</p>
              <p className="val" style={{ color: stats.high ? '#D64545' : '#14243A' }}>{stats.high}</p>
              <p className="aegis-note" style={{ marginTop: 4 }}>{stats.high ? 'Do not open these. Verify through official apps.' : 'None of your saved checks scored high risk.'}</p>
            </div>
            <div className="aegis-stat">
              <p className="lbl">Password Health</p>
              <p className="val">{stats.lastPw ? `${stats.lastPw.score}%` : '—'}</p>
              <p className="aegis-note" style={{ marginTop: 4 }}>{stats.lastPw ? `Last check: ${stats.lastPw.label}. Password itself was never stored.` : 'No password check saved yet.'}</p>
            </div>
          </div>

          {!hasData ? (
            <div className="aegis-empty">
              <ShieldCheck size={40} color="#28C6B7" style={{ margin: '0 auto 12px' }} />
              <p style={{ margin: '0 0 6px' }}><strong style={{ color: '#14243A', fontSize: 18 }}>No checks yet — your charts start empty, honestly.</strong></p>
              <p style={{ margin: '0 auto 20px', maxWidth: 520 }}>
                Scan one suspicious link or test one password and save the result.
                Risk breakdown, trend and history will appear here from that real data.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link className="aegis-btn" href="/scan-url"><Link2 size={16} /> Scan your first URL</Link>
                <Link className="aegis-btn aegis-btn-ghost" href="/password-strength"><KeyRound size={16} /> Test a password</Link>
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
                <section className="aegis-stat">
                  <p className="lbl">Risk Breakdown</p>
                  <div style={{ display: 'flex', gap: 22, alignItems: 'center', marginTop: 14, flexWrap: 'wrap' }}>
                    <Donut segments={[
                      { value: stats.lower, color: '#28C6B7' },
                      { value: stats.caution, color: '#E8A13A' },
                      { value: stats.high, color: '#F16B6B' },
                    ]} />
                    <div style={{ display: 'grid', gap: 10, fontSize: 14.5, fontWeight: 600 }}>
                      <span><i style={{ display: 'inline-block', width: 11, height: 11, borderRadius: 3, background: '#28C6B7', marginRight: 9 }} />Lower risk · {stats.lower}</span>
                      <span><i style={{ display: 'inline-block', width: 11, height: 11, borderRadius: 3, background: '#E8A13A', marginRight: 9 }} />Caution · {stats.caution}</span>
                      <span><i style={{ display: 'inline-block', width: 11, height: 11, borderRadius: 3, background: '#F16B6B', marginRight: 9 }} />High risk · {stats.high}</span>
                    </div>
                  </div>
                </section>

                <section className="aegis-stat">
                  <p className="lbl">Risk Trend — last {stats.trend.length} scans</p>
                  {stats.trend.length === 0 ? (
                    <p className="aegis-note">No URL scans yet. Password checks do not appear in this trend.</p>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 150, marginTop: 18 }} role="img" aria-label="Bar chart of recent scan risk scores">
                      {stats.trend.map((s, i) => (
                        <div key={i} style={{ flex: 1, display: 'grid', gap: 6, justifyItems: 'center' }} title={`${s.host} — ${s.score}/100`}>
                          <span style={{ fontSize: 11, fontWeight: 800, color: riskColor(s.score) }}>{s.score}</span>
                          <div style={{ width: '100%', maxWidth: 34, height: Math.max(6, s.score * 1.15), borderRadius: '7px 7px 3px 3px', background: riskColor(s.score) }} />
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="aegis-note">Each bar is one saved scan, oldest to newest. Lower is safer.</p>
                </section>

                <section className="aegis-stat">
                  <p className="lbl">Password Health</p>
                  {stats.lastPw ? (
                    <>
                      <p className="val" style={{ marginTop: 10 }}>{stats.lastPw.score}% <span style={{ fontSize: 17, color: '#43566E' }}>{stats.lastPw.label}</span></p>
                      <div className="aegis-bar" style={{ marginTop: 14 }}><i style={{ width: `${stats.lastPw.score}%` }} /></div>
                      <p className="aegis-note">{pwChecks.length} password check{pwChecks.length === 1 ? '' : 's'} saved. Only scores are kept — never the passwords.</p>
                    </>
                  ) : (
                    <>
                      <p className="aegis-note" style={{ marginTop: 12 }}>No password check saved yet.</p>
                      <Link className="aegis-btn aegis-btn-ghost" href="/password-strength" style={{ marginTop: 12 }}>Test a password</Link>
                    </>
                  )}
                </section>
              </div>

              <section className="aegis-stat">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <p className="lbl">Recent Activity</p>
                  <Link href="/reports" style={{ color: '#326BFF', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>Full history →</Link>
                </div>
                {scans.length === 0 ? (
                  <p className="aegis-note">No URL scans saved yet.</p>
                ) : (
                  <div style={{ marginTop: 10 }}>
                    {scans.slice(0, 6).map((s, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderBottom: i < Math.min(6, scans.length) - 1 ? '1px solid #EAF1F8' : 'none', flexWrap: 'wrap' }}>
                        {s.score >= 50 ? <ShieldAlert size={20} color="#F16B6B" /> : <ShieldCheck size={20} color="#28C6B7" />}
                        <strong style={{ flex: 1, minWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.host}</strong>
                        <span style={{ fontSize: 13, color: '#43566E' }}>{new Date(s.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</span>
                        <span style={{ fontWeight: 800, color: riskColor(s.score), background: '#F7FAFC', border: '1px solid #E2EBF5', borderRadius: 999, padding: '4px 12px', fontSize: 13 }}>{s.score}/100 · {s.level}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
