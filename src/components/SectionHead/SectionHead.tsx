import styles from './SectionHead.module.css';

interface SectionHeadProps {
  index?: string;
  path: string;
  title: string;
  lede?: string;
}

export default function SectionHead({ index, path, title, lede }: SectionHeadProps) {
  return (
    <header className={styles.sectionHead}>
      <p className="kicker">
        {index ? (
          <>
            <span>{index}</span> /{path}
          </>
        ) : (
          <>/{path}</>
        )}
      </p>
      <h2>{title}</h2>
      {lede && <p className={styles.lede}>{lede}</p>}
    </header>
  );
}
