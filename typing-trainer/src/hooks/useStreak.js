import { useState, useCallback } from 'react'

/**
 * useStreak
 *
 * Tracks daily usage streak in localStorage.
 * Shape stored: { current: number, lastActiveDate: string }
 *
 * Rules:
 *   - lastActiveDate === today   → already counted, no change
 *   - lastActiveDate === yesterday → streak++
 *   - gap > 1 day or no history  → reset to 1
 *
 * Call markSessionComplete() once per completed session.
 * The hook handles deduplication (multiple completions same day = streak 1).
 */

const STORAGE_KEY = 'typecraft_streak'
const DEFAULT_STREAK = { current: 0, lastActiveDate: null }

function getToday() {
  return new Date().toDateString()
}

function getYesterday() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toDateString()
}

function loadStreak() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STREAK
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return DEFAULT_STREAK

    const current = Number.isInteger(parsed.current) && parsed.current >= 0
      ? parsed.current
      : 0
    const lastActiveDate = typeof parsed.lastActiveDate === 'string'
      ? parsed.lastActiveDate
      : null

    return { current, lastActiveDate }
  } catch {
    return DEFAULT_STREAK
  }
}

function saveStreak(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // localStorage unavailable — silent fail
  }
}

export function useStreak() {
  const [streak, setStreak] = useState(() => loadStreak())

  const markSessionComplete = useCallback(() => {
    setStreak(prev => {
      const today     = getToday()
      const yesterday = getYesterday()

      // Already counted today — no change
      if (prev.lastActiveDate === today) return prev

      let next
      if (prev.lastActiveDate === yesterday) {
        // Consecutive day — increment
        next = { current: prev.current + 1, lastActiveDate: today }
      } else {
        // Gap or first time — reset to 1
        next = { current: 1, lastActiveDate: today }
      }

      saveStreak(next)
      return next
    })
  }, [])

  return { streak, markSessionComplete }
}
