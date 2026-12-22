import { useState } from 'react'
import EventCard from '../components/EventCard.jsx'
import { currentUser } from '../data/currentUser.js'
import { events } from '../data/events.js'
import './CalendarPage.css'

function CalendarPage() {
  const [presences, setPresences] = useState({})

  function handlePresenceChange(eventId, value) {
    setPresences((current) => ({ ...current, [eventId]: value }))
  }

  const visibleEvents = events.filter(
    (event) =>
      event.groupId === null || currentUser.groupIds.includes(event.groupId),
  )

  const sortedEvents = [...visibleEvents].sort(
    (a, b) => new Date(a.start) - new Date(b.start),
  )

  return (
    <>
      <h1>Calendrier</h1>
      <p>Tu vois les événements de ton club et ceux de tes groupes.</p>

      {sortedEvents.length === 0 ? (
        <p>Aucun événement à venir.</p>
      ) : (
        <ul className="events">
          {sortedEvents.map((event) => (
            <li key={event.id}>
              <EventCard
                event={event}
                presence={presences[event.id] ?? null}
                onPresenceChange={handlePresenceChange}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default CalendarPage