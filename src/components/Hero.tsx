import { useTranslation } from '../hooks/useTranslation'
import styles from './Hero.module.css'

export function Hero() {
  const t = useTranslation()

  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <h1>{t.hero.headline}</h1>
          <p className={styles.subtitle}>{t.hero.subtitle}</p>
          <div className={styles.cta}>
            <a href="mailto:canalessanchezmario@gmail.com" className="btn">
              {t.hero.cta}
            </a>
            <a
              href="https://github.com/mariocsan"
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              {t.hero.github}
            </a>
          </div>
        </div>

        <div className={styles.highlight}>
          <div className={styles.card}>
            <div className={styles.stat}>
              <span className={styles.value}>5+</span>
              <span className={styles.label}>{t.hero.yearsExp}</span>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.stat}>
              <span className={styles.value}>{t.hero.searchTimeValue}</span>
              <span className={styles.label}>{t.hero.searchTime}</span>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.stat}>
              <span className={styles.value}>{t.hero.reportTimeValue}</span>
              <span className={styles.label}>{t.hero.reportTime}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
