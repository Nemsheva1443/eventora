import { createRootRoute, Link, Outlet, useLocation } from '@tanstack/react-router'
import { Show, UserButton } from '@clerk/react'

export const Route = createRootRoute({
    component: RootComponent,
})

function RootComponent() {

    const location = useLocation()

    const istStartseite = location.pathname === '/'

    const istAuthSeite =
        location.pathname.startsWith('/signin') ||
        location.pathname.startsWith('/signup')

    return (
        <div className={istAuthSeite ? 'website website-auth' : 'website'}>

            <header className={istStartseite ? 'header' : 'header header-kompakt'}>

                <div className="logo">

                    <Link to="/">
                        <h1>Eventora.</h1>
                    </Link>

                    <p>DIE KUNST DES ERLEBENS</p>

                </div>

                <nav className="navigation">

                    <Link to="/">Startseite</Link>

                    <Link to="/" hash="veranstaltungen">
                        Entdecken
                    </Link>

                    <Show when="signed-out">

                        <Link to="/signin/$">Anmelden</Link>

                        <Link to="/signup/$">Registrieren</Link>

                    </Show>

                    <Show when="signed-in">

                        <Link to="/dashboard" hash="favoriten">
                            Favoriten
                        </Link>

                        <Link to="/dashboard" hash="buchungen">
                            Buchungen
                        </Link>

                        <UserButton />

                    </Show>

                </nav>

            </header>

            <Outlet />

            <footer className="footer">

                <div className="footer-grid">

                    <div className="footer-brand">

                        <h2>Eventora.</h2>

                        <p>DIE KUNST DES ERLEBENS</p>

                        <p>Erlebnisse, die in Erinnerung bleiben.</p>

                    </div>

                    <div className="footer-kontakt">

                        <h3>Kontakt</h3>

                        <p>Du hast Fragen oder Anregungen?</p>

                        <p>Wir freuen uns auf deine Nachricht.</p>

                        <a
                            href="mailto:kontakt@example.com"
                            className="kontakt-button"
                        >
                            KONTAKT AUFNEHMEN
                        </a>

                    </div>

                </div>

                <div className="footer-bottom">

                    <p>© 2026 Eventora. — Die Kunst des Erlebens</p>

                </div>

            </footer>

        </div>
    )
}