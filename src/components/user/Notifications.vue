<template>
  <v-container class="notifications">
    <!-- Header -->
    <section class="mb-6">
      <v-row align="center">
        <v-col cols="12" md="8">
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-2">Notifications</h1>
          <p class="text-h6 text-medium-emphasis">Stay updated with your career activities</p>
        </v-col>
        <v-col cols="12" md="4" class="text-md-end">
          <v-btn
            variant="outlined"
            color="primary"
            @click="markAllAsRead"
            :loading="markingAllAsRead || ns.loading"
            :disabled="!anyUnread"
          >
            <v-icon start>mdi-check-all</v-icon> Mark All as Read
          </v-btn>
        </v-col>
      </v-row>
    </section>

    <!-- Stats -->
    <section class="mb-6">
      <v-row>
        <v-col v-for="s in stats" :key="s.label" cols="6" md="3">
          <v-card class="stat-card" elevation="1" rounded="lg" :color="s.active ? 'primary' : undefined">
            <v-card-text class="d-flex align-center">
              <v-avatar :color="s.active ? 'white' : s.color" size="48" class="mr-4">
                <v-icon :color="s.active ? 'primary' : 'white'">{{ s.icon }}</v-icon>
              </v-avatar>
              <div>
                <div class="stat-value" :class="s.active && 'text-white'">{{ s.value }}</div>
                <div class="stat-label" :class="s.active && 'text-white'">{{ s.label }}</div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- Filters -->
    <section class="mb-6">
      <v-card elevation="1" rounded="lg">
        <v-card-text>
          <v-row align="center">
            <v-col cols="12" md="6">
              <v-btn-toggle v-model="filter" mandatory rounded="lg">
                <v-btn value="all"><v-icon start>mdi-bell</v-icon>All</v-btn>
                <v-btn value="unread"><v-icon start>mdi-email</v-icon>Unread</v-btn>
                <v-btn value="important"><v-icon start>mdi-star</v-icon>Important</v-btn>
              </v-btn-toggle>
            </v-col>
            <v-col cols="12" md="6" class="text-md-end">
              <v-btn variant="text" color="primary" @click="showFilterDialog=true"><v-icon start>mdi-filter</v-icon>Advanced Filters</v-btn>
              <v-btn variant="text" color="primary" @click="sortAscending=!sortAscending">
                <v-icon>{{ sortAscending ? 'mdi-sort-ascending' : 'mdi-sort-descending' }}</v-icon> Sort
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </section>

    <!-- List -->
    <v-card elevation="1" rounded="lg">
      <v-card-title class="text-h6 font-weight-bold">
        <v-icon color="primary" class="mr-2">mdi-bell</v-icon>{{ filterTitle }}
      </v-card-title>

      <v-alert v-if="ns.error" type="error" class="mx-4 mb-4">{{ ns.error }}</v-alert>

      <v-skeleton-loader v-if="ns.loading" class="mx-4 my-4" type="list-item-two-line@5" />

      <template v-else-if="filteredNotifications.length">
        <v-list>
          <template v-for="n in filteredNotifications" :key="n.id">
            <v-list-item
              :class="['notification-item',{unread:!n.read, important:n.important}]"
              @click="openNotification(n)"
            >
              <template #prepend>
                <v-avatar :color="colorFor(n.type)" size="48" class="mr-4">
                  <v-icon color="white">{{ iconFor(n.type) }}</v-icon>
                </v-avatar>
              </template>

              <v-list-item-title class="text-body-1 font-weight-medium mb-1">
                {{ n.title }}
                <v-icon v-if="n.important" color="warning" size="small" class="ml-1">mdi-star</v-icon>
              </v-list-item-title>
              <v-list-item-subtitle class="text-body-2 mb-2">{{ n.message }}</v-list-item-subtitle>

              <template #append>
                <div class="text-right">
                  <div class="text-caption text-medium-emphasis mb-1">{{ timeAgo(n.timestamp) }}</div>
                  <div class="d-flex justify-end">
                    <v-btn
                      v-if="!n.read"
                      icon variant="text" size="small" color="primary"
                      :loading="loadingIds.has(n.id)"
                      @click.stop="markAsRead(n)"
                      :aria-label="`Mark ${n.title} as read`"
                    >
                      <v-icon>mdi-email-open</v-icon>
                    </v-btn>
                    <v-btn icon variant="text" size="small" color="grey" @click.stop="toggleImportant(n)">
                      <v-icon>{{ n.important ? 'mdi-star' : 'mdi-star-outline' }}</v-icon>
                    </v-btn>
                    <v-btn icon variant="text" size="small" color="error" @click.stop="remove(n)">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </div>
                </div>
              </template>
            </v-list-item>
            <v-divider />
          </template>
        </v-list>
      </template>

      <v-card-text v-else class="text-center py-12">
        <v-icon size="64" color="grey-lighten-2" class="mb-4">mdi-bell-off</v-icon>
        <h3 class="text-h5 font-weight-medium mb-2">No notifications</h3>
        <p class="text-body-1 text-medium-emphasis">You're all caught up! New notifications will appear here.</p>
      </v-card-text>
    </v-card>

    <!-- Load more -->
    <section v-if="hasMoreNotifications" class="text-center mt-6">
      <v-btn color="primary" variant="outlined" @click="loadMore" :loading="loadingMore">Load More Notifications</v-btn>
    </section>

    <!-- Empty state w/ reset -->
    <section v-if="!filteredNotifications.length && !ns.loading" class="text-center mt-12">
      <v-icon size="96" color="grey-lighten-2" class="mb-4">mdi-bell-check</v-icon>
      <h3 class="text-h5 font-weight-medium mb-2">No notifications found</h3>
      <p class="text-body-1 text-medium-emphasis mb-4">Try adjusting your filters or check back later.</p>
      <v-btn color="primary" @click="resetFilters">Reset Filters</v-btn>
    </section>

    <!-- Filters dialog -->
    <v-dialog v-model="showFilterDialog" max-width="480">
      <v-card rounded="lg">
        <v-card-title class="text-h5 font-weight-bold">
          <v-icon color="primary" class="mr-2">mdi-filter</v-icon>Advanced Filters
        </v-card-title>
        <v-card-text>
          <v-select
            v-model="typeFilter"
            :items="notificationTypes"
            item-title="title"
            item-value="value"
            label="Notification Type"
            multiple chips variant="outlined"
          />
          <v-menu v-model="dateMenu" :close-on-content-click="false">
            <template #activator="{ props }">
              <v-text-field v-bind="props" v-model="dateRangeText" label="Date Range" variant="outlined" prepend-inner-icon="mdi-calendar" readonly/>
            </template>
            <v-date-picker v-model="dateRange" range @update:model-value="dateMenu=false"/>
          </v-menu>
        </v-card-text>
        <v-card-actions>
          <v-spacer/><v-btn variant="text" @click="clearFilters">Clear</v-btn>
          <v-btn color="primary" @click="showFilterDialog=false">Apply</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar v-model="showSnackbar" :color="snackbarColor" timeout="3000">
      {{ snackbarMessage }}
      <template #actions><v-btn variant="text" @click="showSnackbar=false">Close</v-btn></template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useNotificationsStore } from '@/stores/useNotificationsStore'

const router = useRouter()
const ns = useNotificationsStore()

/* UI State */
const filter = ref('all')
const sortAscending = ref(false)
const showFilterDialog = ref(false)
const typeFilter = ref([])
const dateRange = ref([])
const dateMenu = ref(false)
const markingAllAsRead = ref(false)
const loadingMore = ref(false)
const showSnackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')
const hasMoreNotifications = ref(false) // set true if you add pagination
const loadingIds = ref(new Set())

/* Map raw backend item -> UI shape */
function mapItem(raw) {
  const read = typeof raw.read === 'boolean'
    ? raw.read
    : (raw.read_at ? true : false)

  return {
    id: raw.id,
    type: raw.type || raw.category || 'system',
    title: raw.title || raw.subject || 'Notification',
    message: raw.message || raw.body || '',
    timestamp: raw.created_at || raw.timestamp || new Date().toISOString(),
    read,
    important: !!raw.important, // local toggle if backend doesn’t support
    action: raw.action || null,
  }
}

/* Source list from store */
const notifications = computed(() => (ns.items || []).map(mapItem))

/* Derived/computed */
const anyUnread = computed(() => notifications.value.some(n => !n.read))

const filteredNotifications = computed(() => {
  let list = [...notifications.value]

  if (typeFilter.value.length) list = list.filter(n => typeFilter.value.includes(n.type))

  if (dateRange.value.length === 2) {
    const [start, end] = dateRange.value.map(d => new Date(d))
    list = list.filter(n => new Date(n.timestamp) >= start && new Date(n.timestamp) <= end)
  }

  if (filter.value === 'unread') list = list.filter(n => !n.read)
  else if (filter.value === 'important') list = list.filter(n => n.important)

  list.sort((a,b) => sortAscending.value
    ? new Date(a.timestamp) - new Date(b.timestamp)
    : new Date(b.timestamp) - new Date(a.timestamp))

  return list
})

const dateRangeText = computed(() =>
  dateRange.value.length === 2 ? `${fmtDate(dateRange.value[0])} - ${fmtDate(dateRange.value[1])}` : 'Select date range'
)

const stats = computed(() => {
  const total = notifications.value.length
  const unread = notifications.value.filter(n => !n.read).length
  const important = notifications.value.filter(n => n.important).length
  const weekAgo = new Date(Date.now() - 7*24*60*60*1000)
  const thisWeek = notifications.value.filter(n => new Date(n.timestamp) > weekAgo).length
  return [
    { icon:'mdi-bell', label:'Total',      value:String(total),    color:'primary',   active:false },
    { icon:'mdi-email',label:'Unread',     value:String(unread),   color:'secondary', active:true  },
    { icon:'mdi-star', label:'Important',  value:String(important),color:'warning',   active:false },
    { icon:'mdi-clock',label:'This Week',  value:String(thisWeek), color:'success',   active:false },
  ]
})

const filterTitle = computed(() => filter.value === 'unread' ? 'Unread Notifications'
  : filter.value === 'important' ? 'Important Notifications'
  : 'All Notifications')

/* Helpers */
const iconFor  = (t) => ({ job:'mdi-briefcase', application:'mdi-file-document', message:'mdi-email', skill:'mdi-school', event:'mdi-calendar', achievement:'mdi-trophy', system:'mdi-cog', recommendation:'mdi-lightbulb' }[t] || 'mdi-bell')
const colorFor = (t) => ({ job:'primary', application:'secondary', message:'info', skill:'success', event:'warning', achievement:'purple', system:'grey', recommendation:'teal' }[t] || 'grey')

const fmtDate = (d) => new Date(d).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'})
const timeAgo = (ts) => {
  const diff = Date.now() - new Date(ts).getTime()
  const m = Math.floor(diff/60000), h = Math.floor(diff/3600000), d = Math.floor(diff/86400000)
  if (m < 1) return 'Just now'
  if (m < 60) return `${m}m ago`
  if (h < 24) return `${h}h ago`
  if (d < 7)  return `${d}d ago`
  return fmtDate(ts)
}

/* Snackbar helper */
const showMsg = (msg, color='success') => { snackbarMessage.value = msg; snackbarColor.value = color; showSnackbar.value = true }

/* Actions (wire to store) */
async function markAsRead(n) {
  loadingIds.value.add(n.id)
  try {
    await ns.markRead(n.id)
    n.read = true
    showMsg('Notification marked as read')
  } catch (e) {
    showMsg('Failed to mark as read', 'error')
  } finally {
    loadingIds.value.delete(n.id)
  }
}

async function markAllAsRead() {
  if (!anyUnread.value) return
  markingAllAsRead.value = true
  try {
    await ns.markAllRead()
    // reflect locally
    ns.items = ns.items.map(it => ({ ...it, read: true, read_at: it.read_at || new Date().toISOString() }))
    showMsg('All notifications marked as read')
  } catch (e) {
    showMsg('Failed to mark all as read', 'error')
  } finally {
    markingAllAsRead.value = false
  }
}

function toggleImportant(n) {
  n.important = !n.important // local-only toggle
  showMsg(n.important ? 'Marked as important' : 'Removed from important', 'info')
}

async function remove(n) {
  loadingIds.value.add(n.id)
  try {
    await ns.remove(n.id)
    showMsg('Notification removed', 'info')
  } catch (e) {
    showMsg('Failed to remove', 'error')
  } finally {
    loadingIds.value.delete(n.id)
  }
}

function openNotification(n) {
  if (!n.read) markAsRead(n)
  // Optional routing if backend provides a link/route
  if (n.action?.route) router.push(n.action.route)
  else if (n.action?.path) router.push(n.action.path)
}

/* Filters ctrl */
function resetFilters() { filter.value='all'; typeFilter.value=[]; dateRange.value=[] }
function clearFilters() { typeFilter.value=[]; dateRange.value=[] }

/* Pagination stub (extend your store if you add backend paging) */
async function loadMore() {
  loadingMore.value = true
  try {
    // Example: if you later add paging, call ns.fetchAll({ page: nextPage })
    hasMoreNotifications.value = false
    showMsg('No more notifications', 'info')
  } finally {
    loadingMore.value = false
  }
}

/* Initial load */
onMounted(() => {
  ns.fetchAll()
})
</script>

<style scoped>
.notifications{padding:24px 0 48px}
.stat-card{transition:.25s;cursor:pointer}
.stat-card:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,.15)!important}
.stat-value{font-size:1.5rem;font-weight:700}
.stat-label{font-size:.9rem;color:rgba(0,0,0,.7);text-transform:uppercase;letter-spacing:.5px}
.notification-item{transition:.2s;cursor:pointer}
.notification-item:hover{background:rgba(0,0,0,.02)}
.notification-item.unread{background:rgba(var(--v-theme-primary),.05);border-left:4px solid rgb(var(--v-theme-primary))}
.notification-item.important{background:rgba(var(--v-theme-warning),.05)}
@media (max-width:600px){
  .text-md-end{text-align:left!important}
  .notification-item{padding:16px 8px}
}
</style>
