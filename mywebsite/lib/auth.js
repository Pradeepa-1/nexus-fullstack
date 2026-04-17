const API_URL = 'http://localhost:5000/api'

// ── Token helpers ────────────────────────────────────────
export const saveToken  = (t) => localStorage.setItem('nexus_token', t)
export const getToken   = ()  => localStorage.getItem('nexus_token')
export const removeToken= ()  => { localStorage.removeItem('nexus_token'); localStorage.removeItem('nexus_user') }
export const saveUser   = (u) => localStorage.setItem('nexus_user', JSON.stringify(u))
export const getUser    = ()  => {
  if (typeof window === 'undefined') return null
  const u = localStorage.getItem('nexus_user')
  return u ? JSON.parse(u) : null
}
export const isLoggedIn = ()  => !!getToken()

// ── Simple hash (demo only – not cryptographic) ──────────
const simpleHash = (str) => {
  let h = 0
  for (let i = 0; i < str.length; i++) h = Math.imul(31, h) + str.charCodeAt(i) | 0
  return 'local_' + Math.abs(h).toString(36)
}

// ── Local user store (fallback when backend is offline) ──
const LOCAL_KEY = 'nexus_local_users'
const getLocalUsers = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') } catch { return [] } }
const saveLocalUsers = (users) => localStorage.setItem(LOCAL_KEY, JSON.stringify(users))

// ── Fake JWT for local mode ──────────────────────────────
const fakeToken = (id) => btoa(JSON.stringify({ id, exp: Date.now() + 7*24*60*60*1000 }))

// ─────────────────────────────────────────────────────────
// REGISTER
// ─────────────────────────────────────────────────────────
export const register = async (name, email, password) => {
  // 1️⃣ Try real backend first
  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
      signal: AbortSignal.timeout(4000),
    })
    const data = await res.json()
    if (data.success) { saveToken(data.token); saveUser(data.user) }
    return data
  } catch {
    // 2️⃣ Backend offline → use local storage
    const users = getLocalUsers()
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' }
    }
    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' }
    }
    const user = { id: Date.now().toString(), name, email, passwordHash: simpleHash(password), createdAt: new Date().toISOString() }
    users.push(user)
    saveLocalUsers(users)
    const token = fakeToken(user.id)
    const safeUser = { id: user.id, name: user.name, email: user.email }
    saveToken(token); saveUser(safeUser)
    return { success: true, message: 'Account created! (Demo mode — no backend)', token, user: safeUser, demo: true }
  }
}

// ─────────────────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────────────────
export const login = async (email, password) => {
  // 1️⃣ Try real backend first
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      signal: AbortSignal.timeout(4000),
    })
    const data = await res.json()
    if (data.success) { saveToken(data.token); saveUser(data.user) }
    return data
  } catch {
    // 2️⃣ Backend offline → check local storage
    const users = getLocalUsers()
    const user = users.find(u => u.email === email)
    if (!user || user.passwordHash !== simpleHash(password)) {
      return { success: false, message: 'Invalid email or password' }
    }
    const token = fakeToken(user.id)
    const safeUser = { id: user.id, name: user.name, email: user.email }
    saveToken(token); saveUser(safeUser)
    return { success: true, message: 'Login successful! (Demo mode)', token, user: safeUser, demo: true }
  }
}

// ─────────────────────────────────────────────────────────
// LOGOUT
// ─────────────────────────────────────────────────────────
export const logout = async () => {
  const token = getToken()
  if (token) {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(3000),
    }).catch(() => {})
  }
  removeToken()
}

// ─────────────────────────────────────────────────────────
// ME / DASHBOARD
// ─────────────────────────────────────────────────────────
export const fetchMe = async () => {
  const token = getToken()
  if (!token) return null
  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(4000),
    })
    const data = await res.json()
    return data.success ? data.user : null
  } catch {
    return getUser()
  }
}

export const fetchDashboard = async () => {
  const token = getToken()
  try {
    const res = await fetch(`${API_URL}/user/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(4000),
    })
    return res.json()
  } catch {
    const user = getUser()
    return { success: true, demo: true, user, message: 'Demo mode — backend offline' }
  }
}
