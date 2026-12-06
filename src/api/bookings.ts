export async function createBooking (booking) {

    const response = await fetch('http://localhost:3000/bookings', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(booking)
    });

    if (!response.ok) {
        throw new Error("Fehler beim Erstellen der Buchung");
        
    }

    return response.json(); 
}

export async function fetchBookings () {
    const response = await fetch (
'http://localhost:3000/bookings')

    
        if (!response.ok) {
        throw new Error ("Fehler beim Laden der Buchungen")
    }           
    return response.json()
    
}

export async function deleteBooking(bookingId: string) {
    const response = await fetch(`http://localhost:3000/bookings/${bookingId}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Fehler beim Löschen der Buchung");
    }

   
}