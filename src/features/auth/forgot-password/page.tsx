import { ForgotPasswordForm1 } from "./components/forgot-password-form-1"

export default function ForgotPasswordPage({
  redirect = null,
}: {
  redirect?: string | null
}) {
  return <ForgotPasswordForm1 redirect={redirect} />
}
