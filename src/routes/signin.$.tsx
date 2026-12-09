import { SignIn } from '@clerk/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/signin/$')({
    component: RouteComponent,
})

function RouteComponent() {
    return <SignInPage />
}

function SignInPage() {
    return (
        <div className="auth-container">

            <SignIn
                routing="path"
                path="/signin"
                signUpUrl="/signup"
                fallbackRedirectUrl="/dashboard"
            />

        </div>
    )
}