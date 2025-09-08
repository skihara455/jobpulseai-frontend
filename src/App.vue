<template>
  <v-app>
    <!-- Top Nav -->
    <NavBar
      v-if="!hideNav"
      @toggle-drawer="drawer = !drawer"
      @user-logged-out="handleLogout"
    />

    <!-- Drawer (temporary on mobile only) -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      :scrim="true"
      :touchless="false"
      class="elevation-2"
    >
      <v-list density="compact" nav>

        <v-list-item class="px-2">
          <template #prepend>
            <v-avatar size="36">
              <v-icon size="28" color="primary">mdi-rocket</v-icon>
            </v-avatar>
          </template>
          <v-list-item-title class="text-h6">JobPulseAI</v-list-item-title>
        </v-list-item>

        <v-divider class="my-2" />

        <v-list-item :to="{ name: 'Home' }" prepend-icon="mdi-home" title="Home" />
        <v-list-item :to="{ name: 'JobListing' }" prepend-icon="mdi-briefcase" title="Jobs" />
        <v-list-item :to="{ name: 'Mentorship' }" prepend-icon="mdi-account-group" title="Mentorship" />

        <v-list-group prepend-icon="mdi-tools" value="true">
          <template #activator="{ props }">
            <v-list-item v-bind="props" title="Career Tools" />
          </template>

          <v-list-item :to="{ name: 'CareerTools' }" prepend-icon="mdi-toolbox" title="All Tools" />
          <v-list-item :to="{ name: 'CVBuilder' }" prepend-icon="mdi-file-document" title="CV Builder" />
          <v-list-item :to="{ name: 'AIJobMatch' }" prepend-icon="mdi-robot" title="AI Job Match" />
          <v-list-item :to="{ name: 'SkillBuilder' }" prepend-icon="mdi-school" title="Skill Builder" />
          <v-list-item :to="{ name: 'Quiz' }" prepend-icon="mdi-help-circle" title="Quiz" />
        </v-list-group>

        <v-list-item :to="{ name: 'Events' }" prepend-icon="mdi-calendar" title="Events" />
        <v-list-item :to="{ name: 'SuccessStories' }" prepend-icon="mdi-trophy" title="Success Stories" />
        <v-list-item :to="{ name: 'About' }" prepend-icon="mdi-information" title="About Us" />
        <v-list-item :to="{ name: 'Contact' }" prepend-icon="mdi-email" title="Contact Us" />
        <v-list-item :to="{ name: 'FAQ' }" prepend-icon="mdi-help-box" title="FAQ" />
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content w/ per-route transitions -->
    <v-main>
      <div class="page-shell">
        <router-view v-slot="{ Component, route }">
          <transition :name="route.meta?.transition ?? 'fade'">
            <component :is="Component" :key="route.fullPath" />
          </transition>
        </router-view>
      </div>
    </v-main>

    <!-- Footer -->
    <Footer v-if="!hideNav" />

    <!-- Global Loading Overlay (Vuetify 3 uses :model-value) -->
    <v-overlay :model-value="loading" persistent class="align-center justify-center">
      <div class="d-flex flex-column align-center">
        <v-progress-circular indeterminate size="64" color="primary" />
        <p class="mt-4 text-medium-emphasis">Loading...</p>
      </div>
    </v-overlay>
  </v-app>
</template>

<script>
import NavBar from '@/components/layout/NavBar.vue'
import Footer from '@/components/layout/Footer.vue'

export default {
  name: 'App',
  components: { NavBar, Footer },
  data() {
    return {
      drawer: false,
      loading: false
    }
  },
  computed: {
    hideNav() {
      return this.$route.meta?.hideNav || false
    }
  },
  watch: {
    // Close drawer whenever we navigate (nice on mobile)
    $route() {
      this.drawer = false
    }
  },
  methods: {
    handleLogout() {
      this.loading = true
      setTimeout(() => {
        this.loading = false
        this.$router.push({ name: 'Home' })
        // relies on a toast plugin already registered
        this.$toast?.success?.('You have been logged out successfully')
      }, 1000)
    }
  },
  mounted() {
    this.loading = true
    setTimeout(() => (this.loading = false), 1200)
  }
}
</script>

<style scoped>
/* Soft app background */
.v-main {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: calc(100vh - 64px);
}

/* Content shell padding to breathe */
.page-shell {
  padding: clamp(8px, 2.5vw, 24px);
}

/* Smooth list interactions */
:deep(.v-list-item) {
  transition: background-color .2s ease, transform .2s ease;
  border-radius: 10px;
}
:deep(.v-list-item:hover) {
  background-color: rgba(0, 0, 0, 0.04);
  transform: translateX(2px);
}

/* Route transitions */
.fade-enter-active, .fade-leave-active { transition: opacity .25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-enter-active, .slide-leave-active { transition: transform .28s ease, opacity .28s ease; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(8px); }
</style>

            
