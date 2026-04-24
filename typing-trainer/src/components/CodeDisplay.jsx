/**
 * CodeDisplay
 * macOS-style window chrome with traffic light dots,
 * then character-by-character highlighted code.
 *
 * Task 1 change: added `char-current` class for the character at
 * typed.length (the one the user should type next).
 * When complete, no character gets char-current.
 */
export default function CodeDisplay({ code, typed, snippetLabel, snippetLanguage, isComplete }) {
  const cursorIdx = isComplete ? -1 : typed.length

  const chars = []
  for (let i = 0; i < code.length; i++) {
    const ch = code[i]
    const isNewline = ch === '\n'

    let cls
    if (i < typed.length) {
      cls = typed[i] === ch ? 'char-correct' : 'char-wrong'
    } else if (i === cursorIdx) {
      cls = 'char-current'
    } else {
      cls = 'char-default'
    }

    chars.push(
      <span key={i} className={cls}>
        {isNewline ? '↵\n' : ch}
      </span>
    )
  }

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0f0f1a] overflow-hidden mb-5 fade-in">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a2e]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block" />
        <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block" />
        <span className="font-mono text-xs text-[#4a5568] ml-3">
          {snippetLabel} — {snippetLanguage}
        </span>
      </div>
      <pre className="px-6 py-5 font-mono text-sm leading-[1.85] overflow-x-auto whitespace-pre">
        {chars}
      </pre>
    </div>
  )
}
