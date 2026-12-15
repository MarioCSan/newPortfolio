import { Certificate } from '../data/certificates'
import { useTranslation } from '../hooks/useTranslation'
import { useAppContext } from '../context/AppContext'
import { Language } from '../data/translations'
import styles from './CertificateCard.module.css'

const DATE_LOCALES: Record<Language, string> = { es: 'es-ES', en: 'en-US' }

function formatDate(isoDate: string, language: Language): string {
  const date = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return isoDate
  return date.toLocaleDateString(DATE_LOCALES[language], { day: 'numeric', month: 'long', year: 'numeric' })
}

interface CertificateCardProps {
  certificate: Certificate
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  const t = useTranslation()
  const { language } = useAppContext()

  return (
    <article className={styles.card}>
      {certificate.image && (
        <div className={styles.imageWrapper}>
          <img src={certificate.image} alt={certificate.name} className={styles.image} />
        </div>
      )}

      <div className={styles.content}>
        <h4>{certificate.name}</h4>
        <p className={styles.issuer}>{certificate.issuer}</p>

        <div className={styles.dates}>
          <span className={styles.date}>
            {t.certs.issued}: <strong>{formatDate(certificate.issueDate, language)}</strong>
          </span>
          {certificate.expiryDate && (
            <span className={styles.date}>
              {t.certs.expires}: <strong>{formatDate(certificate.expiryDate, language)}</strong>
            </span>
          )}
        </div>

        {certificate.credentialUrl && (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {t.certs.viewCred}
          </a>
        )}
      </div>
    </article>
  )
}
