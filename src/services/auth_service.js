// src/services/auth_service.js
import api from './api'
import TokenService from './token_service'

/* ---------------- helpers ---------------- */
function normalizeError(err) {
  const status = err?.response?.status || 0
  const data = err?.response?.data || {}
  return {
    status,
    message: data?.message || data?.error?.message || err?.message || 'Request failed',
    errors: data?.errors || null, // 422 field errors
    raw: data,
  }
}

function dispatchAuthChanged() {
  try { window.dispatchEvent(new Event('auth-changed')) } catch {}
}

function parseAuthResponse(data = {}) {
  // Make sure callers get a consistent shape
  const user = data.user ?? null
  const token = data.token ?? null
  const token_type = data.token_type ?? 'Bearer'
  const abilities = data.abilities ?? user?.abilities ?? null
  return { user, token, token_type, abilities }
}

/* --------------- service --------------- */
const AuthService = {
  /**
   * payload: { name, email, password, password_confirmation, role_id }
   * returns: { user, token, token_type, abilities }
   */
  async signup(payload) {
    try {
      const body = {
        ...payload,
        email: String(payload?.email || '').trim(),
        name: String(payload?.name || '').trim(),
      }
      const { data } = await api.post('/api/v1/auth/register', body)
      const parsed = parseAuthResponse(data)

      if (parsed.token) TokenService.setToken(parsed.token)
      if (parsed.user)  TokenService.setUser(parsed.user)

      dispatchAuthChanged()
      return parsed
    } catch (e) {
      throw normalizeError(e)
    }
  },

  /**
   * payload: { email, password }
   * returns: { user, token, token_type, abilities }
   */
  async login(payload) {
    try {
      const body = {
        email: String(payload?.email || '').trim(),
        password: String(payload?.password || ''),
      }
      const { data } = await api.post('/api/v1/auth/login', body)
      const parsed = parseAuthResponse(data)

      if (parsed.token) TokenService.setToken(parsed.token)
      if (parsed.user)  TokenService.setUser(parsed.user)

      dispatchAuthChanged()
      return parsed
    } catch (e) {
      throw normalizeError(e)
    }
  },

  /**
   * POST /logout
   * Always clears local state (even if server says 401 / already logged out)
   */
  async logout() {
    try {
      await api.post('/api/v1/auth/logout')
    } catch {
      // ignore network/auth errors on logout
    } finally {
      TokenService.clearAll?.()
      dispatchAuthChanged()
    }
  },

  /**
   * GET /me
   * returns: { success, user, abilities }
   */
  async getMe() {
    try {
      const { data } = await api.get('/api/v1/auth/me')
      // Keep local user fresh if changed server-side
      if (data?.user) TokenService.setUser(data.user)
      return data
    } catch (e) {
      const n = normalizeError(e)
      // If token is stale, clear and broadcast so UI resets
      if (n.status === 401) {
        TokenService.clearAll?.()
        dispatchAuthChanged()
      }
      throw n
    }
  },

  /**
   * Utilities your stores/components can use
   */
  isAuthed() {
    return !!TokenService.getToken?.()
  },

  currentUser() {
    return TokenService.getUser?.() || null
  },

  /**
   * If your app reloads, call this early (e.g., in main.js)
   * to repopulate stores from persisted token/user.
   */
  syncFromStorage() {
    // No-op if your stores already listen to 'auth-changed'
    dispatchAuthChanged()
  },
}

export default AuthService

