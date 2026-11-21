import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { journey } from '@/lib/data/profile';
import styles from './Journey.module.css';

export default function Journey() {
  return (
    <Reveal className="section" id="updates">
      <div className="container">
        <SectionHead path="updates" title="updates()" />
        <ol className={styles.timeline}>
          {journey.map((item) => (
            <li key={`${item.when}-${item.title}`}>
              <p className={styles.when}>{item.when}</p>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
