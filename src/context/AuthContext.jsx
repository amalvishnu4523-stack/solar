import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const SESSION_KEY  = 'solarvolt_user'      // currently logged-in user
const REGISTRY_KEY = 'solarvolt_registry'  // all registered accounts

// ── helpers ──────────────────────────────────────────────────────────────────

function getStoredUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

function getRegistry() {
  try {
    const raw = localStorage.getItem(REGISTRY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function saveRegistry(list) {
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(list))
}

// ── provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)

  /**
   * register — saves a new account to the registry.
   * Returns { ok: true } or { ok: false, error: string }
   */
  const register = (userData) => {
    const registry = getRegistry()
    const exists = registry.find(
      (u) => u.email.toLowerCase() === userData.email.toLowerCase()
    )
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const newUser = {
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: userData.password,          // plain text — fine for a demo
      address: userData.address || '',
      propertyType: userData.propertyType || '',
      monthlyBill: userData.monthlyBill || '',
      registeredAt: new Date().toISOString(),
    }
    saveRegistry([...registry, newUser])
    return { ok: true }
  }

  /**
   * updateProfile — patches the registry entry for the current session user.
   * Used after the signup property step to save address/type/bill.
   */
  const updateProfile = (fields) => {
    const registry = getRegistry()
    const updated = registry.map((u) =>
      u.email === user?.email ? { ...u, ...fields } : u
    )
    saveRegistry(updated)
    const newSession = { ...user, ...fields }
    localStorage.setItem(SESSION_KEY, JSON.stringify(newSession))
    setUser(newSession)
  }

  /**
   * login — verifies credentials against the registry.
   * Returns { ok: true } or { ok: false, error: string }
   */
  const login = (email, password) => {
    const registry = getRegistry()
    const found = registry.find(
      (u) => u.email === email.toLowerCase()
    )
    if (!found) {
      return { ok: false, error: 'No account found with this email.' }
    }
    if (found.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' }
    }
    // store session (never store password in session)
    const session = {
      name: found.name,
      email: found.email,
      address: found.address,
      propertyType: found.propertyType,
      monthlyBill: found.monthlyBill,
      loggedInAt: new Date().toISOString(),
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { ok: true }
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
