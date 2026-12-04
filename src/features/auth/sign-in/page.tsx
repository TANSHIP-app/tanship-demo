import { LoginForm1 } from "./components/login-form-1"

export default function SignInPage({
  showGoogleAuth = false,
  redirect = null,
}: {
  showGoogleAuth?: boolean
  redirect?: string | null
}) {
  return <LoginForm1 showGoogleAuth={showGoogleAuth} redirect={redirect} />
}
