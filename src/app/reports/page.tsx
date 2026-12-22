'use client';

import { AuthGuard } from '@/components/auth-guard';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { KeyRound, Link2, ShieldAlert, ShieldCheck, Trash2 } from 'lucide-react';
import { loadPwChecks, loadScans, type PwRecord, type ScanRecord } from '@/lib/security';

const riskColor = (score: number) => (score >= 50 ? '#F16B6B' : score >= 25 ? '#E8A13A' : '#28C6B7');
const fmt = (at: number) => new Date(at).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

function ReportsPageContent() {
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [pwChecks, setPwChecks] = useState<PwRecord[]>([]);

  useEffect(() => {
    setScans(loadScans());
    setPwChecks(loadPwChecks());
  }, []);

  const clearAll = () => {
    localStorage.removeItem('suraksha_scans');
    localStorage.removeItem('suraksha_pw_checks');
    setScans([]);
    setPwChecks([]);
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', maxWidth: 960, margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'grid', gap: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <p className="aegis-kicker">Scan History · This browser only</p>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 6px' }}>
                Your checks, on record.
              </h2>
              <p style={{ color: '#43566E', lineHeight: 1.65, margin: 0, maxWidth: 620 }}>
                Only host names, scores and times are kept here. Full links with query strings and
                passwords are never stored.
              </p>
            </div>
            {(scans.length > 0 || pwChecks.length > 0) && (
              <button className="aegis-btn aegis-btn-ghost" onClick={clearAll}><Trash2 size={15} /> Clear history</button>
            )}
          </div>

          <section className="aegis-stat">
            <p className="lbl">URL checks · {scans.length}</p>
            {scans.length === 0 ? (
              <div className="aegis-empty" style={{ marginTop: 16 }}>
                No URL checks saved yet.
                <div style={{ marginTop: 16 }}><Link className="aegis-btn" href="/scan-url"><Link2 size={16} /> Scan a URL</Link></div>
              </div>
            ) : (
              <div style={{ marginTop: 8 }}>
                {scans.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 0', borderBottom: i < scans.length - 1 ? '1px solid #EAF1F8' : 'none', flexWrap: 'wrap' }}>
                    {s.score >= 50 ? <ShieldAlert size={20} color="#F16B6B" /> : <ShieldCheck size={20} color="#28C6B7" />}
                    <strong style={{ flex: 1, minWidth: 170, overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.host}</strong>
                    <span style={{ fontSize: 13, color: '#43566E' }}>{fmt(s.at)}</span>
                    <span style={{ fontWeight: 800, color: riskColor(s.score), background: '#F7FAFC', border: '1px solid #E2EBF5', borderRadius: 999, padding: '4px 12px', fontSize: 13 }}>{s.score}/100 · {s.level}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="aegis-stat">
            <p className="lbl">Password checks · {pwChecks.length}</p>
            {pwChecks.length === 0 ? (
              <div className="aegis-empty" style={{ marginTop: 16 }}>
                No password checks saved yet.
                <div style={{ marginTop: 16 }}><Link className="aegis-btn" href="/password-strength"><KeyRound size={16} /> Test a password</Link></div>
              </div>
            ) : (
              <div style={{ marginTop: 8 }}>
                {pwChecks.map((p, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '13px 0', borderBottom: i < pwChecks.length - 1 ? '1px solid #EAF1F8' : 'none', flexWrap: 'wrap' }}>
                    <KeyRound size={19} color="#326BFF" />
                    <strong style={{ minWidth: 90 }}>{p.label}</strong>
                    <div className="aegis-bar" style={{ flex: 1, minWidth: 140 }}><i style={{ width: `${p.score}%` }} /></div>
                    <span style={{ fontWeight: 800 }}>{p.score}%</span>
                    <span style={{ fontSize: 13, color: '#43566E' }}>{fmt(p.at)}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function ReportsPage() {
  return (
    <AuthGuard>
      <ReportsPageContent />
    </AuthGuard>
  );
}
