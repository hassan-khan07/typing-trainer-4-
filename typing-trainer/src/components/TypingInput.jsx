import { useEffect, useRef } from 'react'

/**
 * TypingInput
 *
 * Visually hidden textarea — keyboard input captured here,
 * reflected in CodeDisplay via `typed` state.
 *
 * Task 2 change: enforce linear typing.
 *   - On every keydown and mousedown, cursor is forced back to the end.
 *   - This prevents the user from clicking into the middle of typed text
 *     and inserting/deleting characters out of order.
 *   - selectionStart === selectionEnd === value.length at all times.
 *
 * Existing hardening preserved:
 *   - onPaste blocked
 *   - onDrop blocked
 *   - Tab prevented
 *   - autoCorrect/autoCapitalize/spellCheck all off
 */
export default function TypingInput({ inputRef, value, onChange, onPaste, isComplete, resetKey }) {
  const ref = useRef(null)

  const setRefs = (node) => {
    ref.current = node
    if (!inputRef) return
    if (typeof inputRef === 'function') {
      inputRef(node)
      return
    }
    inputRef.current = node
  }

  useEffect(() => {
    ref.current?.focus()
  }, [resetKey])

  // Force cursor to end — called on keydown and mousedown
  const forceCursorToEnd = () => {
    const el = ref.current
    if (!el) return
    const len = el.value.length
    // Only reset if cursor is NOT already at end to avoid unnecessary DOM writes
    if (el.selectionStart !== len || el.selectionEnd !== len) {
      el.setSelectionRange(len, len)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      return
    }
    // Arrow keys and Home/End would move cursor — force it back after the event
    const navKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End']
    if (navKeys.includes(e.key)) {
      e.preventDefault()
      return
    }
    forceCursorToEnd()
  }

  const handleMouseDown = (e) => {
    e.preventDefault() // prevent any click-repositioning
  }

  const handleSelect = () => {
    forceCursorToEnd()
  }

  const handleDrop = (e) => {
    e.preventDefault()
  }

  return (
    <textarea
      ref={setRefs}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onSelect={handleSelect}
      onPaste={onPaste}
      onDrop={handleDrop}
      disabled={isComplete}
      spellCheck={false}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      aria-label="Typing input"
      className="opacity-0 absolute w-0 h-0 pointer-events-none select-none"
    />
  )
}
