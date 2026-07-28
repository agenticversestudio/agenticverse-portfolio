import type { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';

export const metadata: Metadata = {
  title: 'Portfolio — AgenticVerse',
  description: 'Case studies and selected work from AgenticVerse. AI agents, automation, websites, and software products.',
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
