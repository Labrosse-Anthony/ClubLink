import Badge from './Badge.jsx'
import Card from './Card.jsx'
import { getGroupName } from '../data/groups.js'
import './EventCard.css'

const typeLabels = {
  training: 'Entraînement',
  match: 'Match',
  event: 'Événement',
}

const dayFormatter = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
const timeFormatter = new Intl.DateTimeFormat('fr-FR', {
  hour: '2-digit',
  minute: '2-digit',
})

function EventCard({ event }) {
  const start = new Date(event.start)
  const end = new Date(event.end)

  return (
    <Card>
      <div className="event__badges">
        <Badge>{typeLabels[event.type]}</Badge>
        <Badge>{getGroupName(event.groupId)}</Badge>
      </div>
      <h2 className="event__title">{event.title}</h2>
      <p className="event__when">
        <time dateTime={event.start} className="event__day">
          {dayFormatter.format(start)}
        </time>{' '}
        · {timeFormatter.format(start)} – {timeFormatter.format(end)}
      </p>
      <p className="event__place">Lieu : {event.place}</p>
    </Card>
  )
}

export default EventCard