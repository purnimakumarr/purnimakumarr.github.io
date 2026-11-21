import type { CSSProperties } from 'react';
import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { leetcode as leetcodeProfile, skillGroups } from '@/lib/data/profile';
import type { LeetCodeStats } from '@/lib/stats';
import clsx from 'clsx';
import styles from './Skills.module.css';

const pastels: Record<string, { bg: string; edge: string; ink: string }> = {
  "JavaScript (ES6+)": { bg: "#fff4cc", edge: "#c8960a", ink: "#6d5200" },
  TypeScript: { bg: "#dbeafe", edge: "#3b6fd8", ink: "#1e40af" },
  Java: { bg: "#ffe4d6", edge: "#e07a45", ink: "#9a3412" },
  React: { bg: "#d7f7f8", edge: "#1aa3ad", ink: "#0f6e75" },
  "Next.js": { bg: "#ece9f6", edge: "#6d6590", ink: "#3f3a5a" },
  "Redux Toolkit": { bg: "#f3e8ff", edge: "#9333ea", ink: "#6b21a8" },
  HTML5: { bg: "#ffe0d6", edge: "#e15b4a", ink: "#9f2d2d" },
  CSS3: { bg: "#e0f2fe", edge: "#0284c7", ink: "#075985" },
  "Node.js": { bg: "#dcfce7", edge: "#22a34a", ink: "#166534" },
  "Express.js": { bg: "#e7f8ef", edge: "#3d8b62", ink: "#14532d" },
  "REST APIs": { bg: "#e8f0d8", edge: "#6b8f2a", ink: "#3f6212" },
  MongoDB: { bg: "#e5f8e8", edge: "#2f9e44", ink: "#166534" },
  "Microsoft SQL Server": { bg: "#fde8e8", edge: "#e11d48", ink: "#9f1239" },
  Playwright: { bg: "#fde7f3", edge: "#db2777", ink: "#9d174d" },
  "Microsoft Azure": { bg: "#dff3ff", edge: "#0284c7", ink: "#075985" },
  Cursor: { bg: "#efe7ff", edge: "#7c3aed", ink: "#5b21b6" },
  "Data Structures & Algorithms": { bg: "#fff1e6", edge: "#ea580c", ink: "#9a3412" },
  DBMS: { bg: "#e0f7f4", edge: "#0f9b8e", ink: "#115e59" },
  "Computer Networks": { bg: "#e8eefc", edge: "#3b5bdb", ink: "#1e3a8a" },
  "Operating Systems": { bg: "#f3efe4", edge: "#a1864a", ink: "#5c4a1f" },
};

const defaultTone = { bg: '#eef1f4', edge: '#6b7280', ink: '#374151' };

const chipStyle = (name: string) => {
  const tone = pastels[name] ?? defaultTone;
  return { '--chip': tone.bg, '--chip-edge': tone.edge, '--chip-ink': tone.ink } as CSSProperties;
};

interface SkillsProps {
  leetcode: LeetCodeStats;
}

export default function Skills({ leetcode }: SkillsProps) {
  const bars = [
    { label: 'Easy', count: leetcode.easy, color: 'var(--easy)' },
    { label: 'Medium', count: leetcode.medium, color: 'var(--medium)' },
    { label: 'Hard', count: leetcode.hard, color: 'var(--hard)' },
  ];

  return (
    <Reveal className="section" id="skills">
      <div className="container">
        <SectionHead index="04" path="skills" title="skills()" />
        <div className={styles.skillsLayout}>
          <div className={styles.skillGroups}>
            {skillGroups.map((group) => (
              <article className={clsx('card', styles.skillGroup)} key={group.name}>
                <h3>{group.name}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li className={clsx('chip', styles.skillChip)} style={chipStyle(item)} key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <article className={clsx('card', styles.leetcode)}>
            <h3>leetcode</h3>
            <p className={styles.leetcodeTotal}>
              <strong>{leetcode.solved}</strong>
              <span>solved</span>
            </p>
            {bars.map((bar) => (
              <div className={styles.barRow} key={bar.label}>
                <span>{bar.label}</span>
                <span className={styles.bar} aria-hidden="true">
                  <span
                    style={
                      {
                        '--w': `${leetcode.solved ? (bar.count / leetcode.solved) * 100 : 0}%`,
                        '--bar': bar.color,
                      } as CSSProperties
                    }
                  />
                </span>
                <span>{bar.count}</span>
              </div>
            ))}
            <ul className={styles.badges}>
              {leetcode.badges.map((badge) => (
                <li className={styles.badge} key={badge}>
                  {badge}
                </li>
              ))}
            </ul>
            <p className="links">
              <a href={leetcodeProfile.url} target="_blank" rel="noopener noreferrer">
                {leetcodeProfile.username} ↗
              </a>
            </p>
          </article>
        </div>
      </div>
    </Reveal>
  );
}
