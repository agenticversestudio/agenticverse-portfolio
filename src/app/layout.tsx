import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'AgenticVerse — AI Agents, Automation & Software Products',
    template: '%s | AgenticVerse',
  },
  description:
    'AgenticVerse builds custom AI agents, automation workflows, web applications, and SaaS products for businesses. AI-first technology company based in India.',
  keywords: ['AI agents', 'automation', 'n8n', 'Next.js', 'SaaS', 'India', 'AgenticVerse'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://agenticverse.in',
    siteName: 'AgenticVerse',
    title: 'AgenticVerse — AI Agents, Automation & Software Products',
    description:
      'AgenticVerse builds custom AI agents, automation workflows, web applications, and SaaS products for businesses.',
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
