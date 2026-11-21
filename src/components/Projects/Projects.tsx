import clsx from 'clsx';
import Image from 'next/image';
import Reveal from '@/components/Reveal/Reveal';
import SectionHead from '@/components/SectionHead/SectionHead';
import { github, projects, type Project } from '@/lib/data/profile';
import { projectImages } from '@/lib/data/project-images';
import styles from './Projects.module.css';

function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const image = project.image ? projectImages[project.image] : undefined;

  return (
    <article className={clsx('card', styles.project, large && styles.projectLg)}>
      {image && (
        <div className={styles.projectImage}>
          <Image
            src={image}
            alt={project.imageAlt ?? `${project.name} preview`}
            sizes="(max-width: 720px) 100vw, 520px"
          />
        </div>
      )}

      <div>
        <p className={styles.tag}>{project.tag}/</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className={styles.chips}>
          {project.stack.map((item) => (
            <li className="chip" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="links">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            Live ↗
          </a>
        )}
        <a href={project.source} target="_blank" rel="noopener noreferrer">
          Source ↗
        </a>
      </div>
    </article>
  );
}

const bySize = (size: Project['size']) => projects.filter((project) => project.size === size);

export default function Projects() {
  return (
    <Reveal className="section" id="projects">
      <div className="container">
        <SectionHead index="03" path="projects" title="projects()" />
        <div className={styles.projectsStack}>
          <div className={styles.projectList}>
            {bySize('lg').map((project) => (
              <ProjectCard project={project} large key={project.name} />
            ))}
          </div>
          <div className={styles.projectGrid}>
            {bySize('md').map((project) => (
              <ProjectCard project={project} key={project.name} />
            ))}
          </div>
          <div className={styles.minorGrid}>
            {bySize('sm').map((project) => (
              <ProjectCard project={project} key={project.name} />
            ))}
          </div>
        </div>
        <p className={styles.more}>
          <a href={`${github.url}?tab=repositories`} target="_blank" rel="noopener noreferrer">
            More fun stuff on GitHub ↗
          </a>
        </p>
      </div>
    </Reveal>
  );
}
