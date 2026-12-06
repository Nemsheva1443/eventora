import { createFileRoute } from '@tanstack/react-router'
import {useQuery} from '@tanstack/react-query'
import { fetchEvents } from '../api/events'
import { EventCard } from '../components/event.card'
import { useState } from 'react'


export const Route = createFileRoute('/')({
  component: Home,
})


function Home() {

  const [suche, setSuche] = useState('')
  

  const eventsQuery = useQuery (
    {
      queryKey: ['events'],
      queryFn: fetchEvents
    }
  )
  if (eventsQuery.isPending) {

    return <p>Veranstaltungen werden geladen</p>
  }


if (eventsQuery.isError) {

  return <p>die Veranstaltungen wurden nicht geladen</p>
}





const gefilterteEvents = eventsQuery.data.filter(
    (event) => event.titel.toLowerCase().includes(suche.toLowerCase())
)
  return (
    <section>
      <h2>Entdecke dein nächstes Event</h2>
      <input
    placeholder="Veranstaltung suchen..."
    value={suche}
    onChange={e => setSuche(e.target.value)}
/>


      <h2>Alle Veranstaltungen</h2>

      {gefilterteEvents.length === 0 && (
    <p>Keine Veranstaltungen gefunden.</p>
)}

<div className="events-grid">

      {gefilterteEvents.map((event) => {

      return <EventCard key={event.id} event={event} />


})}
</div>

    </section>
  )
}