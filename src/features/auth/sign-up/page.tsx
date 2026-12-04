import { SignupForm1 } from "./components/signup-form-1"

export default function SignUpPage({
  showGoogleAuth = false,
  redirect = null,
}: {
  showGoogleAuth?: boolean
  redirect?: string | null
}) {
  return <SignupForm1 showGoogleAuth={showGoogleAuth} redirect={redirect} />
}
