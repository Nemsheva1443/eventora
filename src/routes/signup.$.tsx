import { SignUp } from '@clerk/react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/signup/$')({
    component: SignUpPage,
})

function SignUpPage() {
    return (
        <div className="auth-container">

            <div className="auth-navigation">

                <Link to="/signin/$">
                    Anmelden
                </Link>

                <Link to="/signup/$" className="auth-active">
                    Registrieren
                </Link>

            </div>

            <SignUp
                routing="path"
                path="/signup"
                signInUrl="/signin"
                fallbackRedirectUrl="/dashboard"
            />

        </div>
    )
}