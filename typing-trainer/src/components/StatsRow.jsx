import StatCard from './StatCard'

/**
 * StatsRow
 * Progress bar on top, then 4 stat columns.
 * Handles accuracy=null (not started yet) by showing "—".
 */
export default function StatsRow({ stats, elapsed, hasStarted, progress }) {
  const { wpm, accuracy, errors, totalErrors } = stats

  const accuracyColor =
    accuracy === null ? '#4a5568'
    : accuracy >= 90  ? '#00ff88'
    : accuracy >= 70  ? '#ffd93d'
    :                   '#ff4757'

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const ss = String(elapsed % 60).padStart(2, '0')

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0f0f1a] overflow-hidden mb-5">
      {/* Progress bar track */}
      <div className="w-full bg-[#1a1a2e] h-[3px]">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-5 divide-x divide-[#1a1a2e] min-w-0">
        <StatCard
          label="WPM"
          value={hasStarted ? wpm : '0'}
          valueColor="#00ff88"
        />
        <StatCard
          label="Accuracy"
          value={accuracy === null ? '—' : `${accuracy}%`}
          valueColor={accuracyColor}
        />
        <StatCard
          label="Errors"
          value={errors}
          valueColor={errors > 0 ? '#ff4757' : '#00ff88'}
        />
        <StatCard
          label="Mistakes"
          value={totalErrors}
          valueColor={totalErrors > 0 ? '#ff8f3d' : '#00ff88'}
        />
        <StatCard
          label="Time"
          value={`${mm}:${ss}`}
          valueColor="#4fc3f7"
        />
      </div>
    </div>
  )
}
