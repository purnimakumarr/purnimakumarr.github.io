import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import poster from '@/assets/explorecsr-poster.png';
import SectionHead from '@/components/SectionHead/SectionHead';
import styles from './page.module.css';

const title = 'exploreCSR Research Poster — Purnima Kumar';

export const metadata: Metadata = {
  title,
  alternates: { canonical: '/explorecsr-poster' },
  openGraph: { title, url: '/explorecsr-poster' },
};

export default function ExploreCsrPosterPage() {
  return (
    <main id="main" className="section">
      <div className="container">
        <SectionHead
          path="explorecsr"
          title="poster()"
          lede="Medical Image Analysis and Classification, presented at exploreCSR 2023-2024 (Google Research mentorship program, IIT Roorkee)."
        />
        <figure className={styles.figure}>
          <Image
            src={poster}
            alt="Research poster: Medical Image Analysis and Classification, exploreCSR 2023-2024"
            sizes="(max-width: 1080px) 100vw, 1080px"
            priority
          />
        </figure>
      </div>
    </main>
  );
}
