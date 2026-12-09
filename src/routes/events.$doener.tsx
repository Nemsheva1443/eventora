import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchEvent } from '../api/events'
import { EventCard } from '../components/event.card'

export const Route = createFileRoute('/events/$doener')({
    component: EventDetails,
})

function EventDetails() {

    const { doener } = Route.useParams()

    function loadEvent() {
        return fetchEvent(doener)
    }

    const eventQuery = useQuery({
        queryKey: ['events', doener],
        queryFn: loadEvent
    })

    if (eventQuery.isPending) {
        return <p>Veranstaltung wird geladen</p>
    }

    if (eventQuery.isError) {
        return <p>Die Veranstaltung wurde nicht geladen.</p>
    }

    const veranstaltung = eventQuery.data

    return (
        <section className="veranstaltungsdetails">

            <div className="veranstaltungsdetails-header">

                <p>DEIN NÄCHSTES BESONDERES ERLEBNIS</p>

                <h1>Veranstaltungsdetails</h1>

            </div>

            <EventCard
                event={veranstaltung}
                showDetails={false}
            />

            <Link
                to="/"
                hash="veranstaltungen"
                className="zurueck-link"
            >
                ← Zurück zu Veranstaltungen
            </Link>

        </section>
    )
}