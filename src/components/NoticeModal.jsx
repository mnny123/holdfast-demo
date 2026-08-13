import Modal from './Modal'

/**
 * Friendly "not live yet" notice shown whenever someone tries to pay or
 * donate. No payment or donation is ever processed anywhere in this demo.
 * Copy here deliberately avoids em dashes and Oxford commas.
 */
export default function NoticeModal({ open, onClose, variant = 'payment' }) {
  const isDonation = variant === 'donation'

  return (
    <Modal open={open} onClose={onClose} label="Thanks for your support">
      <div className="p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl" aria-hidden="true">
          🌅
        </div>
        <h2 className="mt-5 text-2xl font-extrabold text-orange-950">Thanks for your support!</h2>
        <p className="mt-3 leading-relaxed text-orange-950/70">
          {isDonation
            ? "Donations aren't switched on just yet and no money has been sent. We're getting things ready behind the scenes and your intent to give truly means the world."
            : "Our store isn't taking live orders just yet. We're getting things ready behind the scenes and payments will be switched on soon. Nothing has been charged."}
        </p>
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          className="mt-6 w-full rounded-full bg-orange-600 py-3.5 text-lg font-bold text-white shadow-md transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
        >
          No worries
        </button>
        <p className="mt-4 text-xs text-orange-950/40">
          This site is a demonstration. No payment details were collected.
        </p>
      </div>
    </Modal>
  )
}
