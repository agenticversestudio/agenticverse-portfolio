import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact — AgenticVerse',
  description:
    'Get in touch with AgenticVerse to discuss your AI, automation, or web development project. We respond within 24 hours.',
};

export default function ContactPage() {
  return <ContactClient />;
}
