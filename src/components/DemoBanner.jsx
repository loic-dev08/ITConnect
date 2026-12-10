export default function DemoBanner() {
  const apiConfiguree = Boolean(import.meta.env.VITE_API_URL)
  if (!import.meta.env.PROD || apiConfiguree) return null

  return (
    
    <div
      role="status"
      style={{
        background: '#FFF4D6',
        color: '#5B4300',
        padding: '10px 16px',
        textAlign: 'center',
        fontSize: 14,
      }}
    >
      Version de démonstration : l'API et la base de données ne sont pas connectées
      à ce site. Le projet complet fonctionne en local (voir le dépôt GitHub).
    </div>
  )
}