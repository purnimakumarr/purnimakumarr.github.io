import { Fragment } from 'react';
import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { about } from '@/lib/data/profile';
import clsx from 'clsx';
import styles from './About.module.css';

const now = [
  ['building', 'second-brain'],
  ['learning', 'ai-assisted engineering'],
  ['focus', 'becoming a stronger engineer'],
  ['off-screen', 'reading a mystery novel, making coffee, collecting playlists'],
];

export default function About() {
  return (
    <Reveal className="section" id="about">
      <div className={clsx('container', styles.aboutGrid)}>
        <div>
          <SectionHead index="01" path="about" title="about()" />
          <div className={styles.aboutText}>
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <aside className={clsx('card', styles.nowCard)}>
          {now.map(([label, text]) => (
            <Fragment key={label}>
              <p className="kicker">
                <span>{label}</span>/
              </p>
              <p>{text}</p>
            </Fragment>
          ))}
        </aside>
      </div>
    </Reveal>
  );
}
