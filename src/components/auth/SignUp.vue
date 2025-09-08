<template>
  <v-container fluid class="signup-bg">
    <v-row align="center" justify="center" class="min-h">
      <v-col cols="12" sm="10" md="8" lg="6">
        <v-card class="signup-card" elevation="12">
          <!-- Header -->
          <div class="signup-header">
            <v-icon size="44" color="primary" class="logo">mdi-rocket</v-icon>
            <h1 class="text-h4 font-weight-bold text-primary">Join JobPulseAI</h1>
            <p class="mt-2 text-body-1">Create your account and boost your career</p>
          </div>

          <v-card-text class="pt-6">
            <!-- Steps -->
            <div class="steps mb-6">
              <div v-for="(s,i) in steps" :key="s" :class="['step',{active:currentStep===i+1,done:currentStep>i+1}]">
                <span class="dot">{{ i+1 }}</span><span class="lbl">{{ s }}</span>
              </div>
            </div>

            <v-form ref="form" v-model="valid" @submit.prevent="signup">
              <!-- STEP 1 -->
              <div v-if="currentStep===1" class="fade">
                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field v-model="firstName" :rules="nameRules" label="First Name"
                      prepend-inner-icon="mdi-account" variant="outlined" color="primary" />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field v-model="lastName" :rules="nameRules" label="Last Name"
                      variant="outlined" color="primary" />
                  </v-col>
                </v-row>

                <v-text-field v-model="email" :rules="emailRules" label="Email Address" type="email"
                  prepend-inner-icon="mdi-email" variant="outlined" color="primary" class="mb-4" />

                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field v-model="password" :rules="passwordRules" label="Password"
                      :type="showPw ? 'text':'password'" prepend-inner-icon="mdi-lock"
                      :append-inner-icon="showPw ? 'mdi-eye-off':'mdi-eye'"
                      @click:append-inner="showPw=!showPw" variant="outlined" color="primary" />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field v-model="confirmPassword" :rules="confirmPasswordRules" label="Confirm Password"
                      :type="showCPw ? 'text':'password'" prepend-inner-icon="mdi-lock-check"
                      :append-inner-icon="showCPw ? 'mdi-eye-off':'mdi-eye'"
                      @click:append-inner="showCPw=!showCPw" variant="outlined" color="primary" />
                  </v-col>
                </v-row>

                <div v-if="password" class="pw-meter mb-2">
                  <div class="meter"><div class="fill" :style="{width: strength.score+'%'}"></div></div>
                  <small class="text-medium-emphasis">{{ strength.label }}</small>
                </div>

                <v-checkbox v-model="terms" :rules="[v=>!!v || 'You must agree to continue']" color="primary">
                  <template #label>
                    <span class="text-caption">
                      I agree to the <a href="#" class="text-primary text-decoration-none">Terms</a> and
                      <a href="#" class="text-primary text-decoration-none">Privacy</a>
                    </span>
                  </template>
                </v-checkbox>
              </div>

              <!-- STEP 2 -->
              <div v-else-if="currentStep===2" class="fade">
                <v-select v-model="userType" :items="userTypes" label="I am a..." prepend-inner-icon="mdi-account-circle"
                  variant="outlined" color="primary" />
                <v-text-field v-model="jobTitle" label="Job Title (Optional)" prepend-inner-icon="mdi-briefcase"
                  variant="outlined" color="primary" />
                <v-select v-model="industry" :items="industries" label="Industry" prepend-inner-icon="mdi-domain"
                  variant="outlined" color="primary" />
                <v-text-field v-model="location" label="Location" prepend-inner-icon="mdi-map-marker"
                  variant="outlined" color="primary" />
                <v-textarea v-model="bio" label="Short Bio (Optional)" prepend-inner-icon="mdi-text"
                  variant="outlined" color="primary" rows="3" counter="200" />
              </div>

              <!-- STEP 3 -->
              <div v-else class="fade">
                <h3 class="text-h6 mb-2">Career Interests</h3>
                <v-chip-group v-model="interests" multiple column class="mb-4">
                  <v-chip v-for="c in careerInterests" :key="c" filter color="primary" variant="outlined">{{ c }}</v-chip>
                </v-chip-group>

                <h3 class="text-h6 mb-2">Notifications</h3>
                <v-checkbox v-model="emailNotifications" label="Email notifications" color="primary" />
                <v-checkbox v-model="jobAlerts" label="Job alert notifications" color="primary" />
                <v-checkbox v-model="newsletter" label="Career tips newsletter" color="primary" class="mb-2" />
                <v-alert type="info" variant="outlined">
                  <v-icon start>mdi-information</v-icon> You can change these anytime in Settings.
                </v-alert>
              </div>

              <!-- Nav -->
              <div class="d-flex justify-space-between mt-6">
                <v-btn v-if="currentStep>1" variant="text" @click="currentStep--" prepend-icon="mdi-arrow-left">Back</v-btn>
                <div v-else></div>
                <v-btn v-if="currentStep<3" color="primary" @click="nextStep" append-icon="mdi-arrow-right">Continue</v-btn>
                <v-btn v-else :disabled="!valid" :loading="loading" color="primary" type="submit"
                      class="signup-btn" prepend-icon="mdi-account-plus">Create Account</v-btn>
              </div>
            </v-form>
          </v-card-text>
        </v-card>

        <v-card flat class="mt-6 glass">
          <v-card-text class="text-center">
            <span class="text-caption mr-1">Already have an account?</span>
            <router-link to="/login" class="text-caption font-weight-bold text-primary text-decoration-none">
              Log in here
            </router-link>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Snackbars -->
    <v-snackbar v-model="signupSuccess" color="success" timeout="3500" location="top">
      <v-icon start>mdi-check-circle</v-icon> Account created successfully! Welcome to JobPulseAI.
    </v-snackbar>
    <v-snackbar v-model="signupError" color="error" timeout="3500" location="top">
      <v-icon start>mdi-alert-circle</v-icon> {{ errorMessage }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = ref(null)
const valid = ref(true)
const loading = ref(false)
const signupSuccess = ref(false)
const signupError = ref(false)
const errorMessage = ref('')
const currentStep = ref(1)
const steps = ['Account','Profile','Preferences']

// Fields
const firstName = ref(''); const lastName = ref(''); const email = ref('')
const password = ref(''); const confirmPassword = ref(''); const terms = ref(false)
const userType = ref(''); const jobTitle = ref(''); const industry = ref('')
const location = ref(''); const bio = ref('')
const interests = ref([]); const emailNotifications = ref(true); const jobAlerts = ref(true); const newsletter = ref(true)
const showPw = ref(false); const showCPw = ref(false)

// Options
const userTypes = ['Job Seeker','Employer','Mentor','Career Coach','Student']
const industries = ['Technology','Healthcare','Finance','Education','Marketing','Design','Engineering','Sales','Operations','Other']
const careerInterests = ['Web Development','Data Science','UX Design','Project Management','Digital Marketing','Cloud Computing','AI/ML','Cybersecurity','Product Management','DevOps','Mobile Development','QA Testing']

// Rules
const nameRules = [v=>!!v || 'Name is required', v=>(v?.length>=2) || 'Min 2 characters']
const emailRules = [v=>!!v || 'Email is required', v=>/.+@.+\..+/.test(v) || 'Email must be valid']
const passwordRules = [
  v=>!!v || 'Password is required',
  v=>(v?.length>=8) || 'Min 8 characters',
  v=>/[A-Z]/.test(v) || 'Include an uppercase letter',
  v=>/[a-z]/.test(v) || 'Include a lowercase letter',
  v=>/[0-9]/.test(v) || 'Include a number'
]
const confirmPasswordRules = computed(()=>[
  v=>!!v || 'Please confirm your password',
  v=>v===password.value || 'Passwords do not match'
])

// Strength meter
const strength = computed(() => {
  let s = 0
  if (password.value.length >= 8) s += 25
  if (/[A-Z]/.test(password.value)) s += 25
  if (/[0-9]/.test(password.value)) s += 25
  if (/[^A-Za-z0-9]/.test(password.value)) s += 25
  const label = s>=90?'Strong':s>=65?'Good':s>=40?'Fair':'Weak'
  return { score: s, label }
})

// Flow
const validateStep = step => {
  if (step===1) return firstName.value && lastName.value && email.value && password.value && confirmPassword.value && terms.value
  if (step===2) return !!userType.value
  return true
}
const nextStep = async () => {
  const res = await form.value?.validate()
  if (res?.valid && validateStep(currentStep.value)) currentStep.value++
}
const signup = async () => {
  const res = await form.value?.validate()
  if (!res?.valid || !validateStep(3)) return
  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 1200))
    localStorage.setItem('authToken','signup-token-123')
    localStorage.setItem('userData', JSON.stringify({
      firstName:firstName.value, lastName:lastName.value, email:email.value,
      userType:userType.value, industry:industry.value,
      preferences:{ emailNotifications:emailNotifications.value, jobAlerts:jobAlerts.value, newsletter:newsletter.value }
    }))
    signupSuccess.value = true
    setTimeout(()=>router.push('/dashboard'), 1000)
  } catch (e) {
    errorMessage.value = e?.message || 'Signup failed. Please try again.'
    signupError.value = true
  } finally { loading.value = false }
}
</script>

<style scoped>
.signup-bg{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%)}
.min-h{min-height:100vh}
.signup-card{border-radius:20px;overflow:hidden;transition:.25s}
.signup-card:hover{transform:translateY(-4px);box-shadow:0 24px 48px rgba(0,0,0,.22)!important}
.signup-header{background:linear-gradient(135deg,#f5f7fa,#c3cfe2);padding:2rem;text-align:center;border-bottom:1px solid #e6e6e6}
.logo{filter:drop-shadow(0 4px 8px rgba(0,0,0,.1));margin-bottom:.5rem}
.fade{animation:fade .35s ease}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

/* Steps */
.steps{display:flex;gap:.75rem;flex-wrap:wrap}
.step{display:flex;align-items:center;gap:.5rem;background:#eef2f7;border-radius:999px;padding:.35rem .7rem;color:#657079}
.step .dot{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#dbe4ee;font-weight:700}
.step.active{background:#e6f7fb;color:#0ea5b7}
.step.active .dot{background:#7de3ee;color:#04363c}
.step.done{background:#e9fbe9;color:#2f7d32}
.step.done .dot{background:#c8f7c8}

/* Password meter */
.pw-meter .meter{height:8px;border-radius:6px;background:#ececec;overflow:hidden}
.pw-meter .fill{height:100%;background:linear-gradient(90deg,#ff8a65,#ffd54f,#81c784);transition:width .3s}

/* Glass card */
.glass{background:rgba(255,255,255,.1)!important;backdrop-filter:blur(8px);border-radius:12px}

/* Inputs */
.v-input:focus-within{transform:translateY(-2px);transition:.2s}

/* Buttons */
.signup-btn{text-transform:none;font-weight:700;border-radius:10px;letter-spacing:.2px}

/* Responsive */
@media (max-width:600px){.signup-header{padding:1.5rem}}
</style>
