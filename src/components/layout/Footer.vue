<template>
  <v-footer v-if="!$route.meta.hideNav" color="primary" dark class="py-6">
    <v-container>
      <v-row class="g-6">
        <!-- Brand -->
        <v-col cols="12" md="4" class="d-flex flex-column">
          <div class="d-flex align-center mb-3">
            <v-icon size="28" class="mr-2">mdi-rocket</v-icon>
            <span class="text-subtitle-1 font-weight-bold">JobPulseAI</span>
          </div>
          <p class="text-body-2 mb-3 footer-copy">
            Connecting talent with opportunity through AI-powered career development.
          </p>
          <div class="d-flex">
            <v-btn
              v-for="s in socials"
              :key="s.icon"
              :href="s.href"
              target="_blank"
              variant="text"
              density="comfortable"
              icon
              class="mr-1"
            >
              <v-icon>{{ s.icon }}</v-icon>
            </v-btn>
          </div>
        </v-col>

        <!-- Link groups -->
        <v-col
          v-for="g in groups"
          :key="g.title"
          cols="6"
          md="2"
          class="footer-group"
        >
          <div class="text-body-2 font-weight-bold mb-3 group-title">{{ g.title }}</div>
          <div class="d-flex flex-column">
            <RouterLink
              v-for="l in visibleLinks(g.links)"
              :key="l.text"
              :to="l.to"
              class="footer-link text-body-2"
            >
              {{ l.text }}
            </RouterLink>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-5" />

      <!-- Bottom bar -->
      <div class="d-flex flex-wrap align-center justify-center text-body-2 opacity-80">
        <span>&copy; {{ year }} JobPulseAI</span>
        <span class="mx-3">•</span>
        <RouterLink to="/privacy" class="footer-link">Privacy</RouterLink>
        <span class="mx-3">•</span>
        <RouterLink to="/terms" class="footer-link">Terms</RouterLink>
      </div>
    </v-container>
  </v-footer>
</template>

<script setup>
const year = new Date().getFullYear()

// Auth flags
const isAuthenticated = !!localStorage.getItem('authToken')
const isAdmin = localStorage.getItem('userRole') === 'admin'

// Socials
const socials = [
  { icon: 'mdi-facebook', href: '#' },
  { icon: 'mdi-twitter', href: '#' },
  { icon: 'mdi-linkedin', href: '#' },
  { icon: 'mdi-instagram', href: '#' }
]

// Link groups
const groups = [
  {
    title: 'For Job Seekers',
    links: [
      { text: 'Browse Jobs', to: '/jobs' },
      { text: 'Find Mentors', to: '/mentorship' },
      { text: 'Career Tools', to: '/career-tools' },
      { text: 'Career Events', to: '/events' }
    ]
  },
  {
    title: 'For Employers',
    links: [
      { text: 'Post a Job', to: '/post-job' },
      { text: 'Success Stories', to: '/success-stories' }
    ]
  },
  {
    title: 'Company',
    links: [
      { text: 'About Us', to: '/about' },
      { text: 'Contact Us', to: '/contact' },
      { text: 'FAQ', to: '/faq' }
    ]
  },
  {
    title: 'Quick Links',
    links: [
      { text: 'Dashboard', to: '/dashboard', when: () => isAuthenticated },
      { text: 'Profile', to: '/profile', when: () => isAuthenticated },
      { text: 'Saved Jobs', to: '/saved-jobs', when: () => isAuthenticated },
      { text: 'Admin Panel', to: '/admin', when: () => isAdmin },
      { text: 'Quiz', to: '/quiz' } // ✅ Added Quiz link here
    ]
  }
]

// Only show links that pass their "when" condition (if any)
const visibleLinks = (links) =>
  links.filter(l => (typeof l.when === 'function' ? l.when() : true))
</script>

<style scoped>
.v-footer { border-top: 1px solid rgba(255,255,255,.12); }
.footer-copy { max-width: 36ch; opacity: .85; }
.footer-group { min-width: 160px; }
.group-title { letter-spacing: .2px; opacity: .95; }

.footer-link {
  color: rgba(255,255,255,.85);
  text-decoration: none;
  padding: 6px 0;
  transition: opacity .2s ease;
}
.footer-link:hover { opacity: 1; }

.opacity-80 { opacity: .8; }

@media (max-width: 960px) {
  .footer-copy { margin: 0 auto 12px; text-align: center; }
  .footer-group { text-align: center; }
}
</style>
