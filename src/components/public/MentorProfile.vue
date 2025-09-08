<template>
  <v-container class="mentor-profile">
    <!-- Back -->
    <div class="mb-6">
      <v-btn variant="text" color="primary" :to="{ name:'Mentorship' }">
        <v-icon start>mdi-arrow-left</v-icon>Back to Mentors
      </v-btn>
    </div>

    <!-- Header -->
    <v-card class="mb-8" elevation="2" rounded="lg">
      <v-row no-gutters>
        <v-col cols="12" md="4" class="pa-6 text-center">
          <v-avatar size="180" class="avatar">
            <v-img :src="img(mentor.image)" :alt="mentor.name"/>
          </v-avatar>
          <div v-if="mentor.verified" class="verify">
            <v-icon size="18" color="primary" class="mr-1">mdi-check-decagram</v-icon>Verified Mentor
          </div>
        </v-col>

        <v-col cols="12" md="8" class="pa-6 d-flex flex-column justify-center">
          <div class="d-flex align-center flex-wrap">
            <h1 class="text-h5 text-md-h4 font-weight-bold mr-3">{{ mentor.name }}</h1>
            <v-chip color="primary" variant="outlined" size="small">{{ mentor.experience }}+ yrs</v-chip>
          </div>
          <p class="text-primary text-subtitle-1 mb-1">{{ mentor.title }}</p>
          <p class="text-body-2 mb-3">{{ mentor.company }}</p>

          <div class="d-flex align-center mb-3">
            <v-rating :model-value="mentor.rating" color="amber" half-increments readonly density="compact" size="small"/>
            <span class="ml-2">{{ mentor.rating }}</span>
            <span class="ml-2 text-medium-emphasis">({{ mentor.reviews }} reviews)</span>
          </div>

          <div class="mb-4">
            <v-chip v-for="(s,i) in mentor.specialties" :key="i" size="small" class="mr-2 mb-2" variant="outlined">{{ s }}</v-chip>
          </div>

          <div class="d-flex align-center flex-wrap">
            <v-btn color="primary" rounded="lg" class="mr-3 mb-2" @click="bookOpen = true">
              <v-icon start>mdi-calendar</v-icon>Book Session
            </v-btn>
            <v-btn variant="outlined" color="primary" rounded="lg" class="mr-3 mb-2">
              <v-icon start>mdi-message</v-icon>Send Message
            </v-btn>
            <v-btn icon variant="text" color="grey" class="mb-2"><v-icon>mdi-bookmark-outline</v-icon></v-btn>
          </div>
        </v-col>
      </v-row>
    </v-card>

    <v-row>
      <!-- Left -->
      <v-col cols="12" lg="8">
        <v-card class="mb-6" elevation="1" rounded="lg">
          <v-card-title class="font-weight-bold">About</v-card-title>
          <v-card-text><p class="text-body-1">{{ mentor.bio }}</p></v-card-text>
        </v-card>

        <v-card class="mb-6" elevation="1" rounded="lg">
          <v-card-title class="font-weight-bold">Experience</v-card-title>
          <v-card-text>
            <div v-for="(e,i) in mentor.experienceHistory" :key="i" class="mb-4 px-1">
              <div class="d-flex">
                <v-avatar size="44" class="mr-3" color="grey-lighten-4"><v-icon color="primary">mdi-briefcase</v-icon></v-avatar>
                <div>
                  <div class="text-subtitle-2 font-weight-medium">{{ e.position }}</div>
                  <div class="text-body-2">{{ e.company }}</div>
                  <div class="text-caption text-medium-emphasis">{{ e.period }}</div>
                  <div class="text-body-2 mt-2">{{ e.description }}</div>
                </div>
              </div>
              <v-divider v-if="i < mentor.experienceHistory.length-1" class="my-4"/>
            </div>
          </v-card-text>
        </v-card>

        <v-card elevation="1" rounded="lg">
          <v-card-title class="font-weight-bold">Reviews ({{ mentor.reviews }})</v-card-title>
          <v-card-text>
            <div v-for="(r,i) in mentor.reviewList" :key="i" class="mb-4 px-1">
              <div class="d-flex mb-2">
                <v-avatar size="40" class="mr-3"><v-img :src="img(r.avatar)" :alt="r.name"/></v-avatar>
                <div>
                  <div class="text-body-2 font-weight-medium">{{ r.name }}</div>
                  <div class="d-flex align-center">
                    <v-rating :model-value="r.rating" color="amber" size="x-small" density="compact" readonly/>
                    <span class="ml-2 text-caption text-medium-emphasis">{{ fmt(r.date) }}</span>
                  </div>
                </div>
              </div>
              <div class="text-body-2">{{ r.comment }}</div>
              <v-divider v-if="i < mentor.reviewList.length-1" class="my-4"/>
            </div>
            <v-btn variant="text" color="primary">Load More Reviews</v-btn>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Right -->
      <v-col cols="12" lg="4">
        <v-card class="mb-6" elevation="1" rounded="lg">
          <v-card-title class="font-weight-bold">Session Details</v-card-title>
          <v-card-text>
            <div class="rowy">
              <v-icon color="primary" class="mr-2">mdi-clock-outline</v-icon>
              <div><div class="fw">Duration</div><div>{{ mentor.sessionDuration }} minutes</div></div>
            </div>
            <div class="rowy">
              <v-icon color="primary" class="mr-2">mdi-currency-usd</v-icon>
              <div><div class="fw">Rate</div><div>${{ mentor.sessionRate }} per session</div></div>
            </div>
            <div class="rowy">
              <v-icon color="primary" class="mr-2">mdi-video</v-icon>
              <div><div class="fw">Platform</div><div>Zoom / Meet / In-Person</div></div>
            </div>

            <v-divider class="my-4"/>

            <div class="fw mb-2">Availability</div>
            <div class="text-body-2 mb-2">Next: {{ mentor.nextAvailable }}</div>
            <v-chip v-for="(d,i) in mentor.availability" :key="i" size="small" variant="outlined" class="mr-2 mb-2">{{ d }}</v-chip>
          </v-card-text>
        </v-card>

        <v-card elevation="1" rounded="lg">
          <v-card-title class="font-weight-bold">Similar Mentors</v-card-title>
          <v-card-text>
            <div v-for="m in similar" :key="m.id" class="mb-4">
              <div class="d-flex">
                <v-avatar size="44" class="mr-3"><v-img :src="img(m.image)" :alt="m.name"/></v-avatar>
                <div>
                  <div class="text-body-2 font-weight-medium">{{ m.name }}</div>
                  <div class="text-caption text-medium-emphasis">{{ m.title }}</div>
                  <div class="d-flex align-center">
                    <v-rating :model-value="m.rating" size="x-small" color="amber" readonly density="compact"/>
                    <span class="ml-1 text-caption">{{ m.rating }}</span>
                  </div>
                </div>
              </div>
              <v-btn variant="text" color="primary" size="small" :to="`/mentor/${m.id}`" class="mt-1">View Profile</v-btn>
              <v-divider class="my-4"/>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Booking -->
    <v-dialog v-model="bookOpen" max-width="560">
      <v-card rounded="lg">
        <v-card-title class="font-weight-bold">Book a Session with {{ mentor.name }}</v-card-title>
        <v-card-text>
          <p class="mb-3">Pick a date & time.</p>
          <v-date-picker v-model="date" :min="today" color="primary" class="mb-4"/>
          <v-select v-model="time" :items="times" label="Select Time" variant="outlined" prepend-icon="mdi-clock-outline"/>
        </v-card-text>
        <v-card-actions>
          <v-spacer/>
          <v-btn variant="text" @click="bookOpen=false">Cancel</v-btn>
          <v-btn color="primary" :disabled="!date || !time" @click="confirm">Confirm</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar v-model="snack" color="success" timeout="2500">
      {{ snackMsg }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

/* ---------- Helpers & data ---------- */
const img = (f) => `/images/${f}`
const fmt = (d) => new Date(d).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })
const route = useRoute()
const id = Number(route.params.id || 1)

const DB = {
  1: {
    id:1, name:'Sarah Johnson', title:'Senior Software Engineer', company:'Tech Innovations Inc.',
    image:'mentor1.jpg', verified:true, experience:12, rating:4.8, reviews:142,
    specialties:['JavaScript','React','Node.js','Career Growth','Interview Prep'],
    bio:'Passionate SWE with 12+ years building scalable apps. I mentor devs on practical skills, best practices, and confidence.',
    sessionDuration:60, sessionRate:85, nextAvailable:'Tomorrow', availability:['Mon','Wed','Fri'],
    experienceHistory:[
      { position:'Senior Software Engineer', company:'Tech Innovations Inc.', period:'2020–Present', description:'Lead frontend for enterprise SaaS; mentor devs; interviews.' },
      { position:'Software Engineer', company:'Digital Solutions LLC', period:'2015–2020', description:'Full-stack React/Node; CI/CD; testing improvements.' },
      { position:'Junior Developer', company:'WebStart Inc.', period:'2012–2015', description:'Responsive sites; UI/UX implementation.' }
    ],
    reviewList:[
      { name:'Michael Chen',  avatar:'user1.jpg', rating:5,   date:'2023-10-15', comment:'Incredible insights; portfolio feedback helped me land Google!' },
      { name:'Jessica Williams', avatar:'user2.jpg', rating:5, date:'2023-09-28', comment:'Great for career switchers—clear steps and confidence.' },
      { name:'David Martinez', avatar:'user3.jpg', rating:4.5, date:'2023-09-10', comment:'Mock interview was eye-opening and actionable.' }
    ]
  },
  2: { id:2, name:'Michael Rodriguez', title:'Lead Product Designer', company:'Designify', image:'mentor2.jpg', rating:4.7 },
  3: { id:3, name:'Emily Chen', title:'Data Science Manager', company:'DataWorks', image:'mentor3.jpg', rating:4.9 },
  4: { id:4, name:'James Wilson', title:'DevOps Engineer', company:'CloudOps Co.', image:'mentor4.jpg', rating:4.6 }
}

const mentor = computed(() => DB[id] || DB[1])
const similar = computed(() => [DB[2], DB[3], DB[4]])

/* ---------- Booking ---------- */
const bookOpen = ref(false)
const date = ref(null)
const time = ref(null)
const times = ['9:00 AM','10:00 AM','11:00 AM','1:00 PM','2:00 PM','3:00 PM','4:00 PM']
const today = new Date().toISOString().slice(0,10)

const snack = ref(false)
const snackMsg = ref('')
const confirm = () => {
  snackMsg.value = `Session booked with ${mentor.value.name} on ${date.value} at ${time.value}`
  snack.value = true
  bookOpen.value = false
  date.value = null
  time.value = null
}
</script>

<style scoped>
.mentor-profile{ max-width:1200px; padding:24px 0 48px; }
.avatar{ border:3px solid rgb(var(--v-theme-primary)); box-shadow:0 8px 20px rgba(0,0,0,.12); }
.verify{ display:inline-flex; align-items:center; margin-top:12px; padding:6px 10px; border-radius:999px;
         background:rgba(var(--v-theme-primary),.08); color:rgb(var(--v-theme-primary)); font-weight:600; font-size:.85rem; }
.rowy{ display:flex; align-items:center; margin-bottom:10px; }
.fw{ font-weight:600; }

/* subtle hovers */
.v-card .v-card-text > div:hover{ background:rgba(0,0,0,.02); border-radius:8px; }

/* responsive tweaks */
@media (max-width:960px){
  .verify{ margin-top:10px }
}
</style>
