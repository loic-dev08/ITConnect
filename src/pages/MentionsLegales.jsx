import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from '../css/Legal.module.css'

export default function MentionsLegales() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <h1>Mentions légales</h1>
        <p className={styles.update}>Dernière mise à jour : 30 décembre 2026</p>

        <h2>Éditeur du site</h2>
        <p>
          ITConnect — projet pédagogique réalisé dans le cadre de la formation
          Développeur Web et Web Mobile au sein de Centre Européen de Formation,
          19-21 Rue Nicolas Appert, 59650 Villeneuve D'Ascq.<br />
          Contact :contact@itconnect.example 
        </p>

        <h2>Directeur de la publication</h2>
        <p>LEOTET Loïc</p>

        <h2>Hébergeur</h2>
        <p>
          Le front-end du site est hébergé par GitHub Pages : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Téléphone : +1 877 448 4820.<br />
          Site : https://pages.github.com <br />
          L'API et la base de données de ce projet pédagogique fonctionnent uniquement en local.<br />
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          Les contenus du site (textes, logo, éléments graphiques) sont la
          propriété de l'éditeur, sauf mention contraire. Toute reproduction
          sans autorisation est interdite.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Le traitement de vos données est décrit dans notre{' '}
          <a href="#/politique-de-confidentialite">politique de confidentialité</a>.
        </p>
      </main>
      <Footer />
    </div>
  )
}