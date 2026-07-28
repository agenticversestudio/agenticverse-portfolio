import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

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
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ paddingTop: '68px' }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
