// src/services/token_service.js

const NS = 'jobpulseai'
const KEY_TOKEN = `${NS}:token`
const KEY_USER  = `${NS}:user`

const TokenService = {
  // ---- TOKEN ----
  getToken() {
    return localStorage.getItem(KEY_TOKEN) || ''
  },
  setToken(token) {
    if (typeof token === 'string' && token.trim()) {
      localStorage.setItem(KEY_TOKEN, token)
      window.dispatchEvent(new Event('auth:token-set'))
    }
  },
  removeToken() {
    localStorage.removeItem(KEY_TOKEN)
    window.dispatchEvent(new Event('auth:token-removed'))
  },

  // ---- USER ----
  getUser() {
    try {
      const raw = localStorage.getItem(KEY_USER)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  },
  setUser(userObj) {
    if (userObj && typeof userObj === 'object') {
      localStorage.setItem(KEY_USER, JSON.stringify(userObj))
      window.dispatchEvent(new Event('auth:user-set'))
    }
  },
  removeUser() {
    localStorage.removeItem(KEY_USER)
    window.dispatchEvent(new Event('auth:user-removed'))
  },

  // ---- HELPERS ----
  isLoggedIn() {
    return !!this.getToken()
  },
  clearAll() {
    this.removeToken()
    this.removeUser()
    window.dispatchEvent(new Event('auth:cleared'))
  },
}

export default TokenService
