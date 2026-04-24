const STORAGE_KEY = 'typecraft_sessions'
const MAX_SESSIONS = 20

function safeParseSessions(raw) {
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(s => s && typeof s === 'object')
      .map(s => ({
        date: typeof s.date === 'string' ? s.date : null,
        wpm: Number.isFinite(s.wpm) ? s.wpm : null,
        accuracy: Number.isFinite(s.accuracy) ? s.accuracy : null,
        totalErrors: Number.isFinite(s.totalErrors) ? s.totalErrors : null,
      }))
      .filter(s => s.date && s.wpm !== null && s.accuracy !== null && s.totalErrors !== null)
  } catch {
    return []
  }
}

export function getSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return safeParseSessions(raw)
  } catch {
    return []
  }
}

export function saveSession(session) {
  try {
    const current = getSessions()
    const next = [session, ...current].slice(0, MAX_SESSIONS)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    return next
  } catch {
    return getSessions()
  }
}

