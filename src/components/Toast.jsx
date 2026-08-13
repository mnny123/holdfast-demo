/**
 * Bottom-centre toast for quick confirmations ("Added to cart").
 * `role="status"` makes it politely announced to screen readers.
 */
export default function Toast({ message }) {
  if (!message) return null
  return (
    <div
      role="status"
      className="toast-in fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-orange-950 px-5 py-3 text-sm font-semibold text-white shadow-2xl"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      {message}
    </div>
  )
}
