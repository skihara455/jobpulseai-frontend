// src/stores/useNotificationsStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useNotificationsStore = defineStore('notifications', () => {
  const items = ref([])
  const loading = ref(false)
  const error = ref('')
  const unreadCount = ref(0)

  async function fetchNotifications() {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/notifications')
      items.value = Array.isArray(data) ? data : (data?.data || [])
      unreadCount.value = items.value.filter(n => !n.read_at && !n.read).length
    } catch (e) {
      error.value = e?.response?.data?.error?.message || 'Failed to load notifications'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function markRead(id) {
    await api.post(`/api/v1/notifications/${id}/read`)
    items.value = items.value.map(n => n.id === id ? { ...n, read_at: new Date().toISOString(), read: true } : n)
    unreadCount.value = Math.max(0, unreadCount.value - 1)
  }

  async function markAllRead() {
    await api.post('/api/v1/notifications/read-all')
    items.value = items.value.map(n => ({ ...n, read_at: new Date().toISOString(), read: true }))
    unreadCount.value = 0
  }

  async function remove(id) {
    await api.delete(`/api/v1/notifications/${id}`)
    const wasUnread = items.value.find(n => n.id === id && (!n.read_at && !n.read))
    items.value = items.value.filter(n => n.id !== id)
    if (wasUnread) unreadCount.value = Math.max(0, unreadCount.value - 1)
  }

  return { items, loading, error, unreadCount, fetchNotifications, markRead, markAllRead, remove }
})
