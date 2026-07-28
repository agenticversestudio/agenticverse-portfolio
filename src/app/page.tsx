import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'AgenticVerse — We build AI systems that take work off your team',
  description:
    'Websites, automation, AI workers and business software designed around how your business actually works.',
};

export default function Home() {
  return <HomeClient />;
}
