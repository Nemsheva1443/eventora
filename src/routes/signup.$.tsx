import { SignUp } from '@clerk/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/signup/$')({
  component: SignUpPage,
})

function SignUpPage() {
 return (


  <SignUp
      routing="path"
      path="/signup"
      signInUrl="/signin"
      fallbackRedirectUrl="/dashboard"
 
 />
 ) 
}
