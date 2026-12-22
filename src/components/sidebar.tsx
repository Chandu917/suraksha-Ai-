'use client';

import {
  Sidebar, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter,
} from '@/components/ui/sidebar';
import { BarChart3, KeyRound, LayoutDashboard, Link2, LogOut, MessageSquare, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Logo } from '@/components/icons/logo';

const NAV = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/scan-url', label: 'URL Scanner', icon: Link2 },
  { href: '/password-strength', label: 'Password Safety', icon: KeyRound },
  { href: '/reports', label: 'Scan History', icon: BarChart3 },
  { href: '/chat', label: 'Safety Chat', icon: MessageSquare },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r border-[#E2EBF5] bg-white">
      <SidebarHeader className="border-b border-[#E2EBF5] p-5">
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
          <Logo className="w-9 h-9" />
          <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 19, letterSpacing: '-.02em', color: '#14243A' }}>
            Suraksha<span style={{ color: '#326BFF' }}>AI</span>
          </span>
        </Link>
        <p style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '.16em', color: '#28C6B7', marginTop: 6 }}>AEGIS FLOW</p>
      </SidebarHeader>

      <SidebarMenu className="flex-1 px-3 py-5 gap-1">
        {NAV.map(item => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
                className="h-11 rounded-xl text-[#43566E] transition-all duration-200 hover:bg-[#DCEBFF]/60 hover:text-[#14243A] data-[active=true]:bg-[#DCEBFF] data-[active=true]:text-[#326BFF] data-[active=true]:font-bold"
              >
                <item.icon className="size-[18px]" />
                <span className="text-sm font-medium">{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>

      <SidebarFooter className="border-t border-[#E2EBF5] p-4">
        {user && (
          <div style={{ padding: '2px 6px 12px' }}>
            <p style={{ fontWeight: 700, fontSize: 14, color: '#14243A', margin: 0 }}>{user.name}</p>
            <p style={{ fontSize: 12, color: '#43566E', margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email} · Local workspace</p>
          </div>
        )}
        <div className="flex items-center justify-between gap-3">
          <Link href="/settings" className="flex items-center gap-2 text-sm font-medium text-[#43566E] hover:text-[#326BFF] transition-colors">
            <Settings className="size-4" /><span>Settings</span>
          </Link>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FBD3D3] bg-[#FFF1F1] text-[#D64545] hover:bg-[#FFE3E3] transition-all"
            title="Sign out" onClick={logout}
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
