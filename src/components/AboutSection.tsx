import { about } from '../data/about'
import { useTranslation } from '../hooks/useTranslation'
import styles from './AboutSection.module.css'

export function AboutSection() {
  const t = useTranslation()

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* Profile Image */}
          <div className={styles.imageColumn}>
            <div className={styles.profileImageWrapper}>
              <img
                src={about.profileImage}
                alt={about.name}
                className={styles.profileImage}
              />
            </div>
          </div>

          {/* Bio Content */}
          <div className={styles.contentColumn}>
            <h2>{t.about.title}</h2>
            <p className={styles.title}>{t.about.subtitle}</p>

            <div className={styles.bio}>
              {t.about.bio.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph.trim()}</p>
              ))}
            </div>

            {/* How I work */}
            <div className={styles.values}>
              <h3>{t.about.howIWork}</h3>
              <ol className={styles.valuesList}>
                {t.about.steps.map((step, idx) => (
                  <li key={step.title} className={styles.valueItem}>
                    <span className={styles.stepNumber} aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
