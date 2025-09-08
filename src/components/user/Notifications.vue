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
          <v-btn variant="outlined" color="primary" @click="markAllAsRead" :loading="markingAllAsRead">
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

      <template v-if="filteredNotifications.length">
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
                    <v-btn v-if="!n.read" icon variant="text" size="small" color="primary" @click.stop="markAsRead(n)">
                      <v-icon>mdi-email-open</v-icon>
                    </v-btn>
                    <v-btn icon variant="text" size="small" color="grey" @click.stop="toggleImportant(n)">
                      <v-icon>{{ n.important ? 'mdi-star' : 'mdi-star-outline' }}</v-icon>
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
    <section v-if="!filteredNotifications.length && !loadingMore" class="text-center mt-12">
      <v-icon size="96" color="grey-lighten-2" class="mb-4">mdi-bell-check</v-icon>
      <h3 class="text-h5 font-weight-medium mb-2">No notifications found</h3>
      <p class="text-body-1 text-medium-emphasis mb-4">Try adjusting your filters or check back later.</p>
      <v-btn color="primary" @click="resetFilters">Reset Filters</v-btn>
    </section>

    <!-- Filters dialog -->
    <v-dialog v-model="showFilterDialog" max-width="480">
      <v-card rounded="lg">
        <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-filter</v-icon>Advanced Filters</v-card-title>
        <v-card-text>
          <v-select v-model="typeFilter" :items="notificationTypes" item-title="title" item-value="value" label="Notification Type" multiple chips variant="outlined"/>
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/* State */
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
const hasMoreNotifications = ref(true)

/* Seed data (demo) */
const notifications = ref([
  { id:1, type:'job', title:'New Job Match', message:'Senior Frontend Developer at TechCorp (92% match)', timestamp:new Date(Date.now()-5*60*1000),  read:false, important:true,  action:{ route:{ name:'JobDetails', params:{ id:123 }}}},
  { id:2, type:'application', title:'Application Viewed', message:'Product Manager at InnovateCo viewed', timestamp:new Date(Date.now()-30*60*1000), read:false, important:false, action:{ route:{ name:'Applications' }}},
  { id:3, type:'message', title:'New Message', message:'Sarah Johnson sent you a message', timestamp:new Date(Date.now()-2*60*60*1000), read:true,  important:true,  action:{ route:{ name:'Messages' }}},
  { id:4, type:'event', title:'Upcoming Event', message:'Interview Workshop starts in 2 days', timestamp:new Date(Date.now()-24*60*60*1000), read:true, important:false, action:{ route:{ name:'Events' }}},
  { id:5, type:'achievement', title:'Achievement Unlocked', message:'Completed React Mastery course', timestamp:new Date(Date.now()-2*24*60*60*1000), read:true, important:true, action:{ route:{ name:'Achievements' }}},
  { id:6, type:'system', title:'System Update', message:'New features on your dashboard', timestamp:new Date(Date.now()-3*24*60*60*1000), read:true, important:false, action:{ route:{ name:'Home' }}},
])

/* Computed */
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

/* Actions */
const showMsg = (msg, color='success') => { snackbarMessage.value = msg; snackbarColor.value = color; showSnackbar.value = true }

const markAsRead = (n) => { n.read = true; showMsg('Notification marked as read') }
const markAllAsRead = () => {
  markingAllAsRead.value = true
  setTimeout(() => {
    notifications.value.forEach(n => n.read = true)
    markingAllAsRead.value = false
    showMsg('All notifications marked as read')
  }, 400)
}
const toggleImportant = (n) => { n.important = !n.important; showMsg(n.important ? 'Marked as important' : 'Removed from important', 'info') }
const openNotification = (n) => {
  if (!n.read) n.read = true
  if (n.action?.route) router.push(n.action.route)
}
const resetFilters = () => { filter.value='all'; typeFilter.value=[]; dateRange.value=[] }
const clearFilters = () => { typeFilter.value=[]; dateRange.value=[] }
const loadMore = () => {
  loadingMore.value = true
  setTimeout(() => {
    // Example: append 0 new to simulate end of list
    hasMoreNotifications.value = false
    loadingMore.value = false
    showMsg('No more notifications', 'info')
  }, 600)
}

/* Select items */
const notificationTypes = [
  { value:'job', title:'Job Alerts' }, { value:'application', title:'Applications' }, { value:'message', title:'Messages' },
  { value:'skill', title:'Skills' }, { value:'event', title:'Events' }, { value:'achievement', title:'Achievements' },
  { value:'system', title:'System' }, { value:'recommendation', title:'Recommendations' }
]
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
