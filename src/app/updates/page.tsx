import type { Metadata } from 'next';
import Journey from '@/components/Journey/Journey';

const title = 'Updates — Purnima Kumar';

export const metadata: Metadata = {
  title,
  alternates: { canonical: '/updates' },
  openGraph: { title, url: '/updates' },
};

export default function UpdatesPage() {
  return (
    <main id="main">
      <Journey />
    </main>
  );
}
