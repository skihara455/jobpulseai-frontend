// src/stores/useAuthStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import AuthService from '@/services/auth_service'
import TokenService from '@/services/token_service'

export const useAuthStore = defineStore('auth', () => {
  // --- state ---
  const user = ref(TokenService.getUser())
  const loading = ref(false)
  const error = ref('')

  // --- getters ---
  const isAuthenticated = computed(() => !!TokenService.getToken())
  const roleName = computed(() => {
    // backend may return role as string or object; normalize
    const r = user.value?.role
    return typeof r === 'string' ? r : r?.name || null
  })
  const isAdmin = computed(() => String(roleName.value || '').toLowerCase() === 'admin')

  // --- actions ---
  async function init() {
    // Called once at app start
    if (TokenService.getToken() && !user.value) {
      await fetchMe()
    }
  }

  async function signup(form) {
    loading.value = true
    error.value = ''
    try {
      const u = await AuthService.signup(form)
      user.value = u
      return u
    } catch (e) {
      error.value = e?.response?.data?.message || e.message || 'Sign up failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function login(form) {
    loading.value = true
    error.value = ''
    try {
      const u = await AuthService.login(form)
      user.value = u
      return u
    } catch (e) {
      error.value = e?.response?.data?.message || e.message || 'Login failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function fetchMe() {
    loading.value = true
    error.value = ''
    try {
      const { user: me } = await AuthService.getMe()
      user.value = me || null
      return user.value
    } catch (e) {
      // 401 or any error → clear local auth
      TokenService.clearAll()
      user.value = null
      error.value = e?.response?.data?.message || e.message || 'Session expired'
      return null
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    loading.value = true
    error.value = ''
    try {
      await AuthService.logout()
    } finally {
      TokenService.clearAll()
      user.value = null
      loading.value = false
    }
  }

  return {
    // state
    user, loading, error,
    // getters
    isAuthenticated, roleName, isAdmin,
    // actions
    init, signup, login, fetchMe, logout,
  }
})
