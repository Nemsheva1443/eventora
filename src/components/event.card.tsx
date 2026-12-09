import { Link } from '@tanstack/react-router'
import { useContext } from 'react'
import { FavoritenContext } from '../context/Favoriten'
import { useUser } from '@clerk/react'
import { BookingButton } from './booking'

export function EventCard({ event, showDetails = true }) {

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
        <div className={showDetails ? 'event-card' : 'event-card event-card-detail'}>

            <img src={event.image} alt={event.titel} />

            <div className="event-content">

                <p className="event-kategorie">
                    {event.kategorie} · {event.Ort}
                </p>

                <div className="event-title">

                    <h3>{event.titel}</h3>

                    {isLoaded && isSignedIn && (
                        <button
                            className="favorit-button"
                            onClick={bereitsFavorit ? favoritEntfernen : favoritHinzufuegen}
                        >
                            {bereitsFavorit ? '♥' : '♡'}
                        </button>
                    )}

                </div>

                <p>{event.Beschreibung}</p>

                <p>{formatiertesDatum} · {event.uhrzeit} Uhr</p>

                <p className="event-preis">
                    {event.preis} €
                </p>

                <p className="freie-plaetze">
                    Freie Plätze: {event.FreiePlätze}
                </p>

                <p>Max. Teilnehmer: {event.maxTeilnehmer}</p>

                <div className="event-actions">

                    {showDetails && (
                        <Link
                            to="/events/$doener"
                            params={{ doener: event.id }}
                        >
                            Details
                        </Link>
                    )}

                    <BookingButton event={event} />

                </div>

            </div>

        </div>
    )
}