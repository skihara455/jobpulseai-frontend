// src/stores/useProfileStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'
import TokenService from '@/services/token_service'

export const useProfileStore = defineStore('profile', () => {
  const profile = ref(TokenService.getUser())
  const loading = ref(false)
  const error = ref('')

  async function fetchProfile() {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/auth/me')
      profile.value = data
      TokenService.setUser(data)
      return data
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load profile'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateProfile(payload) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.put('/api/v1/profile', payload)
      profile.value = data
      TokenService.setUser(data)
      return data
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to update profile'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function uploadAvatar(file) {
    const fd = new FormData()
    fd.append('avatar', file)
    const { data } = await api.post('/api/v1/profile/avatar', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    profile.value = data; TokenService.setUser(data)
    return data
  }

  async function uploadResume(file) {
    const fd = new FormData()
    fd.append('resume', file)
    const { data } = await api.post('/api/v1/profile/resume', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    profile.value = data; TokenService.setUser(data)
    return data
  }

  return { profile, loading, error, fetchProfile, updateProfile, uploadAvatar, uploadResume }
})
