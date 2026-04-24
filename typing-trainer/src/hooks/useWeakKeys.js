import { useState, useCallback } from 'react'

/**
 * useWeakKeys
 *
 * Tracks per-character error rates independently of the main session logic.
 * Does NOT touch WPM, accuracy, or error count — those live in useTypingSession.
 *
 * Data shape:
 *   keyMap = { 'a': { total: 5, errors: 2 }, '{': { total: 3, errors: 1 }, ... }
 *
 * Usage:
 *   const { recordKeystroke, getWeakKeys, resetWeakKeys } = useWeakKeys()
 *
 *   // call on every character typed:
 *   recordKeystroke(expectedChar, typedChar)
 *
 *   // call after completion to get results:
 *   getWeakKeys(minAttempts=3, topN=3)
 */
export function useWeakKeys() {
  const [keyMap, setKeyMap] = useState({})

  /**
   * Record one keystroke.
   * @param {string} expected - the character the user should have typed
   * @param {string} actual   - the character the user did type
   */
  const recordKeystroke = useCallback((expected, actual) => {
    setKeyMap(prev => {
      const entry = prev[expected] ?? { total: 0, errors: 0 }
      return {
        ...prev,
        [expected]: {
          total:  entry.total + 1,
          errors: entry.errors + (actual !== expected ? 1 : 0),
        },
      }
    })
  }, [])

  /**
   * Return top weak keys sorted by error rate.
   * @param {number} minAttempts - minimum attempts before a key is considered
   * @param {number} topN        - how many to return
   * @returns {{ char, errorRate, total, errors }[]}
   */
  const getWeakKeys = useCallback((minAttempts = 3, topN = 3) => {
    return Object.entries(keyMap)
      .filter(([, v]) => v.total >= minAttempts && v.errors > 0)
      .map(([char, v]) => ({
        char,
        errorRate: Math.round((v.errors / v.total) * 100),
        total: v.total,
        errors: v.errors,
      }))
      .sort((a, b) => b.errorRate - a.errorRate)
      .slice(0, topN)
  }, [keyMap])

  const resetWeakKeys = useCallback(() => {
    setKeyMap({})
  }, [])

  return { recordKeystroke, getWeakKeys, resetWeakKeys }
}
