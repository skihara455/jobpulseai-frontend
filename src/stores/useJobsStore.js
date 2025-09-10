// src/stores/useJobsStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useJobsStore = defineStore('jobs', () => {
  const jobs = ref([])
  const selected = ref(null)
  const loading = ref(false)
  const error = ref('')
  const meta = ref({ page: 1, per_page: 10, total: 0 })

  async function fetchJobs(params = {}) {
    loading.value = true
    error.value = ''
    try {
      const { page = 1, perPage = 10, q = '' } = params
      const { data } = await api.get('/api/v1/jobs', {
        params: { page, per_page: perPage, q },
      })
      // Support both paginated and plain arrays
      if (Array.isArray(data)) {
        jobs.value = data
        meta.value = { page, per_page: perPage, total: data.length }
      } else {
        jobs.value = data.data || data.items || []
        meta.value = {
          page: data.current_page || page,
          per_page: data.per_page || perPage,
          total: data.total || jobs.value.length,
        }
      }
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load jobs'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function fetchJob(id) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get(`/api/v1/jobs/${id}`)
      selected.value = data
      return data
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load job'
      throw e
    } finally {
      loading.value = false
    }
  }

  // Employer/Admin only
  async function createJob(payload) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.post('/api/v1/jobs', payload)
      // optimistic add at top
      jobs.value = [data, ...jobs.value]
      return data
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to create job'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateJob(id, payload) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.put(`/api/v1/jobs/${id}`, payload)
      jobs.value = jobs.value.map(j => (j.id === id ? data : j))
      if (selected.value?.id === id) selected.value = data
      return data
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to update job'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function deleteJob(id) {
    loading.value = true
    error.value = ''
    try {
      await api.delete(`/api/v1/jobs/${id}`)
      jobs.value = jobs.value.filter(j => j.id !== id)
      if (selected.value?.id === id) selected.value = null
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to delete job'
      throw e
    } finally {
      loading.value = false
    }
  }

  // Saved jobs (user)
  async function saveJob(id) {
    await api.post(`/api/v1/jobs/${id}/save`)
  }
  async function unsaveJob(id) {
    await api.delete(`/api/v1/jobs/${id}/save`)
  }
  async function fetchSavedJobs() {
    const { data } = await api.get('/api/v1/saved-jobs')
    return Array.isArray(data) ? data : (data?.data || [])
  }

  return {
    jobs, selected, loading, error, meta,
    fetchJobs, fetchJob, createJob, updateJob, deleteJob,
    saveJob, unsaveJob, fetchSavedJobs,
  }
})
