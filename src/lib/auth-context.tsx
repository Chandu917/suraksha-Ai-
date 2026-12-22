'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'

interface User { name: string; email: string }
interface Account { name: string; email: string; salt: string; hash: string }
type Result = { success: boolean; error?: string; created?: boolean }

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<Result>
  signup: (name: string, email: string, password: string) => Promise<Result>
  resetPassword: (email: string, password: string) => Promise<Result>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)
const ACCOUNTS_KEY = 'suraksha_accounts_v2'
const USER_KEY = 'suraksha_user'

async function hashPassword(salt: string, password: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('')
}
function newSalt(): string {
  const a = new Uint8Array(16)
  crypto.getRandomValues(a)
  return Array.from(a).map(b => b.toString(16).padStart(2, '0')).join('')
}
function loadAccounts(): Account[] {
  try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]') } catch { return [] }
}
function saveAccounts(a: Account[]) { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(a)) }
const norm = (email: string) => email.trim().toLowerCase()

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    try {
      const stored = localStorage.getItem(USER_KEY)
      if (stored) setUser(JSON.parse(stored))
    } catch { /* ignore */ }
    setIsLoading(false)
    const onStorage = (e: StorageEvent) => {
      if (e.key === USER_KEY) {
        try { setUser(e.newValue ? JSON.parse(e.newValue) : null) } catch { setUser(null) }
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const startSession = (u: User) => {
    setUser(u)
    localStorage.setItem(USER_KEY, JSON.stringify(u))
  }

  const createAccount = async (name: string, email: string, password: string): Promise<Account> => {
    const salt = newSalt()
    const account: Account = { name, email, salt, hash: await hashPassword(salt, password) }
    saveAccounts([...loadAccounts().filter(a => a.email !== email), account])
    return account
  }

  const validate = (email: string, password: string): string | null => {
    if (!email || !password) return 'Please fill in all fields.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.'
    if (password.length < 6) return 'Password must be at least 6 characters.'
    return null
  }

  const login = async (rawEmail: string, password: string): Promise<Result> => {
    const email = norm(rawEmail)
    const err = validate(email, password)
    if (err) return { success: false, error: err }
    try {
      const account = loadAccounts().find(a => a.email === email)
      if (!account) {
        // First time on this browser: create the local workspace and sign in immediately.
        const name = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
        const created = await createAccount(name, email, password)
        startSession({ name: created.name, email })
        return { success: true, created: true }
      }
      if ((await hashPassword(account.salt, password)) !== account.hash) {
        return { success: false, error: 'Wrong password for this local workspace. Use “Reset local password” below to set a new one.' }
      }
      startSession({ name: account.name, email })
      return { success: true }
    } catch {
      return { success: false, error: 'Something went wrong in this browser. Please try again.' }
    }
  }

  const signup = async (name: string, rawEmail: string, password: string): Promise<Result> => {
    const email = norm(rawEmail)
    if (!name.trim()) return { success: false, error: 'Please enter your name.' }
    const err = validate(email, password)
    if (err) return { success: false, error: err }
    try {
      if (loadAccounts().some(a => a.email === email)) {
        return { success: false, error: 'A local workspace with this email already exists in this browser — sign in instead.' }
      }
      const account = await createAccount(name.trim(), email, password)
      startSession({ name: account.name, email })
      return { success: true, created: true }
    } catch {
      return { success: false, error: 'Something went wrong in this browser. Please try again.' }
    }
  }

  const resetPassword = async (rawEmail: string, password: string): Promise<Result> => {
    const email = norm(rawEmail)
    const err = validate(email, password)
    if (err) return { success: false, error: err }
    try {
      const existing = loadAccounts().find(a => a.email === email)
      const name = existing?.name || email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
      const account = await createAccount(name, email, password)
      startSession({ name: account.name, email })
      return { success: true }
    } catch {
      return { success: false, error: 'Something went wrong in this browser. Please try again.' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(USER_KEY)
    router.replace('/login')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, resetPassword, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
