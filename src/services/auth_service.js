// src/services/auth_service.js
import api from './api'
import TokenService from './token_service'

const AuthService = {
  async signup(payload) {
    // { name, email, password, password_confirmation, role_id }
    const res = await api.post('/api/v1/auth/register', payload)
    const { user, token } = res.data
    TokenService.setToken(token)
    TokenService.setUser(user)
    return user
  },

  async login(payload) {
    // { email, password }
    const res = await api.post('/api/v1/auth/login', payload)
    const { user, token } = res.data
    TokenService.setToken(token)
    TokenService.setUser(user)
    return user
  },

  async logout() {
    try {
      await api.post('/api/v1/auth/logout')
    } catch {
      // ignore network errors on logout
    }
    TokenService.clearAll()
  },

  async getMe() {
    const res = await api.get('/api/v1/auth/me')
    return res.data
  },
}

export default AuthService
