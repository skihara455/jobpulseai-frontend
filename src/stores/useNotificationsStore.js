// src/stores/useNotificationsStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useNotificationsStore = defineStore('notifications', () => {
  const items = ref([])
  const loading = ref(false)
  const error = ref('')

  async function fetchAll() {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/notifications')
      items.value = Array.isArray(data) ? data : (data.data || [])
    } catch (e) {
      error.value = e?.response?.data?.message || e.message || 'Failed to load notifications'
    } finally {
      loading.value = false
    }
  }

  async function markRead(id) {
    try {
      await api.post(`/api/v1/notifications/${id}/read`)
      const i = items.value.findIndex(n => String(n.id) === String(id))
      if (i >= 0) items.value[i].read = true
    } catch {}
  }

  async function markAllRead() {
    try {
      await api.post('/api/v1/notifications/read-all')
      items.value = items.value.map(n => ({ ...n, read: true }))
    } catch {}
  }

  async function remove(id) {
    try {
      await api.delete(`/api/v1/notifications/${id}`)
      items.value = items.value.filter(n => String(n.id) !== String(id))
    } catch {}
  }

  return { items, loading, error, fetchAll, markRead, markAllRead, remove }
})
