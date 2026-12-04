const CONFIRMATION_TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/
const UNSUBSCRIBE_TOKEN_PATTERN = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/

function getSearchToken(search: Record<string, unknown>) {
  return typeof search.token === 'string' ? search.token : null
}

export function validateNewsletterConfirmSearch(search: Record<string, unknown>) {
  const token = getSearchToken(search)
  return {
    token: token && CONFIRMATION_TOKEN_PATTERN.test(token) ? token : null,
  }
}

export function validateNewsletterUnsubscribeSearch(search: Record<string, unknown>) {
  const token = getSearchToken(search)
  return {
    token:
      token && token.length <= 128 && UNSUBSCRIBE_TOKEN_PATTERN.test(token)
        ? token
        : null,
  }
}
