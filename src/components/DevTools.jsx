import { useState } from 'react'
import Modal from './Modal'
import { useEdit } from '../context/EditContext'

/**
 * The hidden editing tools: the dev login modal (opened from the discreet
 * footer link), the floating editor toolbar and the owner's login manager.
 * Nothing here renders for ordinary visitors.
 */

const inputClass =
  'w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200'

function LoginModal() {
  const { firebaseEnabled, loginOpen, setLoginOpen, signIn, enterLocalPreview } = useEdit()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const close = () => {
    setLoginOpen(false)
    setError('')
    setPassword('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signIn(email.trim(), password)
      close()
    } catch {
      setError('That login did not work. Check the email and password.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal open={loginOpen} onClose={close} label="Site editor login">
      <div className="p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-orange-950">Site editor login</h2>
        {firebaseEnabled ? (
          <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              autoComplete="username"
              data-autofocus
              className={inputClass}
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              autoComplete="current-password"
              className={inputClass}
            />
            {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="mt-1 w-full rounded-full bg-orange-600 py-3 font-bold text-white transition hover:bg-orange-700 disabled:opacity-50"
            >
              {busy ? 'Signing in' : 'Sign in'}
            </button>
          </form>
        ) : (
          <div className="mt-5">
            <p className="text-sm leading-relaxed text-orange-950/70">
              Firebase is not connected yet, so logins are not active. You can
              still try the editor in local preview mode. Edits will save to
              this browser only. To enable real logins follow the steps in{' '}
              <code className="rounded bg-amber-50 px-1">src/lib/firebaseConfig.js</code>.
            </p>
            <button
              type="button"
              onClick={enterLocalPreview}
              data-autofocus
              className="mt-5 w-full rounded-full bg-orange-600 py-3 font-bold text-white transition hover:bg-orange-700"
            >
              Enter local preview mode
            </button>
          </div>
        )}
      </div>
    </Modal>
  )
}

function ManagerModal() {
  const { managerOpen, setManagerOpen, editorEmails, ownerEmail, grantEditor, revokeEditor, createLogin } = useEdit()
  const [grantEmail, setGrantEmail] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [alsoGrant, setAlsoGrant] = useState(true)
  const [message, setMessage] = useState('')

  const handleGrant = async (e) => {
    e.preventDefault()
    try {
      await grantEditor(grantEmail)
      setMessage(`${grantEmail} can now edit the site.`)
      setGrantEmail('')
    } catch {
      setMessage('Could not update the list. Only the owner login can manage editors.')
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createLogin(newEmail.trim(), newPassword)
      if (alsoGrant) await grantEditor(newEmail)
      setMessage(`Login created for ${newEmail}${alsoGrant ? ' with editing power.' : '.'}`)
      setNewEmail('')
      setNewPassword('')
    } catch (err) {
      setMessage(
        err?.code === 'auth/email-already-in-use'
          ? 'That login already exists.'
          : err?.code === 'auth/weak-password'
            ? 'Password too weak. Use at least 6 characters.'
            : 'Could not create that login.',
      )
    }
  }

  return (
    <Modal open={managerOpen} onClose={() => setManagerOpen(false)} label="Manage editor logins">
      <div className="p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-orange-950">Manage editor logins</h2>
        <p className="mt-1 text-sm text-orange-950/60">
          Only logins on this list (and you, the owner) can change site text.
        </p>

        {/* Current editors */}
        <ul className="mt-5 space-y-2">
          <li className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-2.5 text-sm">
            <span className="font-semibold text-orange-950">{ownerEmail}</span>
            <span className="text-xs font-bold uppercase tracking-wide text-orange-600">Owner</span>
          </li>
          {editorEmails.map((email) => (
            <li key={email} className="flex items-center justify-between rounded-xl border border-orange-100 px-4 py-2.5 text-sm">
              <span className="text-orange-950">{email}</span>
              <button
                type="button"
                onClick={() => revokeEditor(email).catch(() => setMessage('Could not update the list.'))}
                className="rounded-full px-3 py-1 text-xs font-bold text-red-600 transition hover:bg-red-50"
              >
                Revoke
              </button>
            </li>
          ))}
          {editorEmails.length === 0 && (
            <li className="rounded-xl border border-dashed border-orange-200 px-4 py-2.5 text-sm text-orange-950/50">
              No other logins have editing power yet.
            </li>
          )}
        </ul>

        {/* Grant power to an existing login */}
        <form onSubmit={handleGrant} className="mt-5 flex gap-2">
          <input
            type="email"
            required
            value={grantEmail}
            onChange={(e) => setGrantEmail(e.target.value)}
            placeholder="Give editing power to email"
            className={inputClass}
          />
          <button type="submit" className="shrink-0 rounded-full bg-orange-600 px-5 text-sm font-bold text-white transition hover:bg-orange-700">
            Grant
          </button>
        </form>

        {/* Create a brand new login */}
        <div className="mt-6 rounded-2xl bg-amber-50/70 p-4">
          <h3 className="text-sm font-bold text-orange-950">Create a new login</h3>
          <form onSubmit={handleCreate} className="mt-3 grid gap-2">
            <input type="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="Email (can be made up, e.g. mate@holdfast.example)" className={inputClass} />
            <input type="password" required minLength={6} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Password (6+ characters)" className={inputClass} />
            <label className="flex items-center gap-2 text-sm text-orange-950/80">
              <input type="checkbox" checked={alsoGrant} onChange={(e) => setAlsoGrant(e.target.checked)} className="h-4 w-4 accent-orange-600" />
              Also give this login editing power
            </label>
            <button type="submit" className="mt-1 rounded-full bg-orange-600 py-2.5 text-sm font-bold text-white transition hover:bg-orange-700">
              Create login
            </button>
          </form>
        </div>

        {message && <p className="mt-4 text-sm font-semibold text-orange-700">{message}</p>}
      </div>
    </Modal>
  )
}

function Toolbar() {
  const { firebaseEnabled, user, localPreview, isOwner, isEditor, editMode, setEditMode, setManagerOpen, signOut, status } = useEdit()

  if (!user && !localPreview) return null

  return (
    <div className="fixed bottom-20 right-4 z-[70] w-64 rounded-2xl border border-orange-200 bg-white/95 p-4 shadow-2xl backdrop-blur sm:bottom-6">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-600">Dev tools</p>
        <span className="text-xs text-orange-950/50">{localPreview ? 'Local preview' : user?.email}</span>
      </div>

      {isEditor ? (
        <label className="mt-3 flex cursor-pointer items-center justify-between rounded-xl bg-amber-50 px-3 py-2.5">
          <span className="text-sm font-bold text-orange-950">Edit text</span>
          <input
            type="checkbox"
            checked={editMode}
            onChange={(e) => setEditMode(e.target.checked)}
            className="h-5 w-9 accent-orange-600"
          />
        </label>
      ) : (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700">
          This login does not have editing power. Ask the owner to grant it.
        </p>
      )}

      {editMode && (
        <p className="mt-2 text-xs leading-relaxed text-orange-950/60">
          Click any outlined text on the page, retype it and click away to save.
          Clear a text completely to restore the original wording.
        </p>
      )}

      {status && <p className="mt-2 text-xs font-semibold text-orange-700" role="status">{status}</p>}

      <div className="mt-3 flex gap-2">
        {isOwner && firebaseEnabled && (
          <button
            type="button"
            onClick={() => setManagerOpen(true)}
            className="flex-1 rounded-full border border-orange-200 py-2 text-xs font-bold text-orange-700 transition hover:bg-orange-50"
          >
            Manage logins
          </button>
        )}
        <button
          type="button"
          onClick={signOut}
          className="flex-1 rounded-full border border-orange-200 py-2 text-xs font-bold text-orange-950/70 transition hover:bg-orange-50"
        >
          {localPreview ? 'Exit preview' : 'Sign out'}
        </button>
      </div>
    </div>
  )
}

export default function DevTools() {
  return (
    <>
      <LoginModal />
      <ManagerModal />
      <Toolbar />
    </>
  )
}
