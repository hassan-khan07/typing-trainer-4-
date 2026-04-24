function formatPct(accuracy) {
  return `${accuracy}%`
}

function average(nums) {
  if (nums.length === 0) return null
  const sum = nums.reduce((a, b) => a + b, 0)
  return Math.round(sum / nums.length)
}

/** Last 10 sessions, oldest → newest (left → right on graph). */
function getTrendSessions(sessions) {
  return [...sessions.slice(0, 10)].reverse()
}

function WpmTrendGraph({ sessions }) {
  const pts = getTrendSessions(sessions)
  if (pts.length < 2) {
    return (
      <p className="font-mono text-xs text-[#4a5568] text-center py-2">
        Complete more sessions to see your trend
      </p>
    )
  }

  const wMin = 0
  const maxWpm = Math.max(...pts.map((p) => p.wpm), 0)
  const wMax = maxWpm + 10
  const range = wMax - wMin || 1

  const VW = 400
  const VH = 80
  const padL = 28
  const padR = 12
  const padT = 8
  const padB = 18
  const plotW = VW - padL - padR
  const plotH = VH - padT - padB

  const n = pts.length
  const coords = pts.map((p, i) => {
    const x = padL + (n <= 1 ? 0 : (i / (n - 1)) * plotW)
    const y = padT + plotH * (1 - (p.wpm - wMin) / range)
    return { x, y, wpm: p.wpm, date: p.date }
  })

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(' ')
  const bestInTrend = Math.max(...coords.map((c) => c.wpm))

  return (
    <svg
      className="w-full h-[80px] block"
      viewBox={`0 0 ${VW} ${VH}`}
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Y-axis labels (min / max) */}
      <text
        x={padL - 4}
        y={padT + 4}
        textAnchor="end"
        className="fill-[#4a5568] font-mono"
        style={{ fontSize: '8px' }}
      >
        {wMax}
      </text>
      <text
        x={padL - 4}
        y={padT + plotH}
        textAnchor="end"
        className="fill-[#4a5568] font-mono"
        style={{ fontSize: '8px' }}
      >
        {wMin}
      </text>

      <polyline
        fill="none"
        stroke="#00ff88"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={polylinePoints}
      />

      {coords.map((c, i) => (
        <circle
          key={`${c.date}-${i}`}
          cx={c.x}
          cy={c.y}
          r="4"
          fill={c.wpm === bestInTrend ? '#ffd700' : '#00ff88'}
        />
      ))}

      {/* X-axis: session index 1 … n */}
      {coords.map((c, i) => (
        <text
          key={`lbl-${c.date}-${i}`}
          x={c.x}
          y={VH - 4}
          textAnchor="middle"
          className="fill-[#4a5568] font-mono"
          style={{ fontSize: '7px' }}
        >
          {i + 1}
        </text>
      ))}
    </svg>
  )
}

export default function ProgressPanel({ sessions }) {
  const recent = sessions.slice(0, 5)
  const bestWpm = sessions.length ? Math.max(...sessions.map(s => s.wpm)) : null
  const avgAccuracy = sessions.length ? average(sessions.map(s => s.accuracy)) : null

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0f0f1a] overflow-hidden mb-5">
      <div className="px-5 py-4 border-b border-[#1a1a2e]">
        <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#4a5568]">
          Progress
        </p>
      </div>

      <div className="px-5 py-4">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#4a5568] mb-1">
              Best WPM
            </p>
            <p className="font-mono text-2xl font-bold text-[#00ff88]">
              {bestWpm ?? '—'}
            </p>
          </div>

          <div className="rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#4a5568] mb-1">
              Avg Accuracy
            </p>
            <p className="font-mono text-2xl font-bold text-[#4fc3f7]">
              {avgAccuracy === null ? '—' : formatPct(avgAccuracy)}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] px-4 py-3 mb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#4a5568] mb-2">
            WPM trend (last 10)
          </p>
          <WpmTrendGraph sessions={sessions} />
        </div>

        <div className="rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#4a5568] mb-2">
            Recent Sessions
          </p>
          {recent.length === 0 ? (
            <p className="font-mono text-xs text-[#4a5568]">No sessions yet.</p>
          ) : (
            <div className="space-y-1.5">
              {recent.map((s) => (
                <div key={s.date} className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#e2e8f0]">
                    {s.wpm} WPM <span className="text-[#4a5568]">|</span> {formatPct(s.accuracy)}
                  </span>
                  <span className="font-mono text-[11px] text-[#4a5568]">
                    {s.totalErrors} mistakes
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

