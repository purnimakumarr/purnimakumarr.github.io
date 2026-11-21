import { SiGithub, SiInstagram, SiLeetcode, SiX } from '@icons-pack/react-simple-icons';
import type { ComponentType } from 'react';
import { FaLinkedin } from 'react-icons/fa6';
import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { profile, socials } from '@/lib/data/profile';
import clsx from 'clsx';
import styles from './Contact.module.css';

// simple-icons dropped the LinkedIn mark, so it comes from Font Awesome (same glyph as before).
const icons: Record<string, { Icon: ComponentType<{ color?: string; 'aria-hidden'?: boolean }>; color: string }> = {
  GitHub: { Icon: SiGithub, color: '#ffffff' },
  LinkedIn: { Icon: FaLinkedin, color: '#0077B5' },
  LeetCode: { Icon: SiLeetcode, color: '#FFA116' },
  X: { Icon: SiX, color: '#ffffff' },
  Instagram: { Icon: SiInstagram, color: '#FF0069' },
};

export default function Contact() {
  return (
    <Reveal className="section" id="contact">
      <div className={clsx('container', styles.contactGrid)}>
        <div>
          <SectionHead index="06" path="contact" title="contact()" />
          <div className={styles.contactBlock}>
            <p className="kicker">
              <span>email</span>/
            </p>
            <a className={styles.contactEmail} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <div className={styles.contactBlock}>
            <p className="kicker">
              <span>based</span>/
            </p>
            <p>{profile.location}</p>
          </div>
        </div>
        <ul className={styles.socials}>
          {socials.map((item) => {
            const brand = icons[item.label];
            return (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className={styles.socialIcon}>
                    {brand && <brand.Icon color={brand.color} aria-hidden />}
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}
