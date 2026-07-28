import type { Metadata } from 'next';
import ServicesPageClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Services — AgenticVerse',
  description:
    'Custom AI agents, automation workflows, web development, and SEO/GEO services. AgenticVerse builds intelligent systems for your business.',
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
