/**
 * Sticky bottom call to action bar, mobile only. Keeps Shop Now and Donate
 * one thumb tap away no matter how far down the page the visitor is.
 */
export default function StickyMobileCta({ onShop, onDonate }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-orange-100 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(124,45,18,0.08)] backdrop-blur-md sm:hidden">
      <button
        type="button"
        onClick={onShop}
        className="flex-1 rounded-full bg-orange-600 py-3 font-bold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
      >
        Shop Now
      </button>
      <button
        type="button"
        onClick={onDonate}
        className="flex-1 rounded-full border-2 border-orange-600 py-3 font-bold text-orange-700 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
      >
        Donate
      </button>
    </div>
  )
}
