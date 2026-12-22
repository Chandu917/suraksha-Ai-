'use client'

import { useAuth } from '@/lib/auth-context'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'

/**
 * Workspace pages are never shown to guests.
 * Signed-out visitors are sent to the sign-in page first, with a safe
 * `next` return path so a successful sign-in lands where they asked to go.
 */
export function AuthGuard({ children }: { children: ReactNode }) {
    const { user, isLoading } = useAuth()
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        if (!isLoading && !user) {
            const next = pathname && pathname.startsWith('/') ? pathname : '/dashboard'
            router.replace(`/login?next=${encodeURIComponent(next)}`)
        }
    }, [user, isLoading, router, pathname])

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#F7FAFC' }}>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: '#326BFF', borderTopColor: 'transparent' }} />
                    <p className="text-sm font-bold uppercase tracking-widest" style={{ color: '#43566E' }}>
                        {isLoading ? 'Checking your workspace…' : 'Taking you to sign in…'}
                    </p>
                </div>
            </div>
        )
    }

    return <>{children}</>
}
