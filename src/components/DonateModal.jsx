import { useState } from 'react'
import Modal from './Modal'
import { formatAUD } from '../data/products'

const PRESETS = [10, 25, 50, 100]

/**
 * Donation modal styled after real charity sites: preset amounts, custom
 * amount, one-off vs monthly toggle. Clicking Donate always shows the
 * "donations not live yet" notice. No payment provider is integrated.
 */
export default function DonateModal({ open, onClose, onAttemptDonate }) {
  const [frequency, setFrequency] = useState('once')
  const [amount, setAmount] = useState(25)
  const [custom, setCustom] = useState('')

  const effectiveAmount = custom !== '' ? Number(custom) || 0 : amount

  const selectPreset = (value) => {
    setAmount(value)
    setCustom('')
  }

  return (
    <Modal open={open} onClose={onClose} label="Donate">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-orange-950">Donate to recovery</h2>
            <p className="mt-1 text-sm text-orange-950/60">
              Every dollar goes directly to addiction recovery support.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close donation form"
            className="rounded-full p-2 text-orange-950/70 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* One-off / monthly toggle */}
        <div className="mt-6 grid grid-cols-2 rounded-full bg-orange-50 p-1" role="radiogroup" aria-label="Donation frequency">
          {[
            { value: 'once', label: 'One-off' },
            { value: 'monthly', label: 'Monthly' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={frequency === opt.value}
              onClick={() => setFrequency(opt.value)}
              className={`rounded-full py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-orange-600 ${
                frequency === opt.value
                  ? 'bg-orange-600 text-white shadow'
                  : 'text-orange-950/60 hover:text-orange-950'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Preset amounts */}
        <div className="mt-5 grid grid-cols-4 gap-3">
          {PRESETS.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={custom === '' && amount === value}
              onClick={() => selectPreset(value)}
              className={`rounded-2xl border-2 py-3.5 text-lg font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                custom === '' && amount === value
                  ? 'border-orange-600 bg-orange-600 text-white shadow-md'
                  : 'border-orange-200 bg-white text-orange-950 hover:border-orange-400'
              }`}
            >
              ${value}
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-orange-950/70">Or enter a custom amount</span>
          <div className="relative mt-2">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-orange-950/50" aria-hidden="true">
              $
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="Other amount"
              className="w-full rounded-xl border border-orange-200 py-3 pl-9 pr-4 text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
            />
          </div>
        </label>

        <button
          type="button"
          onClick={onAttemptDonate}
          disabled={effectiveAmount <= 0}
          className="mt-6 w-full rounded-full bg-orange-600 py-4 text-lg font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Donate {formatAUD(effectiveAmount)}
          {frequency === 'monthly' ? ' / month' : ''}
        </button>

        <p className="mt-4 text-center text-xs text-orange-950/40">
          This is a demonstration site. Donations aren't active and no money
          can be sent.
        </p>
      </div>
    </Modal>
  )
}
