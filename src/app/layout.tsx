import '@/lib/localStorage-polyfill';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/lib/auth-context';

export const metadata: Metadata = {
  metadataBase: new URL('https://surakshai.vercel.app'),
  title: {
    default: 'SurakshaAI — Your Digital World. Protected Intelligently.',
    template: `%s | SurakshaAI`,
  },
  description: 'Check suspicious links and password strength in your browser, with the reasons shown. Built by Gujjala Ganga Chandu.',
  keywords: ['Cybersecurity India', 'phishing check', 'URL safety', 'password strength', 'online safety'],
  authors: [{ name: 'Gujjala Ganga Chandu' }],
  openGraph: {
    title: 'SurakshaAI — Your Digital World. Protected Intelligently.',
    description: 'Check a link before you click. URL risk and password checks with clear reasons, running locally in your browser.',
    images: [{ url: '/favicon.svg', width: 64, height: 64, alt: 'SurakshaAI logo' }],
    url: 'https://surakshai.vercel.app',
    type: 'website',
    siteName: 'SurakshaAI',
  },
  twitter: {
    card: 'summary',
    title: 'SurakshaAI — Protected Intelligently',
    description: 'Check suspicious links and password strength locally, with the reasons shown.',
    images: ['/favicon.svg'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://surakshai.vercel.app" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
