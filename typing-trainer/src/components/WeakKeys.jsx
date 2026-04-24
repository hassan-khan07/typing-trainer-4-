/**
 * WeakKeys
 *
 * Displays the top characters the user struggled with most.
 * Only shown after completion, and only if there are results.
 *
 * Props:
 *   weakKeys — array from useWeakKeys().getWeakKeys()
 *              [{ char, errorRate, total, errors }, ...]
 */
export default function WeakKeys({ weakKeys }) {
  if (!weakKeys || weakKeys.length === 0) return null

  return (
    <div className="mt-4 rounded-2xl border border-[#1a1a2e] bg-[#0f0f1a] px-5 py-4">
      <p className="font-mono text-xs text-[#4a5568] uppercase tracking-widest mb-3">
        You struggle with
      </p>
      <div className="flex flex-col gap-2">
        {weakKeys.map(({ char, errorRate, total, errors }) => {
          // Color the bar: green < 20%, yellow < 50%, red >= 50%
          const barColor =
            errorRate >= 50 ? '#ff4757'
            : errorRate >= 20 ? '#ffd700'
            : '#00ff88'

          // Display whitespace chars clearly
          const displayChar =
            char === ' '  ? '␣' :
            char === '\n' ? '↵' :
            char === '\t' ? '⇥' :
            char

          return (
            <div key={char} className="flex items-center gap-3">
              {/* Character badge */}
              <span className="font-mono text-sm font-bold text-[#e2e8f0] bg-[#1a1a2e] rounded px-2 py-0.5 min-w-[2rem] text-center">
                {displayChar}
              </span>

              {/* Error rate bar */}
              <div className="flex-1 bg-[#1a1a2e] rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${errorRate}%`, background: barColor }}
                />
              </div>

              {/* Rate label */}
              <span className="font-mono text-xs min-w-[3rem] text-right" style={{ color: barColor }}>
                {errorRate}%
              </span>

              {/* Attempt count */}
              <span className="font-mono text-xs text-[#4a5568] min-w-[4rem]">
                {errors}/{total} attempts
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
