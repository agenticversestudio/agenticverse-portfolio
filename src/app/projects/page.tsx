import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects — Prototypes & Experiments',
  description:
    'Fast, AI-assisted prototypes and experiments built for the fun of building them. Not every one becomes a client project, but every one is real and working.',
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
