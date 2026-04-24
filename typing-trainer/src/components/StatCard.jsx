import { useEffect, useRef } from 'react'

/**
 * StatCard
 * Displays a single metric with a pop animation whenever the value changes.
 */
export default function StatCard({ label, value, valueColor }) {
  const valRef = useRef(null)
  const prevValue = useRef(value)

  useEffect(() => {
    if (prevValue.current !== value && valRef.current) {
      valRef.current.classList.remove('stat-pop')
      void valRef.current.offsetWidth
      valRef.current.classList.add('stat-pop')
    }
    prevValue.current = value
  }, [value])

  return (
    <div className="flex flex-col items-center justify-center py-5">
      <p
        ref={valRef}
        className="font-mono text-xl sm:text-3xl font-bold leading-none mb-2"
        style={{ color: valueColor || '#00ff88' }}
      >
        {value}
      </p>
      <p className="text-[10px] uppercase tracking-[0.15em] text-[#4a5568] font-medium">
        {label}
      </p>
    </div>
  )
}
