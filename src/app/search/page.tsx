'use client';

import { AuthGuard } from '@/components/auth-guard';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const TOOLS = [
  { href: '/dashboard', title: 'Security Overview', text: 'Your score, risk breakdown, trend and recent activity from saved checks.' },
  { href: '/scan-url', title: 'URL Scanner', text: 'Score a suspicious link locally with every warning sign explained.' },
  { href: '/password-strength', title: 'Password Safety', text: 'Checklist, entropy estimate and passphrase generator — never stored.' },
  { href: '/reports', title: 'Scan History', text: 'Every saved check in this browser, with a clear-history option.' },
  { href: '/chat', title: 'Safety Chat', text: 'Local assistant for links, OTP scams, passwords and fraud steps.' },
  { href: '/library', title: 'Safety Library', text: 'Plain-language guides linked to the tools that prove each point.' },
  { href: '/settings', title: 'Profile & Security', text: 'Your local workspace details and password update.' },
];

function SearchPageContent() {
  const [q, setQ] = useState('');
  const results = useMemo(
    () => TOOLS.filter(t => `${t.title} ${t.text}`.toLowerCase().includes(q.trim().toLowerCase())),
    [q],
  );
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', maxWidth: 860, margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'grid', gap: 22 }}>
          <div>
            <p className="aegis-kicker">Search SurakshaAI</p>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 14px' }}>Find a tool.</h2>
            <label className="aegis-field">
              Search
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Try “password”, “link”, “history”…" autoComplete="off" />
            </label>
          </div>
          {results.length === 0 ? (
            <div className="aegis-empty">No tool matches “{q}”. Try “password” or “link”.</div>
          ) : (
            <div style={{ display: 'grid', gap: 14 }}>
              {results.map(t => (
                <Link key={t.href} href={t.href} className="aegis-card" style={{ textDecoration: 'none', display: 'block' }}>
                  <h3 style={{ margin: '0 0 6px', color: '#14243A' }}>{t.title}</h3>
                  <p style={{ margin: 0 }}>{t.text}</p>
                </Link>
              ))}
            </div>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function SearchPage() {
  return (
    <AuthGuard>
      <SearchPageContent />
    </AuthGuard>
  );
}
