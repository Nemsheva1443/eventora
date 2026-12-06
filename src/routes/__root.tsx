import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { Show, UserButton } from '@clerk/react'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <div>

      <header>

<h1>Eventora</h1>
      <nav>
        <Show when="signed-out">
<Link to="/signin/$">Anmelden</Link>
<Link to="/signup/$">Registrieren</Link>

</Show>
        <Show when="signed-in"> 
          <Link to="/dashboard">Dashboard</Link>
          <UserButton />
        </Show>
        <Link to="/">Veranstaltungen</Link>
      </nav>

      </header>
      
      <Outlet />
    </div>
  )
}