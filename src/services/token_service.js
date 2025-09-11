// src/services/token_service.js

const NS = 'jobpulseai'
const KEY_TOKEN = `${NS}:token`
const KEY_USER  = `${NS}:user`

const safeGet = (k) => {
  try { return localStorage.getItem(k) } catch { return null }
}
const safeSet = (k, v) => {
  try { localStorage.setItem(k, v); return true } catch { return false }
}
const safeRemove = (k) => {
  try { localStorage.removeItem(k); return true } catch { return false }
}
const emit = (name, detail) => {
  try { window.dispatchEvent(new CustomEvent(name, { detail })) } catch {}
}

const TokenService = {
  // ---------- TOKEN ----------
  getToken() {
    return safeGet(KEY_TOKEN) || ''
  },

  setToken(token) {
    const t = typeof token === 'string' ? token.trim() : ''
    if (!t) return this.clearToken()
    if (safeSet(KEY_TOKEN, t)) {
      emit('auth:token-set', { token: t })
      emit('auth:changed', this.getAuthSnapshot())
    }
  },

  clearToken() { // preferred name
    if (safeRemove(KEY_TOKEN)) {
      emit('auth:token-removed')
      emit('auth:changed', this.getAuthSnapshot())
    }
  },

  // Back-compat alias (in case some code calls removeToken)
  removeToken() { this.clearToken() },

  // ---------- USER ----------
  getUser() {
    try {
      const raw = safeGet(KEY_USER)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  },

  setUser(userObj) {
    if (userObj && typeof userObj === 'object') {
      if (safeSet(KEY_USER, JSON.stringify(userObj))) {
        emit('auth:user-set', { user: userObj })
        emit('auth:changed', this.getAuthSnapshot())
      }
    }
  },

  clearUser() { // preferred name
    if (safeRemove(KEY_USER)) {
      emit('auth:user-removed')
      emit('auth:changed', this.getAuthSnapshot())
    }
  },

  // Back-compat alias
  removeUser() { this.clearUser() },

  // ---------- HELPERS ----------
  isLoggedIn() {
    return !!this.getToken()
  },

  clearAll() {
    this.clearToken()
    this.clearUser()
    emit('auth:cleared')
    emit('auth:changed', this.getAuthSnapshot())
  },

  /**
   * Convenience: hydrate from API auth response
   * expects { user, token } like our /auth/login or /auth/register
   */
  hydrate(authPayload = {}) {
    const { token, user } = authPayload || {}
    if (token) this.setToken(token)
    if (user)  this.setUser(user)
    return this.getAuthSnapshot()
  },

  /**
   * Cross-tab sync: mirror localStorage "storage" events into our custom events
   * Call once at app startup (e.g., in main.js)
   */
  bindCrossTabSync() {
    try {
      window.addEventListener('storage', (e) => {
        if (e.key === KEY_TOKEN) {
          emit(e.newValue ? 'auth:token-set' : 'auth:token-removed', { token: e.newValue || '' })
          emit('auth:changed', this.getAuthSnapshot())
        }
        if (e.key === KEY_USER) {
          emit(e.newValue ? 'auth:user-set' : 'auth:user-removed', { user: this.getUser() })
          emit('auth:changed', this.getAuthSnapshot())
        }
      })
    } catch {}
  },

  getAuthSnapshot() {
    const token = this.getToken()
    const user  = this.getUser()
    return { token, user, isLoggedIn: !!token }
  },
}

export default TokenService
export { KEY_TOKEN, KEY_USER }
