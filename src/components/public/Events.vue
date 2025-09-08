<template>
  <div class="events-page">
    <!-- Hero -->
    <section class="hero">
      <v-parallax
        src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1769&q=80"
        height="420"
        class="hero-parallax"
      >
        <div class="hero-overlay d-flex align-center">
          <v-container>
            <v-row justify="center">
              <v-col cols="12" class="text-center">
                <h1 class="hero-title">Career Events & Workshops</h1>
                <p class="hero-subtitle">Grow your skills, expand your network, and advance your career</p>
                <v-btn color="primary" class="mt-4" @click="scrollToEvents">
                  <v-icon start>mdi-calendar</v-icon> View Events
                </v-btn>
              </v-col>
            </v-row>
          </v-container>
        </div>
      </v-parallax>
    </section>

    <!-- Filters -->
    <section class="py-8" ref="eventsSection">
      <v-container class="text-center">
        <h2 class="section-title mb-2">Upcoming Events</h2>
        <p class="section-subtitle">Join professional development events and connect with industry leaders</p>

        <v-chip-group v-model="selectedTypes" multiple class="mt-6 justify-center">
          <v-chip v-for="t in types" :key="t.value" filter :value="t.value" @click="toggleType(t.value)">
            <template v-if="t.value !== 'all'">
              <v-icon start size="16">{{ t.icon }}</v-icon>
            </template>
            {{ t.label }}
          </v-chip>
        </v-chip-group>
      </v-container>
    </section>

    <!-- Grid -->
    <section class="pb-12">
      <v-container>
        <v-row v-if="filteredEvents.length">
          <v-col v-for="e in filteredEvents" :key="e.id" cols="12" sm="6" md="4" class="d-flex">
            <v-card class="event-card" elevation="2" hover @click="open(e)">
              <div class="event-image-wrap">
                <v-img :src="e.image" height="200" cover class="event-image">
                  <template #placeholder>
                    <v-row class="fill-height ma-0" align="center" justify="center">
                      <v-progress-circular indeterminate color="primary" />
                    </v-row>
                  </template>
                </v-img>
                <div class="date-pill">
                  <div class="d1">{{ day(e.date) }}</div>
                  <div class="d2">{{ month(e.date) }}</div>
                </div>
                <v-chip size="small" class="type-chip" :color="typeColor(e.type)" variant="flat">
                  {{ e.type }}
                </v-chip>
              </div>

              <v-card-text>
                <h3 class="event-title">{{ e.title }}</h3>
                <p class="event-desc">{{ e.description }}</p>
                <div class="event-meta">
                  <div class="meta"><v-icon size="16" color="primary" class="mr-2">mdi-clock</v-icon>{{ e.time }}</div>
                  <div class="meta"><v-icon size="16" color="primary" class="mr-2">mdi-map-marker</v-icon>{{ e.location }}</div>
                  <div class="meta"><v-icon size="16" color="primary" class="mr-2">mdi-account-group</v-icon>{{ e.attendees }} attending</div>
                </div>
              </v-card-text>

              <v-card-actions class="px-4 pb-4">
                <v-btn variant="text" color="primary" @click.stop="register(e)">
                  <v-icon start size="16">mdi-calendar-plus</v-icon> Register
                </v-btn>
                <v-spacer />
                <v-btn icon @click.stop="toggleSave(e)">
                  <v-icon :color="isSaved(e.id) ? 'primary' : undefined">
                    {{ isSaved(e.id) ? 'mdi-bookmark' : 'mdi-bookmark-outline' }}
                  </v-icon>
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>

        <v-row v-else>
          <v-col cols="12" class="text-center">
            <v-card class="py-12">
              <v-icon size="64" color="grey-lighten-2" class="mb-4">mdi-calendar-remove</v-icon>
              <h3 class="text-h5 text-grey-darken-1 mb-2">No events found</h3>
              <p class="text-body-1 text-grey-darken-1">Try different filters or check back later.</p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Dialog -->
    <v-dialog v-model="dialog" max-width="800" persistent>
      <v-card v-if="active">
        <v-img :src="active.image" height="200" cover class="relative">
          <v-btn icon class="close-btn" @click="dialog=false"><v-icon>mdi-close</v-icon></v-btn>
        </v-img>

        <v-card-title class="px-6 pt-6">
          {{ active.title }}
          <v-chip size="small" class="ml-3" :color="typeColor(active.type)" variant="flat">{{ active.type }}</v-chip>
        </v-card-title>

        <v-card-text class="px-6 pb-6">
          <v-row>
            <v-col cols="12" md="8">
              <p class="mb-4 text-grey-darken-1">{{ active.description }}</p>

              <h4 class="subttl">What you'll learn</h4>
              <ul class="mb-6">
                <li v-for="(h, i) in active.highlights" :key="i">{{ h }}</li>
              </ul>

              <h4 class="subttl">Featured speakers</h4>
              <v-row>
                <v-col v-for="s in active.speakers" :key="s.name" cols="12" sm="6">
                  <div class="d-flex align-center speaker">
                    <v-avatar size="56" class="mr-3"><v-img :src="s.avatar" /></v-avatar>
                    <div>
                      <div class="fw-600">{{ s.name }}</div>
                      <div class="text-grey-darken-1 text-body-2">{{ s.role }}</div>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </v-col>

            <v-col cols="12" md="4">
              <v-card elevation="2" class="pa-4">
                <div class="mb-2"><v-icon size="16" color="primary" class="mr-2">mdi-calendar</v-icon>{{ fullDate(active.date) }}</div>
                <div class="mb-2"><v-icon size="16" color="primary" class="mr-2">mdi-clock</v-icon>{{ active.time }}</div>
                <div class="mb-2"><v-icon size="16" color="primary" class="mr-2">mdi-map-marker</v-icon>{{ active.location }}</div>
                <div class="mb-2"><v-icon size="16" color="primary" class="mr-2">mdi-account-group</v-icon>{{ active.attendees }} attending</div>
                <div class="mb-6"><v-icon size="16" color="primary" class="mr-2">mdi-ticket</v-icon>{{ active.price === 0 ? 'Free' : '$' + active.price }}</div>
                <v-btn color="primary" block @click="register(active)"><v-icon start>mdi-ticket</v-icon> Register Now</v-btn>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

/** ---- Data ---- */
const types = [
  { value: 'all', label: 'All Events' },
  { value: 'workshop', label: 'Workshops', icon: 'mdi-account-group' },
  { value: 'conference', label: 'Conferences', icon: 'mdi-microphone' },
  { value: 'networking', label: 'Networking', icon: 'mdi-handshake' },
  { value: 'webinar', label: 'Webinars', icon: 'mdi-video' }
]

const events = ref([
  {
    id: 1,
    title: 'Tech Career Summit 2024',
    description: 'Insights, networking, and career advancement in tech.',
    type: 'conference',
    date: '2024-03-15',
    time: '9:00 AM - 5:00 PM',
    location: 'Nairobi Convention Center',
    attendees: 245,
    price: 75,
    image: '/images/events/cherrydeck-PH8Ccgq3mvk-unsplash.jpg',
    highlights: ['Trends in AI/ML', 'Network with top tech firms', 'Resume reviews', 'Career path guidance'],
    speakers: [
      { name: 'Sarah Johnson', role: 'CTO, TechInnovate', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
      { name: 'Michael Chen', role: 'Lead AI Engineer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' }
    ]
  },
  {
    id: 2,
    title: 'UX Design Workshop',
    description: 'Hands-on UX principles and practical applications.',
    type: 'workshop',
    date: '2024-03-22',
    time: '2:00 PM - 6:00 PM',
    location: 'Design Hub Nairobi',
    attendees: 87,
    price: 45,
    image: '/images/events/charlesdeluvio-Lks7vei-eAg-unsplash.jpg',
    highlights: ['User research', 'Wireframing', 'Usability testing', 'Design thinking'],
    speakers: [{ name: 'Emma Rodriguez', role: 'Senior UX Designer', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80' }]
  },
  {
    id: 3,
    title: 'Remote Work Masterclass',
    description: 'Thrive in remote environments and grow from anywhere.',
    type: 'webinar',
    date: '2024-03-18',
    time: '6:00 PM - 8:00 PM',
    location: 'Virtual Event',
    attendees: 312,
    price: 0,
    image: '/images/events/kornel-mahl-mV4GwTDD8Tw-unsplash.jpg',
    highlights: ['Best practices', 'Time management', 'Virtual collaboration', 'Portfolio building'],
    speakers: [{ name: 'David Kim', role: 'Remote Work Expert', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' }]
  },
  {
    id: 4,
    title: 'Startup Networking Night',
    description: 'Meet entrepreneurs, investors, and innovators.',
    type: 'networking',
    date: '2024-03-25',
    time: '7:00 PM - 10:00 PM',
    location: 'Innovation Warehouse',
    attendees: 156,
    price: 25,
    image: '/images/events/campaign-creators-gMsnXqILjp4-unsplash.jpg',
    highlights: ['Pitch practice', 'Investor meet & greet', 'Startup showcase', 'Funding talks'],
    speakers: [{ name: 'Alex Turner', role: 'Venture Capitalist', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80' }]
  },
  {
    id: 5,
    title: 'Data Science Bootcamp',
    description: 'Essential data science skills and tools in one day.',
    type: 'workshop',
    date: '2024-04-05',
    time: '10:00 AM - 4:00 PM',
    location: 'Tech Campus Nairobi',
    attendees: 134,
    price: 95,
    image: '/images/events/nubelson-fernandes-CO6r5hbt1jg-unsplash.jpg',
    highlights: ['Python basics', 'ML fundamentals', 'Visualization', 'Case studies'],
    speakers: [{ name: 'Dr. Lisa Wang', role: 'Professor, Data Science', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80' }]
  },
  {
    id: 6,
    title: 'Women in Tech Conference',
    description: 'Inspiring and empowering women in technology.',
    type: 'conference',
    date: '2024-04-12',
    time: '8:30 AM - 6:00 PM',
    location: 'Grand Conference Hall',
    attendees: 289,
    price: 65,
    image: '/images/events/linkedin-sales-solutions-B_DJO2-K22M-unsplash.jpg',
    highlights: ['Keynotes', 'Career panels', 'Mentorship', 'Leadership workshops'],
    speakers: [{ name: 'Maria Gonzalez', role: 'Tech Executive', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80' }]
  },
  {
    id: 7,
    title: 'Freelancer Success Webinar',
    description: 'Build a successful freelance business.',
    type: 'webinar',
    date: '2024-03-20',
    time: '5:00 PM - 7:00 PM',
    location: 'Virtual Event',
    attendees: 198,
    price: 0,
    image: '/images/events/bruce-mars-GzumspFznSE-unsplash.jpg',
    highlights: ['Client acquisition', 'Pricing', 'Contracts & negotiation', 'Personal brand'],
    speakers: [{ name: 'James Wilson', role: 'Top Freelancer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' }]
  }
])

/** ---- State ---- */
const selectedTypes = ref(['all'])
const saved = ref([])
const dialog = ref(false)
const active = ref(null)
const eventsSection = ref()

/** ---- Utils ---- */
const typeColor = (t) => ({ conference: 'blue', workshop: 'green', networking: 'orange', webinar: 'purple' }[t] || 'primary')
const day = (d) => new Date(d).getDate()
const month = (d) => new Date(d).toLocaleString('default', { month: 'short' }).toUpperCase()
const fullDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

const safeToast = (msg, kind = 'info') => {
  // Works even if vue-toast-notification isn't installed
  if (typeof window !== 'undefined' && window?.$nuxt?.$toast) window.$nuxt.$toast[kind](msg)
  else if (typeof window !== 'undefined' && window?.app?.$toast) window.app.$toast[kind](msg)
  else if (typeof globalThis !== 'undefined' && globalThis?.$toast) globalThis.$toast[kind](msg)
  else console.log(`[toast:${kind}]`, msg)
}

/** ---- Computed ---- */
const filteredEvents = computed(() => {
  if (!selectedTypes.value.length || selectedTypes.value.includes('all')) return events.value
  const set = new Set(selectedTypes.value)
  return events.value.filter(e => set.has(e.type))
})

/** ---- Methods ---- */
const toggleType = (val) => {
  if (val === 'all') {
    selectedTypes.value = ['all']
    return
  }
  selectedTypes.value = selectedTypes.value.filter(v => v !== 'all')
  selectedTypes.value = selectedTypes.value.includes(val)
    ? selectedTypes.value.filter(v => v !== val)
    : [...selectedTypes.value, val]
  if (!selectedTypes.value.length) selectedTypes.value = ['all']
}

const scrollToEvents = () => eventsSection.value?.scrollIntoView({ behavior: 'smooth' })
const open = (e) => { active.value = e; dialog.value = true }
const register = (e) => { safeToast(`Registered for ${e.title}! Check your email for confirmation.`, 'success'); dialog.value = false }
const toggleSave = (e) => {
  const idx = saved.value.findIndex(x => x.id === e.id)
  if (idx === -1) { saved.value.push(e); safeToast('Event saved to your list!') }
  else { saved.value.splice(idx, 1); safeToast('Event removed from saved list') }
}
const isSaved = (id) => saved.value.some(e => e.id === id)

/** ---- Persistence ---- */
onMounted(() => {
  try { saved.value = JSON.parse(localStorage.getItem('savedEvents') || '[]') } catch { saved.value = [] }
})
watch(saved, val => localStorage.setItem('savedEvents', JSON.stringify(val)), { deep: true })
</script>

<style scoped>
.events-page{overflow-x:hidden}
.hero-parallax .v-img__img{filter:contrast(1.05) brightness(.85)}
.hero-overlay{background:rgba(0,0,0,.55);height:100%}
.hero-title{font-size:clamp(2rem,3.5vw,3rem);font-weight:800;color:#fff;margin:0 0 .5rem;animation:up .8s}
.hero-subtitle{color:#fff;opacity:.9;animation:up .9s}
.section-title{font-size:clamp(1.6rem,2.6vw,2.2rem);font-weight:800;color:#1a1a2e}
.section-subtitle{color:#666}
.event-card{border-radius:14px;overflow:hidden;transition:transform .25s, box-shadow .25s;height:100%}
.event-card:hover{transform:translateY(-6px);box-shadow:0 14px 30px rgba(0,0,0,.1)!important}
.event-image-wrap{position:relative}
.event-image{transition:transform .3s}
.event-card:hover .event-image{transform:scale(1.04)}
.date-pill{position:absolute;top:12px;left:12px;background:#fff;border-radius:10px;padding:6px 8px;text-align:center;min-width:48px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.date-pill .d1{font:700 1.2rem/1 system-ui;color:#4dd0e1}
.date-pill .d2{font:600 .75rem/1.2 system-ui;color:#666}
.type-chip{position:absolute;top:12px;right:12px;color:#fff!important}
.event-title{font-size:1.15rem;font-weight:700;color:#1a1a2e;margin:.25rem 0 .35rem}
.event-desc{color:#666;display:-webkit-box;-webkit-line-clamp:3;line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin:0 0 .5rem}
.event-meta .meta{display:flex;align-items:center;color:#666;font-size:.92rem;margin:.25rem 0}
.close-btn{position:absolute;top:12px;right:12px;background:rgba(0,0,0,.5);color:#fff}
.subttl{font-weight:700;margin:.5rem 0 1rem;color:#1a1a2e}
.speaker{background:#f8f9fa;border-radius:10px;padding:10px}
@keyframes up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
</style>
