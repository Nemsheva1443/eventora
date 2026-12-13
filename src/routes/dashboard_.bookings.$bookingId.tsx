import { createFileRoute, Navigate, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useUser } from '@clerk/react'
import { fetchBookings } from '../api/bookings'
import { fetchEvents } from '../api/events'

export const Route = createFileRoute('/dashboard_/bookings/$bookingId')({
    component: BookingDetails,
})

function BookingDetails() {

    const { bookingId } = Route.useParams()

    const { isLoaded, isSignedIn, user } = useUser()

    const bookingsQuery = useQuery({
        queryKey: ['bookings'],
        queryFn: fetchBookings,
        enabled: isSignedIn === true
    })

    const eventsQuery = useQuery({
        queryKey: ['events'],
        queryFn: fetchEvents,
        enabled: isSignedIn === true
    })

    if (!isLoaded) {
        return <p>Wird geladen...</p>
    }

    if (!isSignedIn) {
        return <Navigate to="/signin/$" />
    }

    if (bookingsQuery.isPending || eventsQuery.isPending) {
        return <p>Daten werden geladen...</p>
    }

    if (bookingsQuery.isError || eventsQuery.isError) {
        return <p>Fehler beim Laden der Daten.</p>
    }

    const booking = bookingsQuery.data.find(
        (booking) => booking.id === bookingId &&
                     booking.userId === user.id
    )

    if (!booking) {
        return <p>Buchung nicht gefunden.</p>
    }

    const event = eventsQuery.data.find(
        (event) => event.id === booking.eventId
    )

    if (!event) {
        return <p>Veranstaltung nicht gefunden.</p>
    }

    const datum = new Date(event.datum)
    const formatiertesDatum = datum.toLocaleDateString('de-DE')

    return (
        <section className="booking-details">

            <div className="booking-details-header">

                <p>DEINE PERSÖNLICHE EVENTORA</p>

                <h1>Meine Buchungsdetails</h1>

            </div>

            <div className="booking-details-grid">

                <img
                    className="booking-details-image"
                    src={event.image}
                    alt={event.titel}
                />

                <div className="booking-details-content">

                    <p className="event-kategorie">
                        {event.kategorie} · {event.Ort}
                    </p>

                    <h2>{event.titel}</h2>

                    <p>{event.Beschreibung}</p>

                    <div className="booking-information">

                        <p>Buchungsnummer: {booking.id}</p>

                        <p>Datum: {formatiertesDatum}</p>

                        <p>Uhrzeit: {event.uhrzeit} Uhr</p>

                        <p>Ort: {event.Ort}</p>
                        <p>Veranstaltungsort: {event.veranstaltungsort}</p>

                        <p>Max. Teilnehmer: {event.maxTeilnehmer}</p>

                        <p className="freie-plaetze">
                            Freie Plätze: {event.FreiePlätze}
                        </p>

                    </div>

                    <p className="booking-details-preis">
                        {event.preis} €
                    </p>

                    <Link
                        to="/dashboard"
                        className="hero-button"
                    >
                        Zurück zum Dashboard
                    </Link>

                </div>

            </div>

        </section>
    )
}