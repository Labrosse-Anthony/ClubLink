import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Card from '../components/Card.jsx'
import { groups } from '../data/groups.js'
import { members } from '../data/members.js'
import './AdminGroupsPage.css'


const roleLabels = {
  admin: 'Administrateur',
  coach: 'Entraîneur',
  member: 'Membre',
}

function AdminGroupsPage() {
  return (
    <>
      <p>
        <Link to="/admin">← Retour au tableau de bord</Link>
      </p>
      <h1>Groupes</h1>
      <p>
        Les membres voient les annonces de leurs groupes, en plus de celles de
        la vie du club.
      </p>

      {groups.map((group) => {
        // Les membres dont la liste de groupes contient ce groupe
        const groupMembers = members.filter((member) =>
          member.groupIds.includes(group.id),
        )
        const count = groupMembers.length

        return (
          <Card as="section" key={group.id}>
            <Badge>{group.sport}</Badge>
            <h2 className="group__name">{group.name}</h2>
            <p className="group__count">
              {count} membre{count > 1 ? 's' : ''}
            </p>
            <ul className="group__members">
              {groupMembers.map((member) => (
                <li key={member.id}>
                  {member.name}
                  {member.role !== 'member' && (
                    <span className="group__role">
                      {' '}
                      · {roleLabels[member.role]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        )
      })}
    </>
  )
}

export default AdminGroupsPage