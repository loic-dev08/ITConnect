import { Link } from 'react-router-dom'
import styles from '../css/Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>
        <span className={styles.logoIt}>IT</span>
        <span className={styles.logoConnect}>Connect</span>
      </div>
      <p className={styles.copyright}>© 2026 ITConnect — Tous droits réservés</p>
      <nav className={styles.legalLinks} aria-label="Liens légaux">
        <Link to="/mentions-legales">Mentions légales</Link>
        <Link to="/politique-de-confidentialite">Politique de confidentialité</Link>
      </nav>
      <p className={styles.tagline}>
        Mise en relation de professionnels IT · Melun · Sens · Auxerre - Montereau - Montpellier - Bordeaux
      </p>
    </footer>
  )
}