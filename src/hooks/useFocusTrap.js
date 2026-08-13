import { useEffect } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Traps keyboard focus inside `ref` while `active` is true.
 * - Moves focus in on open (prefers an element marked [data-autofocus]).
 * - Tab / Shift+Tab wrap within the container.
 * - Escape calls `onClose`.
 * - Restores focus to the previously focused element on close.
 */
export function useFocusTrap(ref, active, onClose) {
  useEffect(() => {
    if (!active) return
    const container = ref.current
    if (!container) return

    const previouslyFocused = document.activeElement

    const getFocusable = () =>
      Array.from(container.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      )

    const initial = container.querySelector('[data-autofocus]') || getFocusable()[0]
    // Defer so it runs after any opening animation/layout
    const focusTimer = requestAnimationFrame(() => initial?.focus())

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose?.()
        return
      }
      if (e.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) return
      const index = focusable.indexOf(document.activeElement)
      if (e.shiftKey && index <= 0) {
        e.preventDefault()
        focusable[focusable.length - 1].focus()
      } else if (!e.shiftKey && index === focusable.length - 1) {
        e.preventDefault()
        focusable[0].focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [ref, active, onClose])
}

/** Locks body scroll while `locked` is true (used by modals + cart drawer). */
export function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])
}
