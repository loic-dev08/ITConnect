import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from '../css/Legal.module.css'

export default function MentionsLegales() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <h1>Mentions légales</h1>
        <p className={styles.update}>Dernière mise à jour : 7 décembre 2026</p>

        <h2>Éditeur du site</h2>
        <p>
          ITConnect — projet pédagogique réalisé dans le cadre de la formation
          [NOM DE LA FORMATION] au sein de [NOM DU CENTRE DE FORMATION],
          [ADRESSE].<br />
          Contact : [EMAIL DE CONTACT]
        </p>

        <h2>Directeur de la publication</h2>
        <p>[NOM ET PRÉNOM]</p>

        <h2>Hébergeur</h2>
        <p>
          [NOM DE L'HÉBERGEUR], [ADRESSE], [TÉLÉPHONE]<br />
          Site : [URL DE L'HÉBERGEUR]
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