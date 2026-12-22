'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { KeyRound, Link2, Lock } from 'lucide-react';
import { Logo } from '@/components/icons/logo';

export function AuthShell({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <main className="aegis-auth">
      <section className="aegis-auth-art">
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 11, color: '#fff', textDecoration: 'none', fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 21 }}>
          <Logo className="w-10 h-10" /><span>Suraksha<span style={{ color: '#28C6B7' }}>AI</span></span>
        </Link>
        <div>
          <p className="aegis-kicker" style={{ color: '#28C6B7' }}>Aegis Flow</p>
          <h1>Welcome to Safer Digital Living.</h1>
          <p>
            Your workspace keeps your URL checks and password-health history on this device,
            so your dashboard charts are built from your real activity — never invented numbers.
          </p>
          <div className="aegis-trust" style={{ marginTop: 26 }}>
            <span style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.16)', color: '#EAF2FB' }}><Link2 size={15} color="#28C6B7" /> URL Analysis</span>
            <span style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.16)', color: '#EAF2FB' }}><KeyRound size={15} color="#28C6B7" /> Password Safety</span>
            <span style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.16)', color: '#EAF2FB' }}><Lock size={15} color="#28C6B7" /> Local workspace</span>
          </div>
        </div>
        <p style={{ color: '#8FA9C6', fontSize: 13.5, margin: 0 }}>
          Local workspace: your account and history are saved in this browser only. No confirmation email — sign up and you are in immediately.
        </p>
      </section>
      <section className="aegis-auth-form">
        <div className="aegis-auth-card">
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 32, fontWeight: 800, letterSpacing: '-.02em', margin: '0 0 8px', color: '#14243A' }}>{title}</h2>
          <p style={{ color: '#43566E', lineHeight: 1.6, margin: '0 0 26px' }}>{sub}</p>
          {children}
        </div>
      </section>
    </main>
  );
}
