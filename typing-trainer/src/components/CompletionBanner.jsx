/**
 * CompletionBanner
 * Added: streak display
 */
export default function CompletionBanner({ stats, elapsed, streak }) {
  const { wpm, accuracy, errors, totalErrors } = stats
  const acc = accuracy ?? 100
  const mm  = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const ss  = String(elapsed % 60).padStart(2, '0')

  return (
    <div className="banner-animate mt-5 rounded-2xl border border-[#00ff88]/20 bg-[#00ff88]/5 px-6 py-5 text-center">
      <p className="text-[#00ff88] font-mono font-bold text-lg mb-1">
        ✓ Complete!
      </p>
      <p className="text-[#4a9e6b] text-sm font-mono mb-2">
        {wpm} WPM &nbsp;·&nbsp; {acc}% accuracy &nbsp;·&nbsp; {errors} current error{errors !== 1 ? 's' : ''} &nbsp;·&nbsp; {totalErrors} mistake{totalErrors !== 1 ? 's' : ''} made &nbsp;·&nbsp; {mm}:{ss}
      </p>
      {streak > 0 && (
        <p className="font-mono text-xs text-[#ffd700]">
          🔥 {streak}-day streak — keep it up!
        </p>
      )}
    </div>
  )
}
