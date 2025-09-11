// src/stores/useJobsStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useJobsStore = defineStore('jobs', () => {
  const jobs = ref([])
  const job = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function fetchAll(params = {}) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/jobs', { params })
      jobs.value = Array.isArray(data) ? data : (data.data || [])
    } catch (e) {
      error.value = e?.response?.data?.message || e.message || 'Failed to load jobs'
    } finally {
      loading.value = false
    }
  }

  async function fetchOne(id) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get(`/api/v1/jobs/${id}`)
      job.value = data
    } catch (e) {
      error.value = e?.response?.data?.message || e.message || 'Failed to load job'
    } finally {
      loading.value = false
    }
  }

  return { jobs, job, loading, error, fetchAll, fetchOne }
})
