import { useRef } from 'react'
import { useFocusTrap, useBodyScrollLock } from '../hooks/useFocusTrap'

/**
 * Accessible modal dialog: overlay click / Escape to close, focus trapped
 * inside, focus restored on close, body scroll locked while open.
 */
export default function Modal({ open, onClose, label, maxWidth = 'max-w-md', children }) {
  const panelRef = useRef(null)
  useFocusTrap(panelRef, open, onClose)
  useBodyScrollLock(open)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="modal-overlay absolute inset-0 bg-orange-950/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`modal-panel relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl`}
      >
        {children}
      </div>
    </div>
  )
}
