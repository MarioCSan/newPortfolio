import { Project } from '../data/projects'
import { useTranslation } from '../hooks/useTranslation'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslation()
  const { title, description, caseStudy } = project

  return (
    <article className={styles.card}>
      {project.featured && <div className={styles.featured}>{t.projects.featured}</div>}

      {project.image && (
        <img src={project.image} alt={title} className={styles.image} />
      )}

      <div className={styles.content}>
        <h3>{title}</h3>
        {caseStudy ? (
          <dl className={styles.caseStudy}>
            <div>
              <dt>{t.projects.problem}</dt>
              <dd>{caseStudy.problem}</dd>
            </div>
            <div>
              <dt>{t.projects.solution}</dt>
              <dd>{caseStudy.solution}</dd>
            </div>
            <div>
              <dt>{t.projects.result}</dt>
              <dd>{caseStudy.result}</dd>
            </div>
          </dl>
        ) : (
          <p>{description}</p>
        )}

        {project.metrics && project.metrics.length > 0 && (
          <div className={styles.metrics}>
            {project.metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <span className={styles.metricValue}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag primary">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {!project.corporate && (project.github || project.privateRepo) && (
        <footer className={styles.footer}>
          {project.privateRepo && (
            <span className={styles.privateRepo}>
              <span aria-hidden="true">🔒</span> {t.projects.privateRepo}
            </span>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              {project.privateRepo ? t.projects.viewPublicPart : t.projects.viewGithub}
            </a>
          )}
        </footer>
      )}
    </article>
  )
}
