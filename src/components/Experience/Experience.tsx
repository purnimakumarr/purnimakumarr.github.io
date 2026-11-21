import Link from 'next/link';
import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { roles } from '@/lib/data/profile';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Reveal className="section" id="work">
      <div className="container">
        <SectionHead index="02" path="work" title="experience()" />
        {roles.map((role) => (
          <article className={styles.role} key={`${role.org}-${role.period}`}>
            <div>
              <p className={styles.roleWhen}>{role.period}</p>
              {role.location && <p className={styles.roleMeta}>{role.location}</p>}
            </div>
            <div>
              <h3>{role.title}</h3>
              <p className={styles.roleOrg}>{role.org}</p>
              <ul className={styles.bullets}>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {role.link && (
                <p className="links">
                  <Link href={role.link.href}>{role.link.label} ↗</Link>
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
