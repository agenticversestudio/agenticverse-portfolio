import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About — Jaggu (Jagatmohan Padhan)',
  description:
    'Jaggu — founder of AgenticVerse. 10+ years building software since 2016 from Bargarh, Odisha. Vibe coder, AI architect, empire builder.',
};

export default function AboutPage() {
  return <AboutClient />;
}
