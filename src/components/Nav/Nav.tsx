'use client';

import clsx from 'clsx';
import { Briefcase, FolderGit2, Layers, Mail, Moon, Newspaper, Sun, User } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks/usePrefersReducedMotion';
import styles from './Nav.module.css';

type Theme = 'light' | 'dark';

const sections = [
  ['About', '#about', User],
  ['Work', '#work', Briefcase],
  ['Projects', '#projects', FolderGit2],
  ['Skills', '#skills', Layers],
  ['Contact', '#contact', Mail],
] as const;

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const getTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

function useTheme(): [Theme, () => void] {
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, getTheme, () => 'dark');

  const toggle = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#f4f7f5' : '#0a0c10');
  };

  return [theme, toggle];
}

export default function Nav() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const onUpdates = pathname === '/updates';
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [theme, toggleTheme] = useTheme();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const themeLabel = theme === 'light' ? 'Light' : 'Dark';

  return (
    <header className={styles.siteHeader} id="top">
      <div className={styles.headerInner}>
        <Link className={styles.logo} href="/">
          purnima<span>/</span>
        </Link>
        <nav className={clsx(styles.siteNav, open && styles.isOpen)} id="site-nav">
          <ul>
            {sections.map(([label, hash, Icon]) => (
              <li key={label}>
                <Link
                  href={onHome ? hash : `/${hash}`}
                  onClick={() => setOpen(false)}
                  onMouseEnter={() => setHovered(label)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(label)}
                  onBlur={() => setHovered(null)}
                >
                  <Icon className={styles.navIcon} size="1.15em" strokeWidth={1.75} aria-hidden="true" />
                  {label}
                  {hovered === label && (
                    <motion.span
                      className={styles.underline}
                      layoutId="nav-underline"
                      transition={{ duration: reduce ? 0 : 0.25, ease: 'easeOut' }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.headerTools}>
          <Link
            className={styles.journeyLink}
            href="/updates"
            aria-label="See my updates"
            aria-current={onUpdates ? 'page' : undefined}
            data-tooltip="Latest updates"
          >
            <Newspaper size={24} strokeWidth={2} aria-hidden="true" />
          </Link>
          <button
            className={styles.themeToggle}
            type="button"
            aria-pressed={theme === 'light'}
            aria-label={`Current theme: ${theme}`}
            data-tooltip={`${themeLabel} theme selected`}
            onClick={toggleTheme}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                style={{ display: 'inline-flex' }}
                initial={reduce ? false : { opacity: 0, rotate: -60, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, rotate: 60, scale: 0.6 }}
                transition={{ duration: reduce ? 0 : 0.18 }}
              >
                {theme === 'light' ? (
                  <Sun size={20} aria-hidden="true" />
                ) : (
                  <Moon size={20} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
          <button
            className={clsx(styles.navToggle, open && styles.isOpen)}
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={styles.burger} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
