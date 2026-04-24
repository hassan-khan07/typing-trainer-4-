import { DIFFICULTIES, CATEGORIES } from '../data/snippets'

/**
 * SnippetSelector
 *
 * Changes from before:
 *  - Difficulty filter tabs (all / easy / medium / hard)
 *  - Filtered snippet pills below
 *  - "Daily Challenge" button
 */
export default function SnippetSelector({
  snippets,
  activeIndex,
  onSelect,
  onDailyChallenge,
  dailyId,
  difficulty,
  category,
  onDifficultyChange,
  onCategoryChange,
}) {
  const filtered = snippets.filter(s => {
    const matchesDifficulty = difficulty === 'all' ? true : s.difficulty === difficulty
    const matchesCategory = category === 'all' ? true : s.category === category
    return matchesDifficulty && matchesCategory
  })

  const diffColors = {
    easy:   'text-[#00ff88] border-[#00ff88]/40 bg-[#00ff88]/5',
    medium: 'text-[#ffd700] border-[#ffd700]/40 bg-[#ffd700]/5',
    hard:   'text-[#ff4757] border-[#ff4757]/40 bg-[#ff4757]/5',
    all:    'text-[#6b7280] border-[#2a2a3e] bg-transparent',
  }

  return (
    <div className="mb-5">
      {/* Difficulty filter row */}
      <div className="flex items-center gap-2 mb-3 justify-center flex-wrap">
        {DIFFICULTIES.map(d => (
          <button
            key={d}
            onClick={() => onDifficultyChange(d)}
            className={[
              'font-mono text-xs px-3 py-1 rounded-full border transition-all duration-150 capitalize',
              difficulty === d
                ? diffColors[d] + ' font-bold'
                : 'text-[#4a5568] border-[#1a1a2e] bg-transparent hover:text-[#6b7280]',
            ].join(' ')}
          >
            {d}
          </button>
        ))}

        {/* Daily Challenge button — separated visually */}
        <button
          onClick={onDailyChallenge}
          className="font-mono text-xs px-3 py-1 rounded-full border border-[#4fc3f7]/40 bg-[#4fc3f7]/5 text-[#4fc3f7] hover:bg-[#4fc3f7]/10 transition-all duration-150 ml-2"
        >
          📅 Daily Challenge
        </button>

        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="ml-2 font-mono text-xs px-3 py-1 rounded-full border border-[#2a2a3e] bg-transparent text-[#6b7280] focus:outline-none"
          aria-label="Category filter"
        >
          {CATEGORIES.map(c => (
            <option key={c} value={c}>
              {c === 'all' ? 'All categories' : c}
            </option>
          ))}
        </select>
      </div>

      {/* Snippet pills */}
      <div className="flex flex-wrap gap-2 justify-center">
        {filtered.map((snippet) => {
          const realIdx = snippets.indexOf(snippet)
          const isActive = realIdx === activeIndex
          const isDaily  = snippet.id === dailyId

          return (
            <button
              key={snippet.id}
              onClick={() => onSelect(realIdx)}
              className={[
                'font-mono text-xs px-3.5 py-1.5 rounded-full border transition-all duration-150',
                isActive
                  ? 'bg-[#21262d] border-[#388bfd] text-[#58a6ff]'
                  : 'bg-transparent border-[#2a2a3e] text-[#6b7280] hover:border-[#4a5568] hover:text-[#e2e8f0]',
              ].join(' ')}
            >
              {snippet.label}
              {isDaily && <span className="ml-1 text-[#4fc3f7]">📅</span>}
            </button>
          )
        })}

        {filtered.length === 0 && (
          <p className="font-mono text-xs text-[#4a5568]">No snippets for this filter.</p>
        )}
      </div>
    </div>
  )
}
