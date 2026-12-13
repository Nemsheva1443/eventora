import { useUser } from '@clerk/react'
import { Link } from '@tanstack/react-router'
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'
import { createBooking, fetchBookings } from '../api/bookings'
import { refreshEvents } from '../api/events'

export function BookingButton({ event }) {

    const { isLoaded, isSignedIn, user } = useUser()

    const bookingsQuery = useQuery({
        queryKey: ['bookings'],
        queryFn: fetchBookings,
        enabled: isSignedIn === true
    })

    const queryClient = useQueryClient()

    const buchungMutation = useMutation({

        mutationFn: createBooking,

        onSuccess: async () => {

            await refreshEvents(event.id, event.FreiePlätze - 1)

            await queryClient.invalidateQueries({
                queryKey: ['events']
            })

            await queryClient.invalidateQueries({
                queryKey: ['bookings']
            })
        }
    })

    if (!isLoaded) {
        return <p>Wird geladen</p>
    }

    if (!isSignedIn) {
        return <Link to="/signin/$">Jetzt buchen</Link>
    }

    if (bookingsQuery.isPending) {
        return <p>Buchungen werden geladen...</p>
    }

    if (bookingsQuery.isError) {
        return <p>Buchungen konnten nicht geladen werden.</p>
    }

    const bereitsGebucht = bookingsQuery.data.some(
        booking =>
            booking.eventId === event.id &&
            booking.userId === user.id
    )

    if (bereitsGebucht) {
        return (

            <div className="buchung-status">

                <p className="bereits-gebucht">
                    ✓ Bereits gebucht
                </p>

                <Link
                    to="/dashboard"
                    hash="buchungen"
                    className="buchungen-link"
                >
                    Zu meinen Buchungen
                </Link>

            </div>
        )
    }

    if (event.FreiePlätze <= 0) {
        return (
            <p className="ausgebucht">
                Leider ausgebucht
            </p>
        )
    }

    function handleBooking() {

        const booking = {
            eventId: event.id,
            userId: user.id
        }

        buchungMutation.mutate(booking)
    }

    return (

        <>

            {buchungMutation.isError && (
                <p className="error-message">
                    Buchung fehlgeschlagen!
                </p>
            )}

            <button
                onClick={handleBooking}
                disabled={buchungMutation.isPending}
            >
                {buchungMutation.isPending
                    ? 'Wird gebucht...'
                    : 'Jetzt buchen'}
            </button>

        </>
    )
}