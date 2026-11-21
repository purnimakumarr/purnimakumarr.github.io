import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { awards, certifications, education } from '@/lib/data/profile';
import styles from './Education.module.css';

export default function Education() {
  return (
    <Reveal className="section" id="education">
      <div className="container">
        <SectionHead index="05" path="education" title="education()" />
        <div>
          {education.map((item) => (
            <article className={styles.eduRow} key={item.degree}>
              <p className={styles.when}>{item.year}</p>
              <div className={styles.eduBody}>
                <h3>{item.degree}</h3>
                <p className={styles.detail}>{item.detail}</p>
              </div>
              <p className={styles.school}>{item.school}</p>
              <p className={styles.score}>{item.score}</p>
            </article>
          ))}
        </div>
        <div className={styles.eduSplit}>
          <div>
            <h3 className={styles.subhead}>certifications</h3>
            <ul>
              {certifications.map((item) => (
                <li className={styles.cert} key={item.name}>
                  <p className={styles.itemTitle}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.name}
                      </a>
                    ) : (
                      item.name
                    )}
                  </p>
                  <p>{item.meta}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.subhead}>volunteering &amp; awards</h3>
            <ul>
              {awards.map((item) => (
                <li className={styles.award} key={item.title}>
                  <p className={styles.itemTitle}>{item.title}</p>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
