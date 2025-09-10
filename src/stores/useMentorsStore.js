// src/stores/useMentorsStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useMentorsStore = defineStore('mentors', () => {
  const mentors = ref([])
  const selected = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function fetchMentors(params = {}) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/mentors', { params })
      mentors.value = Array.isArray(data) ? data : (data?.data || [])
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load mentors'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function fetchMentor(id) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get(`/api/v1/mentors/${id}`)
      selected.value = data
      return data
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load mentor'
      throw e
    } finally {
      loading.value = false
    }
  }

  return { mentors, selected, loading, error, fetchMentors, fetchMentor }
})
