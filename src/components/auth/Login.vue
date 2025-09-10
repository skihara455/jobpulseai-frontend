<template>
  <v-container fluid class="login-bg">
    <v-row align="center" justify="center" class="min-h">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="login-card" elevation="12" :loading="loading">
          <div class="login-header">
            <v-icon size="44" color="primary" class="logo">mdi-rocket</v-icon>
            <h1 class="text-h4 font-weight-bold text-primary">CareerConnect</h1>
            <p class="mt-2 text-body-1">Sign in to your account</p>
          </div>

          <v-card-text class="pt-6">
            <v-form ref="form" v-model="valid" @submit.prevent="onLogin">
              <v-text-field
                v-model="email"
                :rules="emailRules"
                label="Email Address"
                type="email"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                color="primary"
                class="mb-4"
                autocomplete="email"
              />
              <v-text-field
                v-model="password"
                :rules="passwordRules"
                label="Password"
                :type="showPassword ? 'text' : 'password'"
                prepend-inner-icon="mdi-lock"
                :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                @click:append-inner="showPassword = !showPassword"
                variant="outlined"
                color="primary"
                class="mb-2"
                autocomplete="current-password"
              />
              <div class="d-flex justify-space-between align-center mb-6">
                <v-checkbox
                  v-model="rememberMe"
                  label="Remember me"
                  color="primary"
                  hide-details
                  class="mt-0"
                />
                <router-link to="/forgot-password" class="text-caption text-primary text-decoration-none">
                  Forgot password?
                </router-link>
              </div>
              <v-btn
                :disabled="!valid || loading"
                :loading="loading"
                color="primary"
                size="large"
                block
                type="submit"
                class="login-btn"
                prepend-icon="mdi-login"
              >
                Sign In
              </v-btn>
            </v-form>
          </v-card-text>

          <v-card-actions class="justify-center pb-6">
            <span class="text-caption mr-1">Don't have an account?</span>
            <router-link to="/signup" class="text-caption font-weight-bold text-primary text-decoration-none">
              Sign up now
            </router-link>
          </v-card-actions>
        </v-card>

        <v-card class="security mt-6" flat>
          <v-card-text class="text-center d-flex justify-center flex-wrap">
            <div v-for="t in security" :key="t" class="feature">
              <v-icon size="16" color="green" class="mr-1">mdi-shield-check</v-icon>
              <span class="text-caption">{{ t }}</span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-snackbar v-model="loginSuccess" color="success" timeout="2500" location="top">
      <v-icon start>mdi-check-circle</v-icon> Login successful! Redirecting…
    </v-snackbar>
    <v-snackbar v-model="loginError" color="error" timeout="3500" location="top">
      <v-icon start>mdi-alert-circle</v-icon> {{ errorMessage }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

const router = useRouter()
const auth = useAuthStore()

const form = ref(null)
const valid = ref(false)
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const loading = ref(false)
const loginSuccess = ref(false)
const loginError = ref(false)
const errorMessage = ref('')

const emailRules = [
  v => !!v || 'Email is required',
  v => /.+@.+\..+/.test(v) || 'Email must be valid'
]
const passwordRules = [
  v => !!v || 'Password is required',
  v => (v && v.length >= 6) || 'Min 6 characters'
]
const security = ['SSL Secured', 'Data Encrypted', 'Privacy Protected']

onMounted(() => {
  const saved = localStorage.getItem('userEmail')
  if (saved) { email.value = saved; rememberMe.value = true }
})

const onLogin = async () => {
  const res = await form.value?.validate()
  if (!res?.valid) return
  loading.value = true
  loginError.value = false
  errorMessage.value = ''
  try {
    await auth.login({ email: email.value, password: password.value })

    if (rememberMe.value) localStorage.setItem('userEmail', email.value)
    else localStorage.removeItem('userEmail')

    loginSuccess.value = true

    setTimeout(() => {
      // ✅ honor ?redirect=... if present, else go to /dashboard
      const target = router.currentRoute.value.query?.redirect || '/dashboard'
      router.replace(String(target))
    }, 900)
  } catch (e) {
    errorMessage.value =
      e?.response?.data?.error?.message ||
      e?.response?.data?.message ||
      e?.message ||
      'Login failed. Please try again.'
    loginError.value = true
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-bg{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%)}
.min-h{min-height:100vh}
.login-card{border-radius:16px;overflow:hidden;transition:.25s}
.login-card:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(0,0,0,.18)!important}
.login-header{background:linear-gradient(135deg,#f5f7fa,#c3cfe2);padding:1.75rem;text-align:center;border-bottom:1px solid #e6e6e6}
.logo{filter:drop-shadow(0 4px 8px rgba(0,0,0,.1));margin-bottom:.5rem}
.login-btn{text-transform:none;font-weight:700;border-radius:8px;letter-spacing:.2px}
.security{background:rgba(255,255,255,.1)!important;backdrop-filter:blur(8px);border-radius:12px}
.feature{display:flex;align-items:center;margin:4px 12px}
.v-input:focus-within{transform:translateY(-2px);transition:.2s}
@media (max-width:600px){.login-header{padding:1.25rem}.feature{margin:2px 8px}}
</style>
