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

    return (
        <section>
            <h1>Buchungsdetails</h1>

            <h2>{event.titel}</h2>

            <p>Buchungsnummer: {booking.id}</p>
            <p>Beschreibung: {event.Beschreibung}</p>
            <p>Ort: {event.Ort}</p>
            <p>Preis: {event.preis} €</p>
            <p>Freie Plätze: {event.FreiePlätze}</p>

            <Link to="/dashboard">
                Zurück zum Dashboard
            </Link>
        </section>
    )
}