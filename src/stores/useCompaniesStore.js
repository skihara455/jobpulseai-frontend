// src/stores/useCompaniesStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useCompaniesStore = defineStore('companies', () => {
  const companies = ref([])
  const selected = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function fetchCompanies(params = {}) {
    loading.value = true
    error.value = ''
    try {
      const { q = '', page = 1, perPage = 50 } = params
      const { data } = await api.get('/api/v1/companies', {
        params: { q, page, per_page: perPage }
      })
      companies.value = Array.isArray(data) ? data : (data?.data || [])
      return companies.value
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load companies'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function fetchCompany(id) {
    const { data } = await api.get(`/api/v1/companies/${id}`)
    selected.value = data
    return data
  }

  async function createCompany(payload) {
    // payload: { name, website?, location?, description? }
    const { data } = await api.post('/api/v1/companies', payload)
    companies.value = [data, ...companies.value]
    return data
  }

  async function uploadLogo(id, file) {
    const fd = new FormData()
    fd.append('logo', file)
    const { data } = await api.post(`/api/v1/companies/${id}/logo`, fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    // update local list
    companies.value = companies.value.map(c => (c.id === id ? data : c))
    if (selected.value?.id === id) selected.value = data
    return data
  }

  return { companies, selected, loading, error, fetchCompanies, fetchCompany, createCompany, uploadLogo }
})
