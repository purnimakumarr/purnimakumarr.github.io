import Image from 'next/image';
import portrait from '@/assets/portrait.jpeg';
import { profile } from '@/lib/data/profile';
import type { LiveStats } from '@/lib/stats';
import StatsCounter from './StatsCounter';
import clsx from 'clsx';
import styles from './Hero.module.css';

interface HeroProps {
  stats: LiveStats;
}

export default function Hero({ stats }: HeroProps) {
  const items = [
    { value: stats.leetcode.solved, label: 'LeetCode solved' },
    { value: stats.github.repos, label: 'public repos' },
    { value: stats.github.contributions, label: 'GitHub contributions' },
    { text: '2 yrs', label: 'engineering experience' },
  ];

  return (
    <section className={styles.hero}>
      <div className={clsx('container', styles.heroGrid)}>
        <div>
          <p className={styles.status}>{profile.status}</p>
          <h1>
            Purnima
            <br />
            Kumar
          </h1>
          <p className={styles.heroLead}>{profile.lead}</p>
        </div>
        <figure className={styles.portrait}>
          <div className={styles.portraitFrame}>
            <Image
              src={portrait}
              alt="Portrait of Purnima Kumar"
              priority
              sizes="(max-width: 720px) 80vw, 360px"
            />
            <span className={clsx(styles.tick, styles.tickTl)} aria-hidden="true" />
            <span className={clsx(styles.tick, styles.tickTr)} aria-hidden="true" />
            <span className={clsx(styles.tick, styles.tickBl)} aria-hidden="true" />
            <span className={clsx(styles.tick, styles.tickBr)} aria-hidden="true" />
          </div>
          <figcaption>portrait.jpg</figcaption>
        </figure>
      </div>
      <div className="container">
        <div className={styles.stats}>
          {items.map((item) => (
            <div className={styles.stat} key={item.label}>
              <p className={styles.statValue}>
                {item.value !== undefined ? <StatsCounter value={item.value} /> : item.text}
              </p>
              <p className={styles.statLabel}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
