import { createFileRoute, Navigate, Link } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import { fetchBookings, deleteBooking } from '../api/bookings'
import { useUser } from '@clerk/react'
import { fetchEvents, refreshEvents } from '../api/events'
import { useContext } from 'react'
import { FavoritenContext } from '../context/Favoriten'
import { EventCard } from '../components/event.card'

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})



function Dashboard() {
const {isLoaded, isSignedIn, user} = useUser()
const { favoriten } = useContext(FavoritenContext)


const queryClient = useQueryClient()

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


const stornierungMutation = useMutation({
    mutationFn: async ({ bookingId, event }: any) => {

        await deleteBooking(bookingId)

        await refreshEvents(event.id, event.FreiePlätze + 1)
    },

    onSuccess: async () => {

        await queryClient.invalidateQueries({
            queryKey: ['events']
        })

        await queryClient.invalidateQueries({
            queryKey: ['bookings']
        })
    }
})



if (!isLoaded) {

return (
    <p>wird geladen</p>
) }



if(!isSignedIn) {

    
return <Navigate to="/signin/$" /> 
}


if (bookingsQuery.isPending || eventsQuery.isPending) {
    return <p>Buchungen und Veranstaltungen werden geladen.</p>
}

if (bookingsQuery.isError || eventsQuery.isError) {
    return <p>Fehler beim Laden der Buchungen oder Veranstaltungen</p>
}


const meineBuchungen = bookingsQuery.data.filter(
    (booking) => booking.userId === user.id
)


const heute = new Date()

const bevorstehendeBuchungen = meineBuchungen.filter((booking) => {

    const event = eventsQuery.data.find(
        (event) => event.id === booking.eventId
    )

    if (!event) {
        return false
    }

    const eventDatum = new Date(event.datum + 'T' + event.uhrzeit)
    return eventDatum >= heute
})


const vergangeneBuchungen = meineBuchungen.filter((booking) => {

    const event = eventsQuery.data.find(
        (event) => event.id === booking.eventId
    )

    if (!event) {
        return false
    }

    const eventDatum = new Date(event.datum + 'T' + event.uhrzeit)
    return eventDatum < heute
})


  


return (
  


 <section className="dashboard">
  <h1>Mein Dashboard</h1>
        <h2>Meine Buchungen</h2>
        <p>Verwalte deine gebuchten Veranstaltungen.</p>

        {stornierungMutation.isSuccess && (
    <p>Buchung erfolgreich storniert.</p>
)}

{stornierungMutation.isError && (
    <p>Fehler bei der Stornierung.</p>
)}

{meineBuchungen.length === 0 && (
    <p>Du hast noch keine Buchungen.</p>
)}

        <h3>Bevorstehende Veranstaltungen</h3>

{bevorstehendeBuchungen.length === 0 && (
    <p>Du hast keine bevorstehenden Veranstaltungen.</p>
)}


{bevorstehendeBuchungen.map(booking => {

    const event = eventsQuery.data.find(
        event => event.id === booking.eventId
    )

    if (!event) {
        return null
    }
            return (
               <div className="booking-card" key={booking.id}>
               <h3>{event.titel}</h3>
               <p>Ort: {event.Ort}</p>
                <p>Preis: {event.preis} €</p>
                <p className="freie-plaetze">
    Freie Plätze: {event.FreiePlätze}
</p>
                <Link
    to="/dashboard/bookings/$bookingId"
    params={{ bookingId: booking.id }}
>
    Buchungsdetails ansehen
</Link>
               <button onClick={() => stornierungMutation.mutate({ bookingId: booking.id, event }) } disabled={stornierungMutation.isPending}>
    Buchung stornieren
</button>
                </div>
            )
        })}
<h3>Vergangene Veranstaltungen</h3>

{vergangeneBuchungen.length === 0 && (
    <p>Du hast keine vergangenen Veranstaltungen.</p>
)}

{vergangeneBuchungen.map(booking => {

    const event = eventsQuery.data.find(
        event => event.id === booking.eventId
    )

    if (!event) {
        return null
    }

    return (
        <div className="booking-card" key={booking.id}>
            <h3>{event.titel}</h3>
            <p>Ort: {event.Ort}</p>
            <p>Preis: {event.preis} €</p>

            <Link
                to="/dashboard/bookings/$bookingId"
                params={{ bookingId: booking.id }}
            >
                Buchungsdetails ansehen
            </Link>
        </div>
    )
})}
<h2>Meine Favoriten</h2>

{favoriten.length === 0 && (
    <p>Du hast noch keine Favoriten.</p>
)}

<div className="events-grid">
    {favoriten.map((event) => {
        return <EventCard key={event.id} event={event} />
    })}
</div>

  </section>

   
)

}