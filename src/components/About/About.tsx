import { Fragment } from 'react';
import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { about } from '@/lib/data/profile';
import clsx from 'clsx';
import styles from './About.module.css';

const now = [
  ['exploring', 'ai-native engineering & system design'],
  ['work', 'simplifying complex financial systems'],
  ['building', "things I'd actually want to use"],
  ['reading', 'fiction, mysteries & romance books'],
  ['off-screen', 'coffee & analog hobbies'],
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
