import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'AgenticVerse — Building India\'s AI Empire',
    template: '%s | AgenticVerse',
  },
  description:
    'Jaggu (Jagatmohan Padhan) — Founder of AgenticVerse. 10+ years building custom AI agents, automation systems, SaaS products, and software platforms. Based in Odisha, India.',
  keywords: ['AI agents', 'automation', 'n8n', 'Next.js', 'SaaS', 'India', 'AgenticVerse', 'Jaggu', 'Jagatmohan', 'vibe coder', 'full-stack'],
  icons: {
    icon: [
      { url: '/images/logo/logo-mark.png', type: 'image/png' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/images/logo/logo-mark.png',
    apple: '/images/logo/logo-mark.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://agenticverse.in',
    siteName: 'AgenticVerse',
    title: 'AgenticVerse — Building India\'s AI Empire',
    description:
      'Jaggu builds custom AI agents, automation workflows, SaaS products, and full-stack software platforms. 10+ years of craft from Odisha, India.',
    images: [{ url: 'https://agenticverse.in/images/logo/logo-full.png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var saved = localStorage.getItem('theme');
                var active = saved;
                if (!saved || saved === 'system') {
                  active = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                }
                document.documentElement.setAttribute('data-theme', active);
                document.documentElement.style.colorScheme = active;
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main style={{ paddingTop: '68px' }}>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
