import { profile } from '@/lib/data/profile';
import clsx from 'clsx';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.siteFooter}>
      <div className={clsx('container', styles.footerInner)}>
        <p>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top">purnima/</a>
      </div>
    </footer>
  );
}
