import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'

// Global CSS
import './assets/global.css'

// Plugins
import ToastPlugin from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-bootstrap.css'
// If you want to keep vue-loading-overlay globally, prefer registering the component:
// import Loading from 'vue-loading-overlay'
// import 'vue-loading-overlay/dist/css/vue-loading.css'

const app = createApp(App)
const pinia = createPinia()

// Vuetify instance
const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi }
  },
  theme: {
    defaultTheme: 'jobpulseLight',
    themes: {
      jobpulseLight: {
        dark: false,
        colors: {
          primary: '#1976D2',
          secondary: '#424242',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          background: '#f5f5f5',
        },
      },
      jobpulseDark: {
        dark: true,
        colors: {
          primary: '#2196F3',
          secondary: '#424242',
          accent: '#FF4081',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          background: '#121212',
        },
      },
    },
  },
})

// Use plugins
app.use(router)
app.use(pinia)
app.use(vuetify)
app.use(ToastPlugin, { position: 'top-right', duration: 3500 })
// If using vue-loading-overlay globally, register the component instead of the plugin:
// app.component('VueLoading', Loading)

// Global helpers
app.config.globalProperties.$filters = {
  formatDate(value) {
    if (!value) return ''
    try {
      return new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    } catch {
      return ''
    }
  },
  truncateText(text = '', length = 50) {
    if (typeof text !== 'string') return ''
    return text.length <= length ? text : `${text.slice(0, length)}…`
  },
}

app.config.errorHandler = (err, instance, info) => {
  // eslint-disable-next-line no-console
  console.error('[Global error]', err, info)
  // TODO: send to your error tracker (Sentry, LogRocket, etc.)
}

// Brand name (keep this consistent across the app)
app.config.globalProperties.$appName = 'JobPulseAI'

// Mount AFTER router is ready to avoid flicker and wrong initial route state
router.isReady().then(() => {
  app.mount('#app')

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.log(`
  JobPulseAI initialized 🚀
  ------------------------
  Version: 1.0.0
  Env: ${import.meta.env.MODE}
  Ready to connect talent with opportunity!
`)
  }
})

