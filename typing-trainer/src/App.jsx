import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import { SNIPPETS } from './data/snippets'
import { useTypingSession } from './hooks/useTypingSession'
import { useStreak } from './hooks/useStreak'
import { generateWeakPracticeSnippet } from './utils/generateWeakPracticeSnippet'
import { generateDailySnippet } from './utils/generateDailySnippet'

import StatsRow         from './components/StatsRow'
import SnippetSelector  from './components/SnippetSelector'
import CodeDisplay      from './components/CodeDisplay'
import TypingInput      from './components/TypingInput'
import CompletionBanner from './components/CompletionBanner'
import WeakKeys         from './components/WeakKeys'
import ProgressPanel    from './components/ProgressPanel'

import { getSessions, saveSession } from './utils/sessions'

export default function App() {
  const [snippetIdx,    setSnippetIdx]    = useState(0)
  const [resetKey,      setResetKey]      = useState(0)
  const [practiceSnippet, setPracticeSnippet] = useState(null) // null = normal mode
  const [mode, setMode] = useState('normal') // 'normal' | 'practice' | 'daily' | 'replay'
  const typingInputRef = useRef(null)
  const hasSavedSessionForResetKey = useRef(null)
  const prevTodayKeyRef = useRef(null)

  const [sessions, setSessions] = useState(() => getSessions())

  const [todayKey, setTodayKey] = useState(() => new Date().toDateString())
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const { streak, markSessionComplete } = useStreak()

  const dailySnippet = useMemo(() => generateDailySnippet(todayKey), [todayKey])

  const filteredSnippets = useMemo(() => {
    return SNIPPETS.filter((s) => {
      const matchesDifficulty = difficultyFilter === 'all' ? true : s.difficulty === difficultyFilter
      const matchesCategory = categoryFilter === 'all' ? true : s.category === categoryFilter
      return matchesDifficulty && matchesCategory
    })
  }, [difficultyFilter, categoryFilter])

  const noMatchingSnippets = mode === 'normal' && filteredSnippets.length === 0

  // Keep active snippet inside current filters (normal mode)
  useEffect(() => {
    if (mode !== 'normal') return
    if (filteredSnippets.length === 0) return
    const current = SNIPPETS[snippetIdx]
    const inList = current && filteredSnippets.some(s => s.id === current.id)
    if (!inList) {
      const firstIdx = SNIPPETS.findIndex(s => s.id === filteredSnippets[0].id)
      if (firstIdx >= 0) {
        setSnippetIdx(firstIdx)
        setResetKey(k => k + 1)
      }
    }
  }, [mode, filteredSnippets, snippetIdx])

  // Daily challenge: same snippet all day; update when calendar day changes (no reload)
  useEffect(() => {
    const tick = () => {
      const k = new Date().toDateString()
      setTodayKey(prev => (prev !== k ? k : prev))
    }
    const id = setInterval(tick, 60_000)
    const onVis = () => {
      if (document.visibilityState === 'visible') tick()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  useEffect(() => {
    if (prevTodayKeyRef.current === null) {
      prevTodayKeyRef.current = todayKey
      return
    }
    if (prevTodayKeyRef.current === todayKey) return
    prevTodayKeyRef.current = todayKey
    if (mode === 'daily') setResetKey(k => k + 1)
  }, [todayKey, mode])

  // Derive active snippet object from current mode
  const activeSnippet = useMemo(() => {
    if (mode === 'practice' && practiceSnippet)
      return { code: practiceSnippet, label: 'Practice Mode', language: 'JavaScript' }
    if (mode === 'replay' && practiceSnippet)
      return { code: practiceSnippet, label: 'Replay Mistakes', language: 'JavaScript' }
    if (mode === 'daily')
      return dailySnippet
    if (noMatchingSnippets)
      return { code: '', label: 'No match', language: '—' }
    return SNIPPETS[snippetIdx]
  }, [mode, practiceSnippet, dailySnippet, noMatchingSnippets, snippetIdx])

  const {
    typed, elapsed, isComplete, status, stats,
    handleChange, handlePaste, reset,
    getWeakKeys, getMistakeChars,
  } = useTypingSession(activeSnippet.code)

  useEffect(() => {
    if (isComplete) markSessionComplete()
  }, [isComplete, markSessionComplete])

  useEffect(() => {
    if (!isComplete) return
    if (hasSavedSessionForResetKey.current === resetKey) return

    const session = {
      date: new Date().toISOString(),
      wpm: stats.wpm,
      accuracy: stats.accuracy ?? 0,
      totalErrors: stats.totalErrors,
    }

    const next = saveSession(session)
    setSessions(next)
    hasSavedSessionForResetKey.current = resetKey
  }, [isComplete, resetKey, stats.wpm, stats.accuracy, stats.totalErrors])

  const progress = activeSnippet.code.length > 0
    ? Math.round((typed.length / activeSnippet.code.length) * 100)
    : 0

  const minAttempts = activeSnippet.code.length < 80 ? 1 : 3
  const weakKeys    = isComplete ? getWeakKeys(minAttempts, 3) : []
  const mistakeChars = useMemo(
    () => (isComplete ? getMistakeChars() : []),
    [isComplete, getMistakeChars]
  )
  const hasMistakes = mistakeChars.length > 0

  // ── handlers ──────────────────────────────────────────────

  const goToSnippet = useCallback((idx) => {
    setPracticeSnippet(null)
    setMode('normal')
    setSnippetIdx(idx)
    setResetKey(k => k + 1)
  }, [])

  const handleReset = useCallback(() => {
    reset()
    setResetKey(k => k + 1)
  }, [reset])

  const focusInput = () => typingInputRef.current?.focus()

  const handleDailyChallenge = useCallback(() => {
    setPracticeSnippet(null)
    setMode('daily')
    setResetKey(k => k + 1)
  }, [])

  const handlePracticeMode = useCallback(() => {
    const chars = getWeakKeys(minAttempts, 4).map(k => k.char)
    const code  = generateWeakPracticeSnippet(chars)
    setPracticeSnippet(code)
    setMode('practice')
    setResetKey(k => k + 1)
  }, [getWeakKeys, minAttempts])

  const handleReplayMistakes = useCallback(() => {
    const code = generateWeakPracticeSnippet(mistakeChars)
    setPracticeSnippet(code)
    setMode('replay')
    setResetKey(k => k + 1)
  }, [mistakeChars])

  const handleExitMode = useCallback(() => {
    setPracticeSnippet(null)
    setMode('normal')
    setResetKey(k => k + 1)
  }, [])

  // ── mode badge ────────────────────────────────────────────
  const modeBadge = {
    practice: { text: '⚡ Practice Mode — targeting weak keys', color: '#ffd700' },
    replay:   { text: '🔁 Replay Mistakes',                     color: '#ff4757' },
    daily:    { text: '📅 Daily Challenge',                      color: '#4fc3f7' },
  }[mode]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-1">
            <h1 className="font-mono text-4xl font-bold">
              <span className="text-[#00ff88]">&gt;_</span>
              <span className="text-white"> type</span>
              <span className="text-[#00ff88]">craft</span>
            </h1>
            {/* Streak badge in header */}
            {streak.current > 0 && (
              <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700]">
                🔥 {streak.current}-day streak
              </span>
            )}
          </div>
          <p className="font-mono text-sm text-[#4a5568] tracking-widest">
            typing trainer for developers
          </p>
        </div>

        {/* Snippet selector — hidden in special modes */}
        {mode === 'normal' ? (
          <SnippetSelector
            snippets={SNIPPETS}
            activeIndex={snippetIdx}
            onSelect={goToSnippet}
            onDailyChallenge={handleDailyChallenge}
            dailyId={dailySnippet.id}
            difficulty={difficultyFilter}
            category={categoryFilter}
            onDifficultyChange={setDifficultyFilter}
            onCategoryChange={setCategoryFilter}
          />
        ) : (
          <div className="flex items-center justify-center gap-3 mb-5">
            <span
              className="font-mono text-xs px-3 py-1.5 rounded-full border"
              style={{
                color: modeBadge.color,
                borderColor: modeBadge.color + '40',
                background: modeBadge.color + '10',
              }}
            >
              {modeBadge.text}
            </span>
            <button
              onClick={handleExitMode}
              className="font-mono text-xs text-[#4a5568] hover:text-[#e2e8f0] transition-colors"
            >
              ✕ exit
            </button>
          </div>
        )}

        {/* Code display */}
        <div onClick={noMatchingSnippets ? undefined : focusInput} className={noMatchingSnippets ? '' : 'cursor-text'}>
          <CodeDisplay
            code={activeSnippet.code}
            typed={typed}
            snippetLabel={activeSnippet.label}
            snippetLanguage={activeSnippet.language}
            isComplete={isComplete}
          />
        </div>

        <TypingInput
          inputRef={typingInputRef}
          value={typed}
          onChange={handleChange}
          onPaste={handlePaste}
          isComplete={isComplete || noMatchingSnippets}
          resetKey={resetKey}
        />

        <StatsRow
          stats={stats}
          elapsed={elapsed}
          hasStarted={status !== 'idle'}
          progress={progress}
        />

        {noMatchingSnippets && (
          <p className="font-mono text-xs text-center text-[#ff8f3d] mb-3 px-2">
            No snippets match these filters — adjust filters or reset them to continue.
          </p>
        )}

        {/* Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded-full border border-[#2a2a3e] bg-transparent text-[#6b7280] hover:border-[#4a5568] hover:text-[#e2e8f0] transition-all duration-200"
          >
            <span>↺</span> Reset
          </button>
          {!isComplete && status === 'idle' && !noMatchingSnippets && (
            <button
              onClick={focusInput}
              className="flex items-center gap-2 font-mono text-sm px-6 py-2.5 rounded-full bg-[#00ff88] text-[#0a0a0f] font-bold hover:bg-[#00e67a] shadow-[0_0_16px_rgba(0,255,136,0.3)] transition-all duration-200"
            >
              <span>▶</span> Start Typing
            </button>
          )}
        </div>

        {/* Results */}
        {isComplete && (
          <>
            <CompletionBanner stats={stats} elapsed={elapsed} streak={streak.current} />
            <WeakKeys weakKeys={weakKeys} />

            {/* Action buttons after completion */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="flex flex-wrap justify-center gap-3">
                {weakKeys.length > 0 && (
                  <button
                    onClick={handlePracticeMode}
                    className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded-full border border-[#ffd700]/40 bg-[#ffd700]/5 text-[#ffd700] hover:bg-[#ffd700]/10 transition-all duration-200"
                  >
                    ⚡ Practice Weak Areas
                  </button>
                )}
                {hasMistakes && (
                  <button
                    onClick={handleReplayMistakes}
                    className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded-full border border-[#ff4757]/40 bg-[#ff4757]/5 text-[#ff4757] hover:bg-[#ff4757]/10 transition-all duration-200"
                  >
                    🔁 Replay Mistakes
                  </button>
                )}
                {!weakKeys.length && !hasMistakes && (
                  <p className="font-mono text-xs text-[#4a5568] text-center max-w-sm px-2">
                    No weak-key picks this round — great typing. Replay needs logged mistakes; none this session.
                  </p>
                )}
              </div>
              {weakKeys.length > 0 && !hasMistakes && (
                <p className="font-mono text-xs text-[#4a5568] text-center max-w-md px-2">
                  Replay Mistakes needs a mistake log — none recorded. Use Reset to try again
                  {mode !== 'normal' ? ', or Exit for another snippet.' : '.'}
                </p>
              )}
              {mode !== 'normal' && (
                <p className="font-mono text-[11px] text-[#4a5568] text-center max-w-md px-2">
                  Tip: <span className="text-[#6b7280]">Reset</span> retries this snippet;
                  <span className="text-[#6b7280]"> ✕ exit</span> returns to the snippet list.
                </p>
              )}
            </div>
          </>
        )}

        {/* Progress: all modes; list refreshes after each saved completion */}
        {mode === 'normal' && <ProgressPanel sessions={sessions} />}

      </div>
    </div>
  )
}
