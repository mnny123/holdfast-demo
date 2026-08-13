/**
 * Breadcrumb trail for subpages. Items with an onClick render as links and
 * the final item is marked as the current page for assistive tech.
 */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-orange-950/60">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {i > 0 && (
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-orange-950/30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              )}
              {isLast || !item.onClick ? (
                <span aria-current={isLast ? 'page' : undefined} className={isLast ? 'font-semibold text-orange-950' : ''}>
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="rounded transition hover:text-orange-700 hover:underline focus-visible:outline-2 focus-visible:outline-orange-600"
                >
                  {item.label}
                </button>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
