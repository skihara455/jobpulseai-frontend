// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

// Public pages
import WelcomePage from '../components/public/WelcomePage.vue'
import HomePage from '../components/public/HomePage.vue'
import AboutUs from '../components/public/AboutUs.vue'
import ContactUs from '../components/public/ContactUs.vue'
import Events from '../components/public/Events.vue'
import FAQ from '../components/public/FAQ.vue'
import SuccessStories from '../components/public/SuccessStories.vue'
import Mentorship from '../components/public/Mentorship.vue'
import MentorProfile from '../components/public/MentorProfile.vue'

// Auth pages
import Login from '../components/auth/Login.vue'
import SignUp from '../components/auth/SignUp.vue'

// Job pages
import JobListingPage from '../components/jobs/JobListingPage.vue'
import JobDetailsPage from '../components/jobs/JobDetailsPage.vue'
import PostJobPage from '../components/jobs/PostJobPage.vue'
import ApplyJob from '../components/jobs/ApplyJob.vue'   // ✅ NEW

// User pages
import Dashboard from '../components/user/Dashboard.vue'
import ProfilePage from '../components/user/ProfilePage.vue'
import SavedJobs from '../components/user/SavedJobs.vue'
import Settings from '../components/user/Settings.vue'
import Notifications from '../components/user/Notifications.vue'

// Tools pages
import CareerTools from '../components/tools/CareerTools.vue'
import CVBuilder from '../components/tools/CVBuilder.vue'
import AIJobMatch from '../components/tools/AIJobMatch.vue'
import SkillBuilder from '../components/tools/SkillBuilder.vue'
import Quiz from '../components/tools/Quiz.vue'

const routes = [
  { 
    path: '/', 
    name: 'Welcome',
    component: WelcomePage,
    meta: { hideNav: true, title: 'Welcome - JobPulseAI', transition: 'fade' }
  },
  { path: '/home', name: 'Home', component: HomePage, meta: { title: 'Home - JobPulseAI', transition: 'slide' } },
  { path: '/about', name: 'About', component: AboutUs, meta: { title: 'About Us - JobPulseAI' } },
  { path: '/contact', name: 'Contact', component: ContactUs, meta: { title: 'Contact Us - JobPulseAI' } },
  { path: '/events', name: 'Events', component: Events, meta: { title: 'Events - JobPulseAI' } },
  { path: '/faq', name: 'FAQ', component: FAQ, meta: { title: 'FAQ - JobPulseAI' } },
  { path: '/success-stories', name: 'SuccessStories', component: SuccessStories, meta: { title: 'Success Stories - JobPulseAI' } },
  { path: '/mentorship', name: 'Mentorship', component: Mentorship, meta: { title: 'Mentorship - JobPulseAI' } },
  { path: '/mentor/:id', name: 'MentorProfile', component: MentorProfile, meta: { title: 'Mentor Profile - JobPulseAI' }, props: true },

  // Auth
  { path: '/login', name: 'Login', component: Login, meta: { hideNav: true, title: 'Login - JobPulseAI', preventIfAuthenticated: true } },
  { path: '/signup', name: 'SignUp', component: SignUp, meta: { hideNav: true, title: 'Sign Up - JobPulseAI', preventIfAuthenticated: true } },

  // Jobs
  { path: '/jobs', name: 'JobListing', component: JobListingPage, meta: { title: 'Job Listings - JobPulseAI' } },
  { path: '/job/:id', name: 'JobDetails', component: JobDetailsPage, meta: { title: 'Job Details - JobPulseAI' }, props: true },
  { path: '/post-job', name: 'PostJob', component: PostJobPage, meta: { requiresAuth: true, title: 'Post a Job - JobPulseAI' } },
  { path: '/apply/:id', name: 'ApplyJob', component: ApplyJob, meta: { title: 'Apply for Job - JobPulseAI' }, props: true }, // ✅ NEW ROUTE

  // User
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true, title: 'Dashboard - JobPulseAI' } },
  { path: '/profile', name: 'Profile', component: ProfilePage, meta: { requiresAuth: true, title: 'Profile - JobPulseAI' } },
  { path: '/saved-jobs', name: 'SavedJobs', component: SavedJobs, meta: { requiresAuth: true, title: 'Saved Jobs - JobPulseAI' } },
  { path: '/settings', name: 'Settings', component: Settings, meta: { requiresAuth: true, title: 'Settings - JobPulseAI' } },
  { path: '/notifications', name: 'Notifications', component: Notifications, meta: { requiresAuth: true, title: 'Notifications - JobPulseAI' } },

  // Admin (folder removed) -> redirect to dashboard to avoid 404s
  { path: '/admin', name: 'AdminPanelRedirect', redirect: '/dashboard', meta: { title: 'Admin - Redirect' } },

  // Tools
  { path: '/career-tools', name: 'CareerTools', component: CareerTools, meta: { title: 'Career Tools - JobPulseAI' } },
  { path: '/cv-builder', name: 'CVBuilder', component: CVBuilder, meta: { title: 'CV Builder - JobPulseAI' } },
  { path: '/ai-job-match', name: 'AIJobMatch', component: AIJobMatch, meta: { title: 'AI Job Match - JobPulseAI' } },
  { path: '/skill-builder', name: 'SkillBuilder', component: SkillBuilder, meta: { title: 'Skill Builder - JobPulseAI' } },
  { path: '/quiz', name: 'Quiz', component: Quiz, meta: { title: 'Career Quiz - JobPulseAI' } },

  // Catch-all 404
  { path: '/:pathMatch(.*)*', name: 'NotFound', redirect: '/home' }
]

const router = createRouter({
  history: createWebHistory(), // or createWebHistory(import.meta.env.BASE_URL)
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  }
})

// ---- Guards (Pinia store–based) ----
router.beforeEach(async (to, from, next) => {
  // Title
  document.title = to.meta.title || 'JobPulseAI'

  const auth = useAuthStore()
  const hasToken = auth.isAuthenticated
  const hasUser = !!auth.user

  // If we have a token but no user yet (e.g., hard refresh), hydrate once
  if (hasToken && !hasUser) {
    try { await auth.fetchMe() } catch { /* handled in store */ }
  }

  // prevent visiting login/signup when already logged in
  if (to.meta?.preventIfAuthenticated && auth.isAuthenticated) {
    return next({ path: '/dashboard' })
  }

  // protect private routes
  if (to.meta?.requiresAuth && !auth.isAuthenticated) {
    return next({ path: '/login', query: { redirect: to.fullPath } })
  }

  // optional: admin-only routes (use `meta.requiresAdmin: true` on such routes)
  if (to.meta?.requiresAdmin) {
    const role = (auth.roleName || '').toLowerCase()
    if (role !== 'admin') return next({ path: '/home' })
  }

  return next()
})

router.afterEach((to) => {
  // Simple navigation log (helpful while wiring things)
  // eslint-disable-next-line no-console
  console.log(`Navigated to: ${to.name}`)
})

export default router


