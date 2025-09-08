<template>
  <div class="success-stories">
    <!-- HERO -->
    <v-parallax height="420" src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1769&q=80">
      <div class="hero-overlay d-flex align-center">
        <v-container>
          <v-row justify="center">
            <v-col cols="12" md="10" class="text-center">
              <h1 class="hero-title">Success Stories</h1>
              <p class="hero-subtitle">Real people. Real outcomes. Be inspired by professionals who advanced their careers with JobPulseAI.</p>
              <v-btn color="primary" class="mt-4" @click="scrollToGrid"><v-icon start>mdi-arrow-down</v-icon>Explore Stories</v-btn>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </v-parallax>

    <!-- METRICS -->
    <section class="py-6 metrics">
      <v-container>
        <v-row>
          <v-col v-for="m in metrics" :key="m.label" cols="6" md="3" class="text-center">
            <div class="metric-value">{{ m.value }}</div>
            <div class="metric-label">{{ m.label }}</div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- FILTERS -->
    <section class="py-8" ref="gridRef">
      <v-container>
        <div class="text-center mb-6">
          <h2 class="section-title">Find stories by track</h2>
          <p class="section-subtitle">Filter by field and discover journeys similar to yours.</p>
        </div>

        <v-row class="justify-center">
          <v-col cols="12" md="10" class="text-center">
            <v-chip-group v-model="selectedTracks" multiple class="justify-center">
              <v-chip v-for="t in tracks" :key="t.value" filter :value="t.value" @click="toggleTrack(t.value)">
                <v-icon v-if="t.icon" start size="16">{{ t.icon }}</v-icon>{{ t.label }}
              </v-chip>
            </v-chip-group>
          </v-col>
        </v-row>

        <v-row class="mt-4 justify-center">
          <v-col cols="12" md="6">
            <v-text-field v-model="q" variant="solo" density="comfortable" rounded="lg" prepend-inner-icon="mdi-magnify" placeholder="Search by name, company, tools used, or quote…" hide-details />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- STORIES GRID -->
    <section class="pb-12">
      <v-container>
        <v-row v-if="filteredStories.length">
          <v-col v-for="s in filteredStories" :key="s.id" cols="12" sm="6" md="4" class="d-flex">
            <v-card class="story-card" elevation="2" hover @click="open(s)">
              <div class="cover-wrap">
                <v-img :src="s.cover" height="180" cover class="cover">
                  <template #placeholder>
                    <v-row class="fill-height ma-0" align="center" justify="center"><v-progress-circular indeterminate color="primary" /></v-row>
                  </template>
                </v-img>
                <v-chip size="small" class="track-chip" :color="trackColor(s.track)" variant="flat">{{ prettyTrack(s.track) }}</v-chip>
                <v-btn icon class="save-btn" @click.stop="toggleSave(s)" :aria-label="isSaved(s.id) ? 'Unsave story' : 'Save story'">
                  <v-icon :color="isSaved(s.id) ? 'primary' : ''">{{ isSaved(s.id) ? 'mdi-bookmark' : 'mdi-bookmark-outline' }}</v-icon>
                </v-btn>
              </div>

              <v-card-text>
                <div class="d-flex align-center mb-3">
                  <v-avatar size="48" class="mr-3"><v-img :src="s.avatar" /></v-avatar>
                  <div>
                    <div class="name">{{ s.name }}</div>
                    <div class="role text-grey-darken-1">{{ s.title }} • {{ s.company }}</div>
                  </div>
                </div>
                <blockquote class="quote">“{{ s.quote }}”</blockquote>
                <div class="chips">
                  <v-chip v-for="(tag, i) in s.tags.slice(0, 3)" :key="i" size="small" variant="outlined" class="mr-1 mb-1">{{ tag }}</v-chip>
                </div>
              </v-card-text>

              <v-divider />
              <v-card-actions class="px-4 py-3">
                <v-btn variant="text" color="primary" @click.stop="open(s)"><v-icon start size="16">mdi-book-open-page-variant</v-icon>Read Story</v-btn>
                <v-spacer />
                <v-btn variant="text" @click.stop="share(s)"><v-icon start size="16">mdi-share-variant</v-icon>Share</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>

        <v-row v-else>
          <v-col cols="12" class="text-center">
            <v-card class="py-12">
              <v-icon size="64" color="grey-lighten-2" class="mb-4">mdi-emoticon-sad-outline</v-icon>
              <h3 class="text-h5 text-grey-darken-1 mb-2">No stories match your filters</h3>
              <p class="text-body-1 text-grey-darken-1">Try a broader search or clear some filters.</p>
              <v-btn class="mt-2" variant="text" @click="resetFilters"><v-icon start>mdi-filter-remove</v-icon>Reset filters</v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- VIDEOS -->
    <section class="videos py-12">
      <v-container>
        <div class="text-center mb-8">
          <h2 class="section-title">Video References</h2>
          <p class="section-subtitle">Watch inspiring journeys and practical tips shared by professionals.</p>
        </div>
        <v-row>
          <v-col cols="12" md="4" v-for="(v,i) in videos" :key="i">
            <v-card class="video-card" elevation="2">
              <v-responsive aspect-ratio="16/9">
                <iframe :src="v.src" title="Reference video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
              </v-responsive>
              <v-card-text><h3 class="video-title">{{ v.title }}</h3><p class="video-desc">{{ v.desc }}</p></v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="cta py-10">
      <v-container>
        <v-row align="center" justify="space-between">
          <v-col cols="12" md="8">
            <h3 class="cta-title">Your story could inspire someone.</h3>
            <p class="cta-subtitle">Share your journey and help others take the next step in their careers.</p>
          </v-col>
          <v-col cols="12" md="4" class="text-md-right text-center">
            <v-btn color="primary" size="large" :to="{ name: 'Contact' }"><v-icon start>mdi-message-draw</v-icon>Share Your Story</v-btn>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- STORY DIALOG -->
    <v-dialog v-model="dialog" max-width="900" persistent>
      <v-card v-if="active">
        <v-img :src="active.cover" height="220" cover class="relative">
          <v-btn icon class="close-btn" @click="dialog=false"><v-icon>mdi-close</v-icon></v-btn>
        </v-img>

        <v-card-title class="px-6 pt-6">
          {{ active.name }}’s Journey
          <v-chip size="small" class="ml-3" :color="trackColor(active.track)" variant="flat">{{ prettyTrack(active.track) }}</v-chip>
        </v-card-title>

        <v-card-text class="px-6 pb-6">
          <v-row>
            <v-col cols="12" md="8">
              <div class="d-flex align-center mb-4">
                <v-avatar size="56" class="mr-3"><v-img :src="active.avatar" /></v-avatar>
                <div>
                  <div class="name">{{ active.name }}</div>
                  <div class="role text-grey-darken-1">{{ active.title }} • {{ active.company }}</div>
                </div>
              </div>
              <p class="mb-4 text-grey-darken-1">{{ active.long }}</p>
              <h4 class="subttl">Key takeaways</h4>
              <ul class="mb-6"><li v-for="(k,i) in active.takeaways" :key="i">{{ k }}</li></ul>
              <div><v-chip v-for="(tag,i) in active.tags" :key="i" size="small" class="mr-1 mb-1" variant="outlined">{{ tag }}</v-chip></div>
            </v-col>

            <v-col cols="12" md="4">
              <v-card elevation="2" class="pa-4">
                <div class="mb-2"><v-icon size="16" color="primary" class="mr-2">mdi-school</v-icon>Tools used: {{ active.tools.join(', ') }}</div>
                <div class="mb-2"><v-icon size="16" color="primary" class="mr-2">mdi-flag-checkered</v-icon>Outcome: {{ active.outcome }}</div>
                <div class="mb-2"><v-icon size="16" color="primary" class="mr-2">mdi-timer-sand</v-icon>Timeline: {{ active.timeline }}</div>
                <div class="mb-6"><v-icon size="16" color="primary" class="mr-2">mdi-map-marker</v-icon>Location: {{ active.location }}</div>
                <v-btn block color="primary" class="mb-2" @click="share(active)"><v-icon start>mdi-share-variant</v-icon>Share</v-btn>
                <v-btn block variant="tonal" :color="isSaved(active.id) ? 'primary' : ''" @click="toggleSave(active)">
                  <v-icon start>{{ isSaved(active.id) ? 'mdi-bookmark' : 'mdi-bookmark-outline' }}</v-icon>{{ isSaved(active.id) ? 'Saved' : 'Save story' }}
                </v-btn>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- SNACKBAR -->
    <v-snackbar v-model="snack.show" :color="snack.color" timeout="2200">{{ snack.msg }}</v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'

/* Tracks */
const tracks = [
  { value: 'all', label: 'All' },
  { value: 'engineering', label: 'Engineering', icon: 'mdi-code-braces' },
  { value: 'design', label: 'Design', icon: 'mdi-palette' },
  { value: 'data', label: 'Data', icon: 'mdi-database' },
  { value: 'business', label: 'Business', icon: 'mdi-briefcase' },
]

/* Stories (images should exist or replace paths) */
const stories = ref([
  { id:1, name:'Aisha Mwende', title:'Frontend Developer', company:'Twiga Tech', track:'engineering',
    quote:'JobPulseAI matched me to a role I thought was out of reach.',
    long:'After months of applying without callbacks, I used JobPulseAI’s CV Builder and AI Job Match to refine my profile and target roles that fit. Within three weeks, I had two interviews and an offer.',
    tools:['AI Job Match','CV Builder','Interview Prep'], tags:['Vue 3','Vuetify','Accessibility','Portfolio'],
    outcome:'Hired as Frontend Developer', timeline:'3 weeks', location:'Nairobi, Kenya',
    avatar:'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&q=80',
    cover:'/images/success/andrew-neel-cckf4TsHAuw-unsplash (1).jpg',
    takeaways:['Tailor your CV to each role','Showcase measurable impact','Practice live coding calmly'] },
  { id:2, name:'Brian Ochieng', title:'Product Designer', company:'Nairobi Labs', track:'design',
    quote:'The design case studies guide helped me present my work clearly.',
    long:'I turned messy Figma drafts into crisp case studies. Recruiters told me my thinking stood out, and my portfolio finally started converting into interviews.',
    tools:['Portfolio Coach','Mentorship'], tags:['Figma','Case Studies','User Research'],
    outcome:'Joined as Product Designer', timeline:'1 month', location:'Nairobi, Kenya',
    avatar:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    cover:'/images/success/med-badr-chemmaoui-ZSPBhokqDMc-unsplash.jpg',
    takeaways:['Tell a clear story','Outcomes over pixels','Research = credibility'] },
  { id:3, name:'Carol Wanjiru', title:'Data Analyst', company:'Insight Africa', track:'data',
    quote:'Mock interviews reduced my anxiety and improved my communication.',
    long:'I used the Skill Builder to close gaps in SQL and visualization. The mock interviews highlighted blind spots I couldn’t see on my own.',
    tools:['Skill Builder','Mock Interviews'], tags:['SQL','Power BI','Storytelling'],
    outcome:'Offer as Data Analyst', timeline:'6 weeks', location:'Nakuru, Kenya',
    avatar:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    cover:'/images/success/charlesdeluvio-pjAH2Ax4uWk-unsplash.jpg',
    takeaways:['Practice out loud','Show business impact','Keep dashboards simple'] },
  { id:4, name:'Daniel Kiptoo', title:'Growth Associate', company:'MobiPay', track:'business',
    quote:'Templates for outreach emails doubled my response rate.',
    long:'Cold outreach used to scare me. With templates and feedback, I booked coffee chats and discovered hidden opportunities.',
    tools:['Templates','Mentorship','Networking'], tags:['CRM','Cold Outreach','Metrics'],
    outcome:'Hired in Growth', timeline:'5 weeks', location:'Eldoret, Kenya',
    avatar:'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=200&q=80',
    cover:'/images/success/maxim-ilyahov-0aRycsfH57A-unsplash.jpg',
    takeaways:['Be concise','Follow up politely','Track your pipeline'] },
  { id:5, name:'Evelyn Aoko', title:'ML Intern', company:'Safaritech', track:'engineering',
    quote:'The AI projects list made my GitHub shine.',
    long:'I picked two focused projects from the ideas library and documented them well. Recruiters mentioned my READMEs in the interview!',
    tools:['Project Ideas','Resume Feedback'], tags:['Python','Scikit-learn','GitHub'],
    outcome:'Secured ML Internship', timeline:'4 weeks', location:'Nairobi, Kenya',
    avatar:'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80',
    cover:'/images/success/scott-graham-5fNmWej4tAA-unsplash.jpg',
    takeaways:['Small > broad','Write clear READMEs','Show iterations'] },
  { id:6, name:'George Kariuki', title:'Operations Analyst', company:'AgriFlow', track:'business',
    quote:'Mentor feedback helped me negotiate a better offer.',
    long:'I almost accepted the first offer. My mentor coached me through negotiation—result: higher pay and learning budget.',
    tools:['Mentorship','Negotiation Guide'], tags:['Negotiation','Career Strategy'],
    outcome:'Accepted improved offer', timeline:'2 weeks', location:'Thika, Kenya',
    avatar:'https://images.unsplash.com/photo-1541534401786-2077eed87a72?w=200&q=80',
    cover:'/images/success/rock-staar-NzIV4vOBA7s-unsplash.jpg',
    takeaways:['Know your value','Be polite but firm','Ask about growth perks'] },
])

/* Impact metrics & Videos */
const metrics = [
  { label: 'People Hired', value: '2,400+' },
  { label: 'Mentors', value: '350+' },
  { label: 'Avg. Time to Offer', value: '4–6 weeks' },
  { label: 'Countries', value: '12' },
]
const videos = [
  { src:'https://www.youtube.com/embed/F7XGddoTxrA', title:'From Graduate to Web Developer', desc:'Kyle shares his journey of breaking into web development.' },
  { src:'https://www.youtube.com/embed/gADqcFUschQ', title:'Designing a Winning Portfolio', desc:'How strong case studies land offers.' },
  { src:'https://www.youtube.com/embed/yZvFH7B6gKI', title:'Data Analytics', desc:'Mastering analytics, uncovering insights, driving decisions.' },
]

/* State */
const selectedTracks = ref(['all'])
const q = ref('')
const saved = ref([])
const dialog = ref(false)
const active = ref(null)
const gridRef = ref(null)
const snack = ref({ show:false, msg:'', color:'success' })

/* Helpers */
const prettyTrack = (t) => ({ engineering:'Engineering', design:'Design', data:'Data', business:'Business' }[t] || t)
const trackColor = (t) => ({ engineering:'blue', design:'pink', data:'purple', business:'green' }[t] || 'primary')

/* Filtered stories */
const filteredStories = computed(() => {
  const needle = q.value.trim().toLowerCase()
  const inTrack = (s) => (selectedTracks.value.includes('all') || selectedTracks.value.includes(s.track))
  const match = (s) => !needle || [s.name,s.title,s.company,s.quote,s.long,s.outcome,s.location,...(s.tags||[]),...(s.tools||[])]
    .join(' ').toLowerCase().includes(needle)
  return stories.value.filter((s) => inTrack(s) && match(s))
})

/* Actions */
const toggleTrack = (val) => {
  if (val === 'all') return (selectedTracks.value = ['all'])
  selectedTracks.value = selectedTracks.value.filter((v) => v !== 'all')
  selectedTracks.value = selectedTracks.value.includes(val)
    ? selectedTracks.value.filter((v) => v !== val)
    : [...selectedTracks.value, val]
  if (!selectedTracks.value.length) selectedTracks.value = ['all']
}
const resetFilters = () => { selectedTracks.value = ['all']; q.value = '' }
const open = (s) => { active.value = s; dialog.value = true }
const share = async (s) => {
  const text = `${s.name} — ${s.title} @ ${s.company}\n${s.quote}\n\n#JobPulseAI`
  try { if (navigator.share) await navigator.share({ title:'Success Story', text }); else await navigator.clipboard.writeText(text)
    snack.value = { show:true, color:'success', msg:'Story shared (or copied)!' }
  } catch { snack.value = { show:true, color:'info', msg:'Could not share right now.' } }
}
const toggleSave = (s) => {
  const i = saved.value.findIndex((x) => x.id === s.id)
  if (i === -1) { saved.value.push(s); snack.value = { show:true, color:'success', msg:'Story saved!' } }
  else { saved.value.splice(i,1); snack.value = { show:true, color:'info', msg:'Removed from saved.' } }
}
const isSaved = (id) => saved.value.some((x) => x.id === id)
const scrollToGrid = () => gridRef.value?.scrollIntoView({ behavior:'smooth' })

/* Persistence */
onMounted(() => { try { saved.value = JSON.parse(localStorage.getItem('savedStories') || '[]') } catch {} })
watch(saved, (v) => localStorage.setItem('savedStories', JSON.stringify(v)), { deep:true })
</script>

<style scoped>
.success-stories{ overflow-x:hidden }

/* Hero */
.hero-overlay{ background:rgba(0,0,0,.55); height:100% }
.hero-title{ font-weight:800; color:#fff; font-size:clamp(2rem,3.5vw,3rem); margin-bottom:.5rem }
.hero-subtitle{ color:#fff; opacity:.92 }

/* Metrics */
.metrics{ background:linear-gradient(135deg,#f7f9fc 0%,#eef2f7 100%) }
.metric-value{ font:800 clamp(1.4rem,2.6vw,2rem)/1.1 system-ui; color:#1a1a2e }
.metric-label{ color:#68707b }

/* Cards */
.story-card{ border-radius:14px; overflow:hidden; transition:transform .25s, box-shadow .25s; height:100% }
.story-card:hover{ transform:translateY(-6px); box-shadow:0 14px 30px rgba(0,0,0,.1)!important }
.cover-wrap{ position:relative }
.cover{ transition:transform .3s }
.story-card:hover .cover{ transform:scale(1.03) }
.track-chip{ position:absolute; top:12px; left:12px; color:#fff!important }
.save-btn{ position:absolute; top:6px; right:6px; background:rgba(255,255,255,.6) }

.name{ font-weight:700; color:#1a1a2e }
.role{ font-size:.9rem }
.quote{ margin:0 0 .75rem; color:#3a3f45; font-style:italic }

/* Videos & CTA */
.videos{ background:#f9fafb }
.video-card{ border-radius:14px; overflow:hidden; transition:transform .25s, box-shadow .25s }
.video-card:hover{ transform:translateY(-6px); box-shadow:0 14px 30px rgba(0,0,0,.1)!important }
.video-title{ font-weight:700; margin:.5rem 0 .25rem; color:#1a1a2e }
.video-desc{ font-size:.9rem; color:#68707b }
.cta{ background:#0f172a; color:#e5e7eb }
.cta-title{ font:800 clamp(1.4rem,2.2vw,2rem)/1.2 system-ui }
.cta-subtitle{ color:#cbd5e1 }

/* Dialog */
.relative{ position:relative }
.close-btn{ position:absolute; top:12px; right:12px; background:rgba(0,0,0,.5); color:#fff }

/* Section headings */
.section-title{ font:800 clamp(1.6rem,2.6vw,2.2rem)/1.2 system-ui; color:#1a1a2e }
.section-subtitle{ color:#68707b }
</style>

