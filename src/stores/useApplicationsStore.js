// src/stores/useApplicationsStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useApplicationsStore = defineStore('applications', () => {
  const mine = ref([])
  const loading = ref(false)
  const error = ref('')

  async function applyToJob(jobId, payload) {
    // payload: { cover_letter: '...' }
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.post(`/api/v1/jobs/${jobId}/apply`, payload)
      return data
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to apply'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function fetchMyApplications() {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/applications')
      mine.value = Array.isArray(data) ? data : (data?.data || [])
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load applications'
      throw e
    } finally {
      loading.value = false
    }
  }

  // Employer/Admin
  async function fetchJobApplications(jobId) {
    const { data } = await api.get(`/api/v1/jobs/${jobId}/applications`)
    return Array.isArray(data) ? data : (data?.data || [])
  }

  async function deleteApplication(id) {
    await api.delete(`/api/v1/applications/${id}`)
    mine.value = mine.value.filter(a => a.id !== id)
  }

  return {
    mine, loading, error,
    applyToJob, fetchMyApplications, fetchJobApplications, deleteApplication,
  }
})
