import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from '../css/Legal.module.css'

export default function Confidentialite() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <h1>Politique de confidentialité</h1>
        <p className={styles.update}>Version du 7 décembre 2026</p>

        <h2>Responsable du traitement</h2>
        <p>
          ITConnect, LEOTET Loïc, 15 Rue de l'Etoile - 89000 Auxerre.<br />
          Contact : contact@itconnect.example
        </p>

        <h2>Données collectées</h2>
        <ul>
          <li>Identité : prénom, nom</li>
          <li>Coordonnées : adresse e-mail, ville (si renseignée)</li>
          <li>Compte : mot de passe (stocké sous forme chiffrée), rôle choisi
            (particulier, entreprise ou professionnel IT)</li>
          <li>Profil professionnel : spécialité et informations que vous saisissez</li>
          <li>Consentement : date et version de la politique acceptée</li>
        </ul>

        <h2>Finalités</h2>
        <ul>
          <li>Créer et gérer votre compte</li>
          <li>Permettre la mise en relation entre particuliers, entreprises et professionnels IT</li>
          <li>Assurer la sécurité du service</li>
        </ul>

        <h2>Base légale</h2>
        <p>
          Votre consentement, recueilli lors de l'inscription (case à cocher),
          et l'exécution du service que vous demandez.
        </p>

        <h2>Durée de conservation</h2>
        <p>
          Vos données sont conservées tant que votre compte est actif, puis
          supprimées à la suppression du compte ou après une durée, ex. 3 ans
          d'inactivité.
        </p>

        <h2>Destinataires</h2>
        <p>
         Vos données ne sont pas vendues. Les données de votre compte sont accessibles à l'équipe ITConnect. Le site est hébergé par GitHub Pages (GitHub, Inc., États-Unis), qui peut enregistrer des données techniques de connexion, comme votre adresse IP. Les informations de votre profil professionnel sont visibles des autres utilisateurs.</p>

        <h2>Cookies et stockage local</h2>
        <p>
          ITConnect n'utilise pas de cookies de suivi ni de publicité. Un jeton
          de connexion est enregistré dans le stockage local de votre navigateur,
          uniquement pour maintenir votre session.
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous disposez des droits d'accès, de rectification, d'effacement,
          d'opposition, de limitation et de portabilité, ainsi que du droit de
          retirer votre consentement à tout moment. Vous pouvez modifier vos
          informations et supprimer votre compte depuis votre espace personnel,
          ou nous écrire à contact@itconnect.example.
        </p>
        <p>
          En cas de désaccord, vous pouvez introduire une réclamation auprès de
          la CNIL : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.
        </p>
      </main>
      <Footer />
    </div>
  )
}