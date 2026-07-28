import type { Metadata } from 'next';
import MarketplacePage from './MarketplaceClient';

export const metadata: Metadata = {
  title: 'Marketplace — Products by AgenticVerse',
  description: 'Browse AI agents, automation workflows, SaaS products, and business systems built by AgenticVerse.',
};

export default function Marketplace() {
  return <MarketplacePage />;
}
