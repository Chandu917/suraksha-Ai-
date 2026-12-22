import { AuthGuard } from '@/components/auth-guard';
import Link from 'next/link';
import { AppSidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { KeyRound, Link2, MessageSquare } from 'lucide-react';

const GUIDES = [
  { icon: <Link2 size={22} />, title: 'Spot a phishing link', text: 'Fake brands stuff hyphens into domains, hide behind raw IPs and punycode, and bait with OTP, prize and verify words. Check the domain letter by letter.', href: '/scan-url', cta: 'Open URL Scanner' },
  { icon: <KeyRound size={22} />, title: 'Passwords that hold', text: 'A 14+ character passphrase, unique per account, plus two-factor authentication. Length beats clever symbols every time.', href: '/password-strength', cta: 'Test a password' },
  { icon: <MessageSquare size={22} />, title: 'OTP and fraud playbook', text: 'Never share an OTP. If money is gone, call 1930 first, inform your bank, then file at cybercrime.gov.in with screenshots.', href: '/chat', cta: 'Ask the safety chat' },
];

function LibraryPageContent() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="aegis-shell">
        <Header />
        <main style={{ padding: 'clamp(20px, 4vw, 40px)', maxWidth: 1080, margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'grid', gap: 24 }}>
          <div>
            <p className="aegis-kicker">Safety Library</p>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: 800, letterSpacing: '-.03em', margin: '8px 0 6px' }}>Plain-language safety guides.</h2>
            <p style={{ color: '#43566E', lineHeight: 1.65, margin: 0 }}>Short, practical, and linked to the tool that proves each point.</p>
          </div>
          <div className="aegis-grid3" style={{ marginTop: 0 }}>
            {GUIDES.map(g => (
              <article className="aegis-card" key={g.title}>
                <div className="aegis-icon">{g.icon}</div>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <Link href={g.href} style={{ color: '#326BFF', fontWeight: 700, textDecoration: 'none', display: 'inline-block', marginTop: 14 }}>{g.cta} →</Link>
              </article>
            ))}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function LibraryPage() {
  return (
    <AuthGuard>
      <LibraryPageContent />
    </AuthGuard>
  );
}
