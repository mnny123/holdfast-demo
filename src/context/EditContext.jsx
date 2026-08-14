import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { initializeApp, deleteApp } from 'firebase/app'
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import {
  getFirestore,
  doc,
  onSnapshot,
  setDoc,
  deleteField,
  arrayUnion,
  arrayRemove,
} from 'firebase/firestore'
import { firebaseConfig, firebaseEnabled, OWNER_EMAIL } from '../lib/firebaseConfig'

// ---------------------------------------------------------------------------
// Editing backend. With Firebase configured, text overrides live in the
// site/content document and the editor allowlist in site/editors, with
// access enforced by firestore.rules. Without Firebase this falls back to a
// local preview mode where edits save to this browser's localStorage only.
// ---------------------------------------------------------------------------

const LOCAL_KEY = 'holdfast-content-overrides'

let db = null
let auth = null
if (firebaseEnabled) {
  const app = initializeApp(firebaseConfig)
  db = getFirestore(app)
  auth = getAuth(app)
}

const EditContext = createContext(null)

export function EditProvider({ children }) {
  const [overrides, setOverrides] = useState(() => {
    if (firebaseEnabled) return {}
    try {
      return JSON.parse(localStorage.getItem(LOCAL_KEY)) || {}
    } catch {
      return {}
    }
  })
  const [user, setUser] = useState(null)
  const [localPreview, setLocalPreview] = useState(false)
  const [editorEmails, setEditorEmails] = useState([])
  const [editMode, setEditMode] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [managerOpen, setManagerOpen] = useState(false)
  const [status, setStatus] = useState('')
  const statusTimer = useRef(null)

  const flashStatus = useCallback((message, sticky = false) => {
    setStatus(message)
    clearTimeout(statusTimer.current)
    if (!sticky) statusTimer.current = setTimeout(() => setStatus(''), 2500)
  }, [])

  // Live content overrides
  useEffect(() => {
    if (!firebaseEnabled) return
    return onSnapshot(
      doc(db, 'site', 'content'),
      (snap) => setOverrides(snap.data() || {}),
      () => {},
    )
  }, [])

  // Auth state
  useEffect(() => {
    if (!firebaseEnabled) return
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      if (!nextUser) setEditMode(false)
    })
  }, [])

  // Editor allowlist (readable only while signed in, per the rules)
  useEffect(() => {
    if (!firebaseEnabled || !user) {
      setEditorEmails([])
      return
    }
    return onSnapshot(
      doc(db, 'site', 'editors'),
      (snap) => setEditorEmails(snap.data()?.emails || []),
      () => {},
    )
  }, [user])

  const isOwner = firebaseEnabled ? !!user && user.email === OWNER_EMAIL : localPreview
  const isEditor = firebaseEnabled
    ? !!user && (isOwner || editorEmails.includes(user.email))
    : localPreview

  // Read a piece of site text: the saved override wins, else the default
  const text = useCallback(
    (key, fallback) => {
      const value = overrides[key]
      return typeof value === 'string' && value.length > 0 ? value : fallback
    },
    [overrides],
  )

  // Save one piece of text. Clearing a text restores its original wording.
  const save = useCallback(
    async (key, raw) => {
      if (!isEditor) return
      const value = raw.replace(/\s+/g, ' ').trim()
      if (!firebaseEnabled) {
        setOverrides((prev) => {
          const next = { ...prev }
          if (value) next[key] = value
          else delete next[key]
          try {
            localStorage.setItem(LOCAL_KEY, JSON.stringify(next))
          } catch {
            /* storage full or blocked, keep the in-memory copy */
          }
          return next
        })
        flashStatus('Saved to this browser')
        return
      }
      try {
        flashStatus('Saving', true)
        await setDoc(doc(db, 'site', 'content'), { [key]: value || deleteField() }, { merge: true })
        flashStatus('Saved')
      } catch {
        flashStatus('Save failed. This login may not have editing power.', true)
      }
    },
    [isEditor, flashStatus],
  )

  const signIn = useCallback(async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password)
  }, [])

  const signOut = useCallback(async () => {
    setEditMode(false)
    setManagerOpen(false)
    if (firebaseEnabled) await firebaseSignOut(auth)
    else setLocalPreview(false)
  }, [])

  // Owner only: create a new email and password login without disturbing
  // the owner's own session (secondary Firebase app instance)
  const createLogin = useCallback(async (email, password) => {
    const secondary = initializeApp(firebaseConfig, `secondary-${Date.now()}`)
    try {
      const secondaryAuth = getAuth(secondary)
      await createUserWithEmailAndPassword(secondaryAuth, email, password)
      await firebaseSignOut(secondaryAuth)
    } finally {
      await deleteApp(secondary).catch(() => {})
    }
  }, [])

  // Owner only: grant or revoke editing power for a login
  const grantEditor = useCallback(async (email) => {
    await setDoc(doc(db, 'site', 'editors'), { emails: arrayUnion(email.trim()) }, { merge: true })
  }, [])

  const revokeEditor = useCallback(async (email) => {
    await setDoc(doc(db, 'site', 'editors'), { emails: arrayRemove(email) }, { merge: true })
  }, [])

  const enterLocalPreview = useCallback(() => {
    setLocalPreview(true)
    setEditMode(true)
    setLoginOpen(false)
  }, [])

  const value = useMemo(
    () => ({
      firebaseEnabled,
      ownerEmail: OWNER_EMAIL,
      user,
      localPreview,
      isOwner,
      isEditor,
      editorEmails,
      editMode,
      setEditMode,
      loginOpen,
      setLoginOpen,
      managerOpen,
      setManagerOpen,
      status,
      text,
      save,
      signIn,
      signOut,
      createLogin,
      grantEditor,
      revokeEditor,
      enterLocalPreview,
    }),
    [user, localPreview, isOwner, isEditor, editorEmails, editMode, loginOpen, managerOpen, status, text, save, signIn, signOut, createLogin, grantEditor, revokeEditor, enterLocalPreview],
  )

  return <EditContext.Provider value={value}>{children}</EditContext.Provider>
}

export function useEdit() {
  const ctx = useContext(EditContext)
  if (!ctx) throw new Error('useEdit must be used inside <EditProvider>')
  return ctx
}
