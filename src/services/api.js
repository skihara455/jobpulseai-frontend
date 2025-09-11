// src/services/api.js
import axios from 'axios'
import TokenService from './token_service'

// ----------------------------------------------------
// Config
// ----------------------------------------------------
const BASE = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000')
  .replace(/\/$/, '') // no trailing slash

const WITH_CREDENTIALS = !!import.meta.env.VITE_WITH_CREDENTIALS // default false (Bearer mode)
const DEBUG_HTTP = String(import.meta.env.VITE_DEBUG_HTTP || '').toLowerCase() === 'true'

// Useful to differentiate login/register from protected calls
const isAuthEndpoint = (url = '') => /\/api\/v1\/auth\/(login|register)\b/.test(url)
const isLogout = (url = '') => /\/api\/v1\/auth\/logout\b/.test(url)

// ----------------------------------------------------
// Axios instance
// ----------------------------------------------------
const api = axios.create({
  baseURL: BASE,                  // ROOT; do not include /api here
  withCredentials: WITH_CREDENTIALS, // keep false for Bearer token flow
  timeout: 20000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest', // helps Laravel treat as AJAX
  },
})

// ----------------------------------------------------
// Request interceptor: attach Bearer token
// ----------------------------------------------------
api.interceptors.request.use((config) => {
  const token = TokenService.getToken?.()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }

  if (DEBUG_HTTP) {
    console.debug('[http >]', config.method?.toUpperCase(), config.baseURL + config.url, {
      headers: config.headers,
      data: config.data,
    })
  }

  return config
})

// ----------------------------------------------------
// Response interceptor: normalize errors + 401 handling
// ----------------------------------------------------
api.interceptors.response.use(
  (res) => {
    if (DEBUG_HTTP) {
      console.debug('[http <]', res.status, res.config?.url, res.data)
    }
    return res
  },
  (err) => {
    const cfg = err?.config || {}
    const status = err?.response?.status ?? 0
    const data = err?.response?.data

    // Normalized shape for callers
    err.normalized = {
      status,
      message:
        data?.message ||
        data?.error?.message ||
        err?.message ||
        'Request failed',
      errors: data?.errors || null, // Laravel 422 field errors
      raw: data,
    }

    // Smarter 401 handling:
    // - If it's a login/register attempt, don't nuke an existing token—just bubble the error.
    // - For all other endpoints (including /me, /logout), clear local auth so UI can react.
    if (status === 401 && !isAuthEndpoint(cfg?.url || '')) {
      try {
        TokenService.clearAll?.()
      } catch {}
      // Broadcast to any listeners (e.g., stores) to reset state
      try {
        window.dispatchEvent(new Event('auth-changed'))
      } catch {}
    }

    if (DEBUG_HTTP) {
      console.debug('[http x]', status, cfg?.url, err.normalized)
    }

    return Promise.reject(err)
  }
)

// ----------------------------------------------------
// Path helper for api v1
// ----------------------------------------------------
const v1 = (path = '') => `/api/v1${path.startsWith('/') ? path : `/${path}`}`

// ----------------------------------------------------
// Lightweight helpers for common patterns
// ----------------------------------------------------
const httpV1 = {
  get: (path, config) => api.get(v1(path), config),
  delete: (path, config) => api.delete(v1(path), config),
  post: (path, body = {}, config) => api.post(v1(path), body, config),
  put: (path, body = {}, config) => api.put(v1(path), body, config),
  patch: (path, body = {}, config) => api.patch(v1(path), body, config),

  // Upload (multipart/form-data)
  upload: (path, formData, config = {}) =>
    api.post(v1(path), formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      ...config,
    }),

  // Download blobs (files)
  blob: (path, config = {}) =>
    api.get(v1(path), { responseType: 'blob', ...config }),
}

// ----------------------------------------------------
// Diagnostics helpers (optional)
// ----------------------------------------------------
const diag = {
  echoAuth: () => httpV1.get('/debug/echo-auth').then(r => r.data),
  health: () => httpV1.get('/health').then(r => r.data),
}

// ----------------------------------------------------
// Export
//  - api: raw axios instance (BASE root)
//  - v1: helpers that auto-prefix /api/v1
//  - diag: optional diagnostics
// ----------------------------------------------------
export { httpV1 as v1, diag }
export default api
