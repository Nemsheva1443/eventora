export async function fetchEvents() {
  const response = await fetch('http://localhost:3000/events');
  if (!response.ok){

    throw new Error ("Fehler beim Laden")
  }

  return response.json ()
}


export async function fetchEvent(doener) {

const response = await fetch(`http://localhost:3000/events/${doener}`);
if (!response.ok){

    throw new Error ("Fehler beim Laden")
  }

  return response.json ()

}


 export async function refreshEvents (eventId, freiePlaetze) {

    const response = await fetch(`http://localhost:3000/events/${eventId}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ FreiePlätze: freiePlaetze })
    });

    if (!response.ok) {
        throw new Error("Fehler bei der Aktualisierung der freie Plätze");
        
    }
    return response.json(); 
}