import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchEvent } from '../api/events'
import { EventCard } from '../components/event.card'
import { BookingButton } from '../components/booking'


export const Route = createFileRoute('/events/$doener')({
  component: EventDetails,
})

function EventDetails() {
    const {doener} = Route.useParams()

    function loadEvent() {
  return fetchEvent(doener)
}

const eventQuery = useQuery (
{
queryKey: ['events', doener],
queryFn: loadEvent
   }
  
      )
      if (eventQuery.isPending) {
    
        return <p>Veranstaltung wird geladen</p>

      }
    
    
    if (eventQuery.isError) {
    
      return <p>die Veranstaltung wurde nicht geladen</p>

    }
 



const veranstaltung = eventQuery.data
return (

<div>

<h2>Veranstaltungsdetails</h2>
    <EventCard event ={veranstaltung} />
    <BookingButton event = {veranstaltung} />
  
</div>
    

) 

}

    

