import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchEvents } from '../api/events'
import { EventCard } from '../components/event.card'
import { useState } from 'react'

export const Route = createFileRoute('/')({
    component: Home,
})

function Home() {

    const [suche, setSuche] = useState('')
    const [kategorie, setKategorie] = useState('Alle')
    const [sortierung, setSortierung] = useState('')

    const eventsQuery = useQuery({
        queryKey: ['events'],
        queryFn: fetchEvents
    })

    if (eventsQuery.isPending) {
        return <p>Veranstaltungen werden geladen</p>
    }

    if (eventsQuery.isError) {
        return <p>Die Veranstaltungen wurden nicht geladen.</p>
    }

    const gefilterteEvents = eventsQuery.data.filter(
        (event) => kategorie === 'Alle' || event.kategorie === kategorie
    )

    const gesuchteEvents = gefilterteEvents.filter(
        (event) => event.titel.toLowerCase().includes(suche.toLowerCase())
    )

    const sortierteEvents = [...gesuchteEvents]

    if (sortierung === 'preisAufsteigend') {
        sortierteEvents.sort((a, b) => a.preis - b.preis)
    }

    if (sortierung === 'preisAbsteigend') {
        sortierteEvents.sort((a, b) => b.preis - a.preis)
    }

    return (
        <main>

            <section className="hero">

                <div className="hero-text">

                    <p className="hero-edition">
                        DIE DEZEMBER-EDITION
                    </p>

                    <h2>
                        Entdecke.<br />
                        Erlebe.<br />
                        <span>Genieße.</span>
                    </h2>

                    <p className="hero-description">
                        Erlebnisse, die in Erinnerung bleiben.
                    </p>

                    <a href="#veranstaltungen" className="hero-button">
                        EVENTS ENTDECKEN
                    </a>

                </div>

                <img
                    className="hero-image"
                    src="/images/theater.jpg"
                    alt="Ein elegantes Theater mit roten Samtsitzen"
                />

            </section>

            <section id="veranstaltungen">

                <h2>Entdecke dein nächstes Event</h2>

                <div className="event-filter">

                    <input
                        placeholder="Veranstaltung suchen..."
                        value={suche}
                        onChange={e => setSuche(e.target.value)}
                    />

                    <select
                        value={kategorie}
                        onChange={e => {
                            setKategorie(e.target.value)
                            setSuche('')
                        }}
                    >
                        <option value="Alle">Alle Kategorien</option>
                        <option value="Musik">Musik</option>
                        <option value="Kochkurs">Kochkurs</option>
                        <option value="Sport">Sport</option>
                        <option value="Kultur">Kultur</option>
                        <option value="Food">Food</option>
                    </select>

                    <select
                        value={sortierung}
                        onChange={e => setSortierung(e.target.value)}
                    >
                        <option value="">Sortieren nach</option>
                        <option value="preisAufsteigend">
                            Preis aufsteigend
                        </option>
                        <option value="preisAbsteigend">
                            Preis absteigend
                        </option>
                    </select>

                </div>

                <h2>Alle Veranstaltungen</h2>

                {sortierteEvents.length === 0 && (
                    <p>Keine Veranstaltungen gefunden.</p>
                )}

                <div className="events-grid">

                    {sortierteEvents.map((event) => {
                        return <EventCard key={event.id} event={event} />
                    })}

                </div>

            </section>

        </main>
    )
}