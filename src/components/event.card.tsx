
import { Link } from "@tanstack/react-router"
import { useContext } from 'react'
import { FavoritenContext } from '../context/Favoriten'
import { useUser } from '@clerk/react'



export function EventCard ({ event }) {
  const { isLoaded, isSignedIn } = useUser()

  const { favoriten, setFavoriten } = useContext(FavoritenContext)
const bereitsFavorit = favoriten.some(
    (favorit) => favorit.id === event.id
)

 function favoritHinzufuegen() {

    if (bereitsFavorit) {
        return
    }

    const neueFavoriten = favoriten.slice()
    neueFavoriten.push(event)
    setFavoriten(neueFavoriten)
}


function favoritEntfernen() {

    const neueFavoriten = favoriten.filter(
        (favorit) => favorit.id !== event.id
    )

    setFavoriten(neueFavoriten)
}

const datum = new Date(event.datum)
const formatiertesDatum = datum.toLocaleDateString('de-DE')

  return (
    <div className="event-card">
    <img src={event.image} alt={event.titel} />
      <h3>{event.titel}</h3>
    {isLoaded && isSignedIn && (
    <button onClick={bereitsFavorit ? favoritEntfernen : favoritHinzufuegen}>
        {bereitsFavorit ? '♥' : '♡'}
    </button>
)}
      <p>{event.Beschreibung}</p>
     <p>{formatiertesDatum}</p>
<p>{event.uhrzeit} Uhr</p>
      <p>{event.Ort}</p>
      <p>{event.preis}</p>
      <p>{event.kategorie}</p>
      <p>FreiePlätze: {event.FreiePlätze}</p>
      <p>maxTeilnehmer: {event.maxTeilnehmer}</p>
      <Link to= "/events/$doener"  params={{ doener: event.id }}>Details</Link>
    </div>
)

}