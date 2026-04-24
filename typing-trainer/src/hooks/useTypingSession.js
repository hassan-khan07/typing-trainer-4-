import { useState, useEffect, useRef, useCallback } from 'react'
import { calcCharStats, calcWPM, calcAccuracy } from '../utils/stats'
import { useWeakKeys } from './useWeakKeys'

export function useTypingSession(code) {
  const [typed,      setTyped]      = useState('')
  const [elapsed,    setElapsed]    = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [totalErrors, setTotalErrors] = useState(0)

  const startTimeRef = useRef(null)
  const timerRef     = useRef(null)
  const prevLenRef   = useRef(0)
  /** @type {import('react').MutableRefObject<Array<{ expected: string, typed: string }>>} */
  const mistakeLogRef = useRef([])

  const { recordKeystroke, getWeakKeys, resetWeakKeys } = useWeakKeys()

  const startTimer = useCallback(() => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      if (!startTimeRef.current) return
      setElapsed(Math.round((Date.now() - startTimeRef.current) / 1000))
    }, 200)
  }, [])

  const stopTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = null
  }, [])

  const handleChange = useCallback(
    (value) => {
      if (isComplete) return
      if (!code) return
      const clamped = value.slice(0, code.length)

      if (!startTimeRef.current && clamped.length > 0) {
        startTimeRef.current = Date.now()
        startTimer()
      }

      if (clamped.length > prevLenRef.current) {
        for (let i = prevLenRef.current; i < clamped.length; i++) {
          const expected = code[i]
          const actual = clamped[i]
          recordKeystroke(expected, actual)
          if (actual !== expected) {
            setTotalErrors(prev => prev + 1)
            mistakeLogRef.current.push({ expected, typed: actual })
          }
        }
      }
      prevLenRef.current = clamped.length

      setTyped(clamped)

      if (clamped.length === code.length) {
        stopTimer()
        setElapsed(Math.round((Date.now() - startTimeRef.current) / 1000))
        setIsComplete(true)
      }
    },
    [code, isComplete, startTimer, stopTimer, recordKeystroke]
  )

  const handlePaste = useCallback((e) => { e.preventDefault() }, [])

  const reset = useCallback(() => {
    stopTimer()
    startTimeRef.current = null
    prevLenRef.current   = 0
    setTyped('')
    setElapsed(0)
    setIsComplete(false)
    setTotalErrors(0)
    mistakeLogRef.current = []
    resetWeakKeys()
  }, [stopTimer, resetWeakKeys])

  useEffect(() => {
    reset()
  }, [code, reset])

  useEffect(() => {
    return () => {
      stopTimer()
    }
  }, [stopTimer])

  const { correct, errors, total } = calcCharStats(typed, code)
  const wpm      = calcWPM(correct, elapsed)
  const accuracy = calcAccuracy(correct, total)
  const status   = isComplete ? 'complete' : startTimeRef.current ? 'typing' : 'idle'

  /**
   * Characters the user was supposed to type but got wrong at least once —
   * unique, first-seen order, no cap. Used for replay snippet generation.
   */
  const getMistakeChars = useCallback(() => {
    const seen = new Set()
    const chars = []
    for (const { expected } of mistakeLogRef.current) {
      if (seen.has(expected)) continue
      seen.add(expected)
      chars.push(expected)
    }
    return chars
  }, [])

  return {
    typed,
    elapsed,
    isComplete,
    status,
    stats: { wpm, accuracy, errors, total, totalErrors },
    handleChange,
    handlePaste,
    reset,
    getWeakKeys,
    getMistakeChars,
  }
}
