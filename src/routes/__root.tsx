import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { Show, UserButton } from '@clerk/react'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <div>

      <header className="header">

        <div className="logo">
          <h1>Eventora.</h1>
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

            <Link to="/dashboard">Buchungen</Link>

            <UserButton />
          </Show>

        </nav>

      </header>

      <Outlet />

    </div>
  )
}