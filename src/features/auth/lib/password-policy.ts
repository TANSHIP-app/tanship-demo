export const AUTH_PASSWORD_MIN_LENGTH = 8

const PASSWORD_LETTER_REGEX = /[A-Za-z]/
const PASSWORD_DIGIT_REGEX = /\d/

export function hasPasswordLetterAndNumber(password: string) {
  return PASSWORD_LETTER_REGEX.test(password) && PASSWORD_DIGIT_REGEX.test(password)
}

export function meetsPasswordPolicy(password: string) {
  return (
    password.length >= AUTH_PASSWORD_MIN_LENGTH &&
    hasPasswordLetterAndNumber(password)
  )
}

export type PasswordStrength = 'weak' | 'medium' | 'strong'

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return 'weak'

  const hasMinLength = password.length >= AUTH_PASSWORD_MIN_LENGTH
  const hasLetter = /[A-Za-z]/.test(password)
  const hasDigit = /\d/.test(password)
  const meetsMinimum = hasMinLength && hasLetter && hasDigit

  if (!meetsMinimum) return 'weak'

  const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password)
  const hasSpecial = /[^A-Za-z0-9]/.test(password)
  const exceedsMinimum = hasMixedCase && (password.length >= 12 || hasSpecial)

  return exceedsMinimum ? 'strong' : 'medium'
}
