/**
 * Count correct and incorrect characters by comparing
 * typed input against the target code string.
 *
 * IMPORTANT: We only compare up to code.length characters.
 * Any characters typed beyond the snippet length are ignored —
 * they cannot contribute to completion and must not inflate stats.
 */
export function calcCharStats(typed, code) {
  let correct = 0
  let errors  = 0

  // Cap comparison at code length — extra chars are irrelevant
  const compareLen = Math.min(typed.length, code.length)

  for (let i = 0; i < compareLen; i++) {
    if (typed[i] === code[i]) {
      correct++
    } else {
      errors++
    }
  }

  return { correct, errors, total: compareLen }
}

/**
 * Calculate Words Per Minute.
 * Uses CORRECT characters only — not total typed.
 * Prevents WPM from being inflated by mashing wrong keys.
 *
 * @param {number} correctChars   - correctly typed characters
 * @param {number} elapsedSeconds - time elapsed since first keystroke
 */
export function calcWPM(correctChars, elapsedSeconds) {
  if (elapsedSeconds <= 0 || correctChars <= 0) return 0
  const minutes = elapsedSeconds / 60
  return Math.round((correctChars / 5) / minutes)
}

/**
 * Calculate accuracy as a percentage.
 * Returns null when nothing typed yet — UI shows "—" not "100%".
 *
 * @param {number} correct - correctly typed characters
 * @param {number} total   - characters compared (capped at code length)
 */
export function calcAccuracy(correct, total) {
  if (total === 0) return null
  return Math.round((correct / total) * 100)
}
