// src/stores/useAuthStore.js
import { defineStore } from 'pinia'
import { ref, computed, onMounted } from 'vue'
import AuthService from '@/services/auth_service'
import TokenService from '@/services/token_service'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(TokenService.getUser())
  const loading = ref(false)
  const error = ref('')

  const isAuthenticated = computed(() => !!TokenService.getToken())
  const roleName = computed(() => user.value?.role?.name || user.value?.role || null)
  const isAdmin = computed(() => String(roleName.value).toLowerCase() === 'admin')
  const isEmployer = computed(() => String(roleName.value).toLowerCase() === 'employer')
  const isSeeker = computed(() => String(roleName.value).toLowerCase() === 'seeker')

  async function signup(payload) {
    error.value = ''
    loading.value = true
    try {
      const u = await AuthService.signup(payload)
      user.value = u
      return u
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Sign up failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function login(payload) {
    error.value = ''
    loading.value = true
    try {
      const u = await AuthService.login(payload)
      user.value = u
      return u
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Login failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function fetchMe() {
    if (!TokenService.getToken()) return null
    error.value = ''
    loading.value = true
    try {
      const u = await AuthService.getMe()
      user.value = u
      TokenService.setUser(u)
      return u
    } catch (e) {
      // token might be invalid
      await logout()
      return null
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    error.value = ''
    loading.value = true
    try {
      await AuthService.logout()
    } finally {
      TokenService.clearAll()
      user.value = null
      loading.value = false
    }
  }

  // Keep store in sync with TokenService events (nav updates without refresh)
  function bindAuthEvents() {
    window.addEventListener('auth:user-set', () => { user.value = TokenService.getUser() })
    window.addEventListener('auth:user-removed', () => { user.value = null })
    window.addEventListener('auth:cleared', () => { user.value = null })
  }

  // Optional: call this once in App.vue onMounted(() => auth.init())
  async function init() {
    bindAuthEvents()
    if (TokenService.getToken() && !user.value) {
      await fetchMe()
    }
  }

  return {
    // state
    user, loading, error,
    // getters
    isAuthenticated, roleName, isAdmin, isEmployer, isSeeker,
    // actions
    init, signup, login, fetchMe, logout,
  }
})
