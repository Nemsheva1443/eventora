import { SignIn } from '@clerk/react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/signin/$')({
    component: SignInPage,
})

function SignInPage() {
    return (
        <div className="auth-container">

            <div className="auth-navigation">

                <Link to="/signin/$" className="auth-active">
                    Anmelden
                </Link>

                <Link to="/signup/$">
                    Registrieren
                </Link>

            </div>

            <SignIn
                routing="path"
                path="/signin"
                signUpUrl="/signup"
                fallbackRedirectUrl="/dashboard"
            />

        </div>
    )
}