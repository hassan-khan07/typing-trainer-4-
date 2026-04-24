import { SNIPPETS } from '../data/snippets'

/**
 * generateDailySnippet()
 *
 * Returns the same snippet for the entire day, changes every day.
 * Fully deterministic — no randomness, no backend.
 *
 * How it works:
 *   1. Get today's date string e.g. "Mon Apr 14 2026"
 *   2. Hash it into a stable number using a simple djb2-style hash
 *   3. Use hash % SNIPPETS.length to pick an index
 *
 * Same date → same hash → same index → same snippet all day.
 * Different date → different hash → different snippet.
 */
function hashString(str) {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i)
    hash = hash >>> 0 // keep it unsigned 32-bit
  }
  return hash
}

/**
 * @param {string} [dateKey] - e.g. from `new Date().toDateString()`. Same calendar day → same snippet.
 */
export function generateDailySnippet(dateKey = new Date().toDateString()) {
  const seed = dateKey
  const hash  = hashString(seed)
  const index = hash % SNIPPETS.length
  return SNIPPETS[index]
}

export function getTodayKey() {
  return new Date().toDateString()
}
