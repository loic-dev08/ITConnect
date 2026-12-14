import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from '../css/Dashboard.module.css'

const ROLE_LABELS = {
  particulier: 'Particulier',
  entreprise: 'Entreprise',
  professionnel: 'Professionnel IT',
  admin: 'Administrateur',
}

// ── Statistiques calculées à partir des demandes réelles (API) ──
function calculerStats(role, demandes, statsAdmin) {
  if (role === 'admin') {
    return [
      { label: 'Utilisateurs',     value: statsAdmin?.utilisateurs ?? 0 },
      { label: 'Professionnels',   value: statsAdmin?.professionnels ?? 0 },
      { label: 'Demandes actives', value: statsAdmin?.demandesActives ?? 0 },
      { label: 'Avis publiés',     value: statsAdmin?.avis ?? 0 },
    ]
  }

  const enAttente = demandes.filter(d => d.statut === 'En attente').length
  const enCours   = demandes.filter(d => d.statut === 'En cours').length
  const terminees = demandes.filter(d => d.statut === 'Terminée').length

  if (role === 'professionnel') {
    return [
      { label: 'Demandes reçues',    value: demandes.length },
      { label: 'En attente',         value: enAttente },
      { label: 'Missions en cours',  value: enCours },
      { label: 'Missions terminées', value: terminees },
    ]
  }

  const pros = new Set(
    demandes.map(d => d.professionnel?.id).filter(Boolean)
  ).size

  return [
    { label: 'Demandes envoyées',  value: demandes.length },
    { label: 'Demandes en cours',  value: enCours },
    { label: 'Pros contactés',     value: pros },
    { label: 'Demandes terminées', value: terminees },
  ]
}

// ── Activité récente : les 3 dernières demandes ──
function calculerActivites(role, demandes) {
  return [...demandes]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 3)
    .map(d => {
      const u = d.professionnel?.user
      const nomPro = `${u?.prenom || ''} ${u?.nom || ''}`.trim()
      return {
        id: d.id,
        icon: '📋',
        color: 'blue',
        titre: role === 'professionnel'
          ? `Demande : ${d.objet}`
          : `Demande envoyée à ${nomPro}`,
        meta: `${d.objet} · ${new Date(d.created_at).toLocaleDateString('fr-FR')}`,
        statut: d.statut,
      }
    })
}

function getNavItems(role) {
  const demandesPath = role === 'professionnel' ? '/dashboard/demandes' : '/dashboard/mes-demandes'
  return [
    { id: 'apercu',     label: 'Aperçu',      icon: '📊' },
    { id: 'demandes',   label: role === 'professionnel' ? 'Demandes reçues' : 'Mes demandes', icon: '📋', path: demandesPath },
    { id: 'messages',   label: 'Messages',    icon: '💬' },
    { id: 'profil',     label: 'Mon profil',  icon: '👤', path: '/dashboard/profil' },
    { id: 'avis',       label: 'Avis',        icon: '⭐' },
    { id: 'parametres', label: 'Paramètres',  icon: '⚙️' },
  ]
}

function StatusBadge({ statut }) {
  const map = {
    'En attente': styles.statusEnAttente,
    'En cours':   styles.statusEnCours,
    'Terminé':    styles.statusTermine,
    'Terminée':   styles.statusTermine,
  }
  return <span className={`${styles.activityStatus} ${map[statut] || ''}`}>{statut}</span>
}

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState('apercu')
  const [user, setUser]           = useState(null)
  const [demandes, setDemandes]   = useState([])
  const [statsAdmin, setStatsAdmin] = useState(null)
  const [loading, setLoading]     = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    async function chargerProfil() {
      const token = localStorage.getItem('token')
      if (!token) {
        navigate('/connexion')
        return
      }

      try {
        const res = await api.get('/auth/me')
        setUser(res.data.user)
        localStorage.setItem('user', JSON.stringify(res.data.user))

        // Les données du tableau de bord sont chargées dans leur propre try/catch :
        // une erreur ici ne doit pas déconnecter l'utilisateur.
        try {
          if (res.data.user.role === 'admin') {
            const resA = await api.get('/admin/stats')
            setStatsAdmin(resA.data.stats)
          } else {
            const resD = await api.get('/demandes')
            setDemandes(resD.data.demandes || [])
          }
        } catch {
          setDemandes([])
          setStatsAdmin(null)
        }
      } catch (err) {
        // Token invalide ou expiré → déconnexion et retour à la page de connexion
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/connexion')
      } finally {
        setLoading(false)
      }
    }

    chargerProfil()
  }, [navigate])

  if (loading) {
    return <div className={styles.page}>Chargement…</div>
  }

  if (!user) {
    return null
  }

  const role = user?.role || 'particulier'
  const initiales = `${user?.prenom?.[0] || ''}${user?.nom?.[0] || ''}`
  const stats = calculerStats(role, demandes, statsAdmin)
  const activites = calculerActivites(role, demandes)
  const navItems = getNavItems(role)
  const demandesPath = role === 'professionnel' ? '/dashboard/demandes' : '/dashboard/mes-demandes'

  return (
    <div className={styles.page}>
      <Navbar />

      <div className={styles.container}>

        {/* ── En-tête ── */}
        <div className={styles.headerRow}>
          <div>
            <h1 className={styles.welcome}>Bonjour {user.prenom} 👋</h1>
            <p className={styles.welcomeSub}>Voici un aperçu de votre activité sur ITConnect</p>
          </div>
          <span className={styles.roleBadge}>{ROLE_LABELS[role]}</span>
        </div>

        {/* ── Sidebar ── */}
        <aside className={styles.sidebar} aria-label="Navigation du tableau de bord">
          <div className={styles.sidebarProfile}>
            <div className={styles.avatar}>{initiales || '?'}</div>
            <div>
              <p className={styles.profileName}>{user.prenom} {user.nom}</p>
              <p className={styles.profileRole}>{ROLE_LABELS[role]}</p>
            </div>
          </div>

          {navItems.map(item => {
            const isActive = activeNav === item.id
            const className = `${styles.navItem} ${isActive ? styles.navItemActive : ''}`

            // Si l'item a un path → NavLink avec navigation réelle
            if (item.path) {
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                  }
                  onClick={() => setActiveNav(item.id)}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  {item.label}
                </NavLink>
              )
            }

            // Sinon → bouton simple (pas encore de page dédiée)
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={className}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
              </button>
            )
          })}
        </aside>

        {/* ── Contenu principal ── */}
        <main className={styles.main}>

          {/* Statistiques */}
          <div className={styles.statsGrid}>
            {stats.map((s, i) => (
              <div key={i} className={styles.statCard}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Activité récente */}
          <section className={styles.card} aria-labelledby="activite-title">
            <div className={styles.cardHeader}>
              <h2 id="activite-title" className={styles.cardTitle}>Activité récente</h2>
              <NavLink to={demandesPath} className={styles.cardLink}>Voir tout →</NavLink>
            </div>

            {activites.length > 0 ? (
              <div className={styles.activityList}>
                {activites.map(a => (
                  <div key={a.id} className={styles.activityItem}>
                    <div className={`${styles.activityIcon} ${styles[`activityIcon${a.color[0].toUpperCase()}${a.color.slice(1)}`]}`}>
                      {a.icon}
                    </div>
                    <div className={styles.activityBody}>
                      <p className={styles.activityTitle}>{a.titre}</p>
                      <p className={styles.activityMeta}>{a.meta}</p>
                    </div>
                    <StatusBadge statut={a.statut} />
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.emptyState}>Aucune activité récente pour le moment.</p>
            )}
          </section>

        </main>
      </div>

      <Footer />
    </div>
  )
}
