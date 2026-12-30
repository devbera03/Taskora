import type { Metadata } from 'next';
import { LandingPage } from '@/components/landing/LandingPage';

export const metadata: Metadata = {
  title: 'Taskora | One workspace built to plan & ship',
  description:
    'Taskora connects your tasks, spaces, and conversations in one workspace so your team can plan, track, and ship its best work together.',
};

export default function Home() {
  return <LandingPage />;
}
