'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Logo } from './icons/logo';
import { useAuth } from '@/lib/auth-context';

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const getTitle = () => {
    if (pathname.startsWith('/dashboard')) return 'Security Overview';
    if (pathname.startsWith('/chat')) return 'Safety Chat';
    if (pathname.startsWith('/scan-url')) return 'URL Scanner';
    if (pathname.startsWith('/password-strength')) return 'Password Safety';
    if (pathname.startsWith('/reports')) return 'Scan History';
    if (pathname.startsWith('/library')) return 'Library';
    if (pathname.startsWith('/search')) return 'Search';
    if (pathname.startsWith('/settings')) return 'Profile & Security';
    return 'SurakshaAI';
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-[#E2EBF5] px-4 backdrop-blur-xl bg-[#F7FAFC]/85 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 20, fontWeight: 800, letterSpacing: '-.02em', color: '#14243A', margin: 0 }}>{getTitle()}</h1>
        <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.14em', color: '#28C6B7', margin: 0 }}>AEGIS FLOW · LOCAL WORKSPACE</p>
      </div>
      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 border border-[#D5E3F2] bg-white hover:bg-[#DCEBFF]/60 transition-all">
              <Logo className="w-6 h-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white border-[#E2EBF5] rounded-xl p-2 min-w-[220px] shadow-xl">
            <DropdownMenuLabel className="px-3 py-2">
              <span style={{ display: 'block', fontWeight: 700, color: '#14243A' }}>{user.name}</span>
              <span style={{ display: 'block', fontSize: 12, fontWeight: 500, color: '#43566E' }}>{user.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#EAF1F8] my-1" />
            <DropdownMenuItem asChild className="rounded-lg px-3 py-2 focus:bg-[#DCEBFF] focus:text-[#326BFF] cursor-pointer">
              <Link href="/settings" className="flex items-center w-full">Profile &amp; Security</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={logout} className="rounded-lg px-3 py-2 focus:bg-[#FFF1F1] focus:text-[#D64545] cursor-pointer text-[#D64545]">
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Link href="/login" className="aegis-btn" style={{ padding: '9px 16px', fontSize: 14 }}>Sign in</Link>
      )}
    </header>
  );
}
