// src/services/api.js
import axios from 'axios'
import TokenService from './token_service'

// Base is the ROOT (http://127.0.0.1:8000)
const rawBase = import.meta.env?.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
const base = String(rawBase).replace(/\/$/, '')

const api = axios.create({
  baseURL: base, // root only
  headers: { Accept: 'application/json' },
  timeout: 20000,
})

api.interceptors.request.use((config) => {
  const token = TokenService.getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`

  // Normalize relative paths so we always hit "/..."
  if (config.url && !/^https?:\/\//i.test(config.url) && !config.url.startsWith('/')) {
    config.url = '/' + config.url
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      TokenService.clearAll()
    }
    return Promise.reject(err)
  }
)

export default api
