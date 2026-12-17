import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { groups } from '../data/groups.js'
import { members } from '../data/members.js'
import { posts } from '../data/posts.js'
import './AdminPage.css'

function AdminPage() {
  const stats = [
    { label: 'Membres', value: members.length },
    { label: 'Groupes', value: groups.length },
    { label: 'Annonces', value: posts.length },
  ]

  return (
    <>
      <h1>Tableau de bord</h1>
      <p className="admin__club">Club Démo · Tennis et padel</p>

      <h2>En un coup d'œil</h2>
      <ul className="stats">
        {stats.map((stat) => (
          <Card as="li" key={stat.label}>
            <p className="stat__number">{stat.value}</p>
            <p className="stat__label">{stat.label}</p>
          </Card>
        ))}
      </ul>

      <h2>Outils</h2>
      <Card>
        <h3>Groupes</h3>
        <p>Consulte les groupes du club et les personnes qui en font partie.</p>
        <Button to="/admin/groupes">Gérer les groupes</Button>
      </Card>
      <Card>
        <h3>Publier une annonce</h3>
        <p>Informe tout le club ou un groupe en quelques clics.</p>
        <Button to="/annonces/nouvelle" variant="secondary">
          Nouvelle annonce
        </Button>
      </Card>
      <Card>
        <h3>Calendrier</h3>
        <p>Entraînements, matchs et événements du club.</p>
        <Button to="/calendrier" variant="secondary">
          Voir le calendrier
        </Button>
      </Card>
    </>
  )
}

export default AdminPage