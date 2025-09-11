<template>
  <v-app-bar :color="navColor" :elevation="elevation" :height="navHeight" class="navbar">
    <!-- Brand -->
    <router-link to="/home" class="brand-link" aria-label="Go to Home">
      <div class="brand-container">
        <v-icon :size="logoSize" color="white" class="brand-icon">mdi-rocket</v-icon>
        <span class="brand-text">JobPulseAI</span>
      </div>
    </router-link>

    <v-spacer />

    <!-- Desktop Nav -->
    <div class="nav-links d-none d-md-flex" role="navigation" aria-label="Primary">
      <v-btn
        v-for="item in navItems"
        :key="item.title"
        :to="item.to"
        variant="text"
        class="nav-btn"
        :class="{ 'active-nav-btn': isActive(item.to) }"
        :prepend-icon="item.icon"
      >
        {{ item.title }}
      </v-btn>

      <!-- Tools -->
      <v-menu open-on-hover location="bottom" :offset="8" transition="slide-y-transition">
        <template #activator="{ props }">
          <v-btn v-bind="props" variant="text" class="nav-btn" prepend-icon="mdi-tools" append-icon="mdi-chevron-down">
            Tools
          </v-btn>
        </template>
        <v-list nav class="tools-dropdown">
          <v-list-item
            v-for="tool in toolsItems"
            :key="tool.title"
            :to="tool.to"
            :prepend-icon="tool.icon"
            :title="tool.title"
          />
        </v-list>
      </v-menu>
    </div>

    <v-spacer />

    <!-- Search -->
    <v-text-field
      v-if="showSearch"
      v-model="searchQuery"
      variant="solo"
      density="comfortable"
      rounded="lg"
      prepend-inner-icon="mdi-magnify"
      placeholder="Search jobs, mentors..."
      hide-details="auto"
      class="search-field"
      @keyup.enter="performSearch"
      aria-label="Search"
    />

    <v-spacer />

    <!-- Actions -->
    <div class="action-buttons">
      <v-btn icon class="d-md-none" @click="toggleSearch" aria-label="Toggle search">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>

      <!-- Notifications -->
      <v-menu v-if="isAuthenticated" location="bottom end" :offset="8" transition="scale-transition">
        <template #activator="{ props }">
          <v-btn icon v-bind="props" class="notification-btn" aria-label="Open notifications">
            <v-badge :content="notifications.length" :model-value="notifications.length>0" color="error">
              <v-icon>mdi-bell</v-icon>
            </v-badge>
          </v-btn>
        </template>
        <v-card width="320">
          <v-toolbar color="primary" density="compact" dark>
            <v-toolbar-title>Notifications</v-toolbar-title>
            <v-spacer />
            <v-btn icon size="small" @click="notifications = []" aria-label="Mark all as read">
              <v-icon size="18">mdi-check-all</v-icon>
            </v-btn>
          </v-toolbar>
          <v-list class="notification-list" lines="two">
            <template v-if="notifications.length">
              <v-list-item v-for="(n,i) in notifications" :key="i">
                <template #prepend><v-icon :color="n.color">{{ n.icon }}</v-icon></template>
                <v-list-item-title>{{ n.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ n.time }}</v-list-item-subtitle>
              </v-list-item>
            </template>
            <v-list-item v-else>
              <v-list-item-title>No new notifications</v-list-item-title>
            </v-list-item>
          </v-list>
          <v-divider />
          <v-card-actions><v-btn variant="text" color="primary" to="/notifications">View All</v-btn></v-card-actions>
        </v-card>
      </v-menu>

      <!-- User Menu / Auth -->
      <template v-if="isAuthenticated">
        <v-menu location="bottom end" :offset="8" transition="scale-transition">
          <template #activator="{ props }">
            <v-btn icon v-bind="props" class="user-btn" aria-label="Open user menu">
              <v-avatar size="36">
                <v-img :src="avatarUrl" alt="User avatar" />
              </v-avatar>
            </v-btn>
          </template>
          <v-card width="260">
            <v-list>
              <v-list-item>
                <v-list-item-avatar><v-img :src="avatarUrl" /></v-list-item-avatar>
                <v-list-item-title class="font-weight-bold">{{ user?.name || 'User' }}</v-list-item-title>
                <v-list-item-subtitle>{{ user?.email }}</v-list-item-subtitle>
              </v-list-item>
            </v-list>
            <v-divider />
            <v-list nav>
              <v-list-item to="/dashboard" prepend-icon="mdi-view-dashboard" title="Dashboard" />
              <v-list-item to="/profile" prepend-icon="mdi-account" title="Profile" />
              <v-list-item to="/saved-jobs" prepend-icon="mdi-bookmark" title="Saved Jobs" />
              <v-list-item to="/settings" prepend-icon="mdi-cog" title="Settings" />
              <v-list-item v-if="isAdmin" to="/admin" prepend-icon="mdi-shield-account" title="Admin Panel" />
            </v-list>
            <v-divider />
            <v-card-actions>
              <v-btn variant="text" color="error" @click="handleLogout" block>
                <v-icon start>mdi-logout</v-icon>Logout
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-menu>
      </template>
      <template v-else>
        <v-btn to="/login" variant="text" class="auth-btn login-btn">Login</v-btn>
        <v-btn to="/signup" color="secondary" class="auth-btn signup-btn ml-2">Sign Up</v-btn>
      </template>
    </div>

    <!-- Mobile Drawer Toggle -->
    <v-app-bar-nav-icon class="d-flex d-md-none ml-2" @click="$emit('toggle-drawer')" aria-label="Open menu" />
  </v-app-bar>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

defineProps({ elevation: { type: Number, default: 4 } })
defineEmits(['toggle-drawer', 'user-logged-out'])

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const searchQuery = ref('')
const showSearch = ref(false)

const navItems = [
  { title: 'Home', to: '/home', icon: 'mdi-home' },
  { title: 'Jobs', to: '/jobs', icon: 'mdi-briefcase' },
  { title: 'Mentorship', to: '/mentorship', icon: 'mdi-account-group' },
  { title: 'Events', to: '/events', icon: 'mdi-calendar' },
  { title: 'Success Stories', to: '/success-stories', icon: 'mdi-trophy' }
]
const toolsItems = [
  { title: 'Career Tools', to: '/career-tools', icon: 'mdi-toolbox' },
  { title: 'CV Builder', to: '/cv-builder', icon: 'mdi-file-document' },
  { title: 'AI Job Match', to: '/ai-job-match', icon: 'mdi-robot' },
  { title: 'Skill Builder', to: '/skill-builder', icon: 'mdi-school' },
  { title: 'Quiz', to: '/quiz', icon: 'mdi-help-circle' }
]

// ---- Auth-derived state ----
const isAuthenticated = computed(() => auth.isAuthenticated)
const user = computed(() => auth.user)
const isAdmin = computed(() => String(auth.roleName || '').toLowerCase() === 'admin')
const avatarUrl = computed(() =>
  user.value?.avatar ||
  'https://avatars.githubusercontent.com/u/9919?s=200&v=4' // simple fallback
)

// Notifications (placeholder/demo)
const notifications = ref([
  { title: 'New job matches available', time: '10m ago', icon: 'mdi-briefcase', color: 'primary' },
  { title: 'Profile is 80% complete', time: '2h ago', icon: 'mdi-account', color: 'info' }
])

// ---- UI helpers ----
const navColor = computed(() => (route.meta?.hideNav ? 'transparent' : 'primary'))
const navHeight = computed(() => (showSearch.value ? 80 : 64))
const logoSize = computed(() => (showSearch.value ? 28 : 32))

const isActive = (to) => route.path.startsWith(to)
const toggleSearch = () => { showSearch.value = !showSearch.value; if (!showSearch.value) searchQuery.value = '' }
const performSearch = () => {
  const q = searchQuery.value.trim()
  if (q) {
    router.push({ path: '/jobs', query: { search: q } })
    showSearch.value = false
    searchQuery.value = ''
  }
}

async function handleLogout() {
  await auth.logout()
  // optional event for parent
  // emit('user-logged-out')
  router.push('/login')
}

watch(() => route.fullPath, () => { showSearch.value = false })
</script>

<style scoped>
.navbar { transition: all .3s ease; box-shadow: 0 2px 20px rgba(0,0,0,.1); backdrop-filter: saturate(1.2) blur(6px); }
.brand-link { text-decoration: none; display: flex; align-items: center; }
.brand-container { display: flex; align-items: center; padding: 8px 0; }
.brand-icon { transition: all .3s ease; margin-right: 8px; }
.brand-text { color: white; font-weight: 700; font-size: 1.4rem; letter-spacing: .5px; }
.nav-links { margin: 0 16px; }
.nav-btn { margin: 0 4px; font-weight: 500; letter-spacing: .3px; border-radius: 8px; }
.nav-btn:hover { transform: translateY(-2px); background-color: rgba(255,255,255,.1); }
.active-nav-btn { background-color: rgba(255,255,255,.2) !important; font-weight: 600; }
.tools-dropdown { border-radius: 8px; }
.search-field { max-width: 300px; transition: all .3s ease; }
.action-buttons { display: flex; align-items: center; gap: 8px; }
.notification-btn, .user-btn { transition: all .2s ease; }
.notification-btn:hover, .user-btn:hover { transform: scale(1.05); }
.auth-btn { font-weight: 500; border-radius: 8px; }
.login-btn { color: white !important; }
.signup-btn { box-shadow: 0 4px 8px rgba(0,0,0,.15); }
.notification-list { max-height: 300px; overflow-y: auto; }
@media (max-width: 960px) { .brand-text { font-size: 1.2rem; } .search-field { max-width: 200px; } }
@media (max-width: 600px) { .brand-text { font-size: 1.1rem; } .auth-btn { font-size: .8rem; padding: 0 12px; } }
</style>
