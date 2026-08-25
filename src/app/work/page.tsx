import type { Metadata } from 'next';
import WorkClient from './WorkClient';

export const metadata: Metadata = {
  title: 'Work — All Projects',
  description:
    'Every system Jaggu built — from live hotel booking engines to AI voice agents, ERPs, SaaS products, and automation pipelines.',
};

export default function WorkPage() {
  return <WorkClient />;
}
