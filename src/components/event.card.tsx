
import { Link } from "@tanstack/react-router"
export function EventCard ({ event }) {
return (
    <div className="event-card">
    <img src={event.image} alt={event.titel} />
      <h3>{event.titel}</h3>
      <p>{event.beschreibung}</p>
      <p>{event.datum}</p>
      <p>{event.ort}</p>
      <p>{event.preis}</p>
      <p>{event.kategorie}</p>
      <p>FreiePlätze: {event.FreiePlätze}</p>
      <p>maxTeilnehmer: {event.maxTeilnehmer}</p>
      <Link to= "/events/$doener"  params={{ doener: event.id }}>Details</Link>
    </div>
)

}