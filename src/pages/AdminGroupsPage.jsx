import { useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import FormField from '../components/FormField.jsx'
import { groups } from '../data/groups.js'
import { members } from '../data/members.js'
import { roleLabels } from '../data/roles.js'
import './AdminGroupsPage.css'

function GroupCard({ group, allMembers, onAdd, onRemove }) {

  const [selectedId, setSelectedId] = useState('')

  const groupMembers = allMembers.filter((member) =>
    member.groupIds.includes(group.id),
  )

  const candidates = allMembers.filter(
    (member) => !member.groupIds.includes(group.id),
  )
  const count = groupMembers.length

  function handleSubmit(event) {
    event.preventDefault()
    if (!selectedId) return
    onAdd(Number(selectedId), group.id)
    setSelectedId('')
  }

  return (
    <Card as="section">
      <Badge>{group.sport}</Badge>
      <h2 className="group__name">{group.name}</h2>
      <p className="group__count">
        {count} membre{count > 1 ? 's' : ''}
      </p>

      <ul className="group__members">
        {groupMembers.map((member) => (
          <li key={member.id} className="group__member">
            <span>
              {member.name}
              {member.role !== 'member' && (
                <span className="group__role">
                  {' '}
                  · {member.title ?? roleLabels[member.role]}
                </span>
              )}
            </span>
            <Button
              variant="secondary"
              aria-label={`Retirer ${member.name} du groupe ${group.name}`}
              onClick={() => onRemove(member.id, group.id)}
            >
              Retirer
            </Button>
          </li>
        ))}
      </ul>

      {candidates.length > 0 ? (
        <form onSubmit={handleSubmit}>
          <FormField
            label="Ajouter une personne"
            as="select"
            value={selectedId}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            <option value="">Choisis une personne</option>
            {candidates.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </FormField>
          <Button type="submit" disabled={!selectedId}>
            Ajouter au groupe
          </Button>
        </form>
      ) : (
        <p>Tout le monde est déjà dans ce groupe.</p>
      )}
    </Card>
  )
}

function AdminGroupsPage() {
  const [memberList, setMemberList] = useState(members)

  function addToGroup(memberId, groupId) {
    setMemberList((list) =>
      list.map((member) =>
        member.id === memberId && !member.groupIds.includes(groupId)
          ? { ...member, groupIds: [...member.groupIds, groupId] }
          : member,
      ),
    )
  }

  function removeFromGroup(memberId, groupId) {
    setMemberList((list) =>
      list.map((member) =>
        member.id === memberId
          ? {
              ...member,
              groupIds: member.groupIds.filter((id) => id !== groupId),
            }
          : member,
      ),
    )
  }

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

      {groups.map((group) => (
        <GroupCard
          key={group.id}
          group={group}
          allMembers={memberList}
          onAdd={addToGroup}
          onRemove={removeFromGroup}
        />
      ))}
    </>
  )
}

export default AdminGroupsPage