<template>
  <v-container class="faq">
    <!-- HERO -->
    <v-row class="hero mb-8" align="center">
      <v-col cols="12" md="8" class="mx-auto text-center">
        <h1 class="text-h3 text-md-h2 font-weight-bold mb-3">Frequently Asked Questions</h1>
        <p class="text-h6 text-medium-emphasis">Find answers about JobPulseAI and accelerating your career</p>
        <v-text-field
          v-model="searchQuery"
          class="mt-8 search"
          variant="outlined"
          density="comfortable"
          rounded
          prepend-inner-icon="mdi-magnify"
          placeholder="Search questions…"
          hide-details="auto"
          aria-label="Search FAQs"
        />
      </v-col>
    </v-row>

    <!-- Main content row: prevent equal-height stretching -->
    <v-row align="start">
      <!-- SIDEBAR (DESKTOP) — sticky on the COLUMN, not the card -->
      <v-col cols="12" lg="3" class="sidebar d-none d-lg-block">
        <v-card rounded="lg" elevation="2" class="nav-card">
          <v-card-title class="text-h6 font-weight-bold">Categories</v-card-title>
          <v-list density="compact" nav>
            <v-list-item
              v-for="c in categories"
              :key="c.id"
              :prepend-icon="c.icon"
              :title="c.name"
              :class="{ active: activeCategory === c.id }"
              @click="setActiveCategory(c.id)"
            />
          </v-list>
        </v-card>

        <v-card rounded="lg" elevation="2" class="mt-6 soft">
          <v-card-text class="text-center">
            <v-icon size="64" color="primary" class="mb-4">mdi-help-circle-outline</v-icon>
            <h3 class="text-h6 font-weight-bold mb-2">Still need help?</h3>
            <p class="text-body-2 text-medium-emphasis mb-4">Our support team is here for you</p>
            <v-btn color="primary" block :to="{ name: 'Contact' }">Contact Support</v-btn>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- MAIN -->
      <v-col cols="12" lg="9">
        <div v-if="faqsView.length">
          <v-expansion-panels v-model="openedPanel" multiple variant="accordion">
            <v-expansion-panel
              v-for="f in faqsView"
              :key="f.id"
              :value="f.id"
              class="panel"
            >
              <v-expansion-panel-title
                class="text-h6 font-weight-medium"
                :class="{ activeTitle: openedPanel.includes(f.id) }"
              >
                <template #actions="{ expanded }">
                  <v-icon :color="expanded ? 'primary' : ''">{{ expanded ? 'mdi-minus' : 'mdi-plus' }}</v-icon>
                </template>
                {{ f.question }}
              </v-expansion-panel-title>

              <v-expansion-panel-text>
                <div class="text-body-1 answer" v-html="f.answer"></div>
                <div v-if="f.resources?.length" class="mt-4">
                  <p class="font-weight-medium mb-2">Helpful resources:</p>
                  <v-chip
                    v-for="(r,i) in f.resources"
                    :key="i"
                    :to="r.link"
                    size="small"
                    variant="outlined"
                    class="mr-2 mb-2"
                    :prepend-icon="r.icon"
                  >{{ r.text }}</v-chip>
                </div>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </div>

        <!-- EMPTY -->
        <v-card v-else class="empty text-center py-12" elevation="0">
          <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-magnify-remove</v-icon>
          <h3 class="text-h5 font-weight-medium mb-2">No results found</h3>
          <p class="text-body-1 text-medium-emphasis mb-4">We couldn’t find any FAQs matching “{{ searchQuery }}”</p>
          <v-btn variant="outlined" @click="clearSearch">Clear search</v-btn>
        </v-card>

        <!-- MOBILE CATEGORY FILTER -->
        <div class="d-lg-none mt-8">
          <v-select
            v-model="activeCategory"
            :items="categories"
            item-title="name"
            item-value="id"
            label="Filter by category"
            variant="outlined"
            prepend-inner-icon="mdi-filter"
            hide-details
          />
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
const searchQuery = ref(''); const activeCategory = ref('all'); const openedPanel = ref([])
const categories = [
  { id:'all', name:'All Questions', icon:'mdi-help-network' },
  { id:'account', name:'Account & Profile', icon:'mdi-account' },
  { id:'jobs', name:'Job Search', icon:'mdi-briefcase' },
  { id:'mentorship', name:'Mentorship', icon:'mdi-account-group' },
  { id:'tools', name:'Career Tools', icon:'mdi-tools' },
  { id:'premium', name:'Premium Features', icon:'mdi-crown' }
]
const faqs = [
  { id:1, category:'jobs', question:'How does JobPulseAI match me with relevant jobs?', answer:'Our AI analyzes your skills, experience, preferences, and goals to suggest roles. It weighs job requirements, culture, location, and compensation to personalize recommendations.', resources:[{text:'AI Job Match Tool',icon:'mdi-robot',link:{name:'AIJobMatch'}},{text:'Profile Completion Guide',icon:'mdi-account',link:{name:'Profile'}}] },
  { id:2, category:'account', question:'Is JobPulseAI free to use?', answer:'Yes—our free tier includes search, basic profile, and resources. Premium adds enhanced matching, recruiter connections, coaching, and analytics. Upgrade anytime from your dashboard.', resources:[{text:'Pricing Plans',icon:'mdi-currency-usd',link:{name:'Home',hash:'#pricing'}}] },
  { id:3, category:'mentorship', question:'How do I connect with a mentor?', answer:'Browse mentors by industry or goals, view profiles/reviews, and send a request. After acceptance you can schedule sessions on-platform.', resources:[{text:'Mentorship Program',icon:'mdi-account-group',link:{name:'Mentorship'}}] },
  { id:4, category:'tools', question:'How does the CV Builder work?', answer:'It uses ATS-friendly structure and templates. Enter your info, pick a template, and export or share with employers.', resources:[{text:'CV Builder Tool',icon:'mdi-file-document',link:{name:'CVBuilder'}},{text:'ATS Optimization Guide',icon:'mdi-checkbox-marked-circle',link:'/resources/ats-guide'}] },
  { id:5, category:'jobs', question:'Can employers contact me directly through JobPulseAI?', answer:'Yes—set your visibility preferences and recruiters can message you. Control what’s visible and choose open-to-work or anonymous modes.' },
  { id:6, category:'jobs', question:'How often are new jobs added?', answer:'New roles are added daily from partners and boards. Create alerts to get notified when matching roles appear.' },
  { id:7, category:'account', question:'What makes JobPulseAI different?', answer:'We pair AI matching with human coaching and mentorship, plus integrated tools for skills and career planning—supporting long-term growth.' },
  { id:8, category:'account', question:'How do I delete my account?', answer:'From Settings, you can permanently delete your account and data. If you have issues, contact support and we’ll help.', resources:[{text:'Account Settings',icon:'mdi-cog',link:{name:'Settings'}}] }
]
const faqsView = computed(() => {
  let list = faqs
  if (activeCategory.value !== 'all') list = list.filter(f => f.category === activeCategory.value)
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(f => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
  }
  return list
})
const setActiveCategory = id => { activeCategory.value = id; if (faqsView.value.length) openedPanel.value = [faqsView.value[0].id] }
const clearSearch = () => { searchQuery.value=''; activeCategory.value='all' }
onMounted(() => { if (faqsView.value.length) openedPanel.value = [faqsView.value[0].id] })
watch([searchQuery, activeCategory], () => { if (faqsView.value.length) openedPanel.value = [faqsView.value[0].id] })
</script>

<style scoped>
.faq{max-width:1200px;padding:32px 0 64px}
.hero{background:linear-gradient(135deg, rgba(var(--v-theme-primary),1), #0D47A1); border-radius:16px; padding:48px 24px; color:#fff}
.search{background:rgba(255,255,255,.1); backdrop-filter:blur(10px)}
.search :deep(.v-field__outline){color:rgba(255,255,255,.35)}
.search :deep(.v-field__prepend-inner i), .search :deep(input){color:#fff}
.search :deep(input::placeholder){color:rgba(255,255,255,.75)}

/* ✅ Sticky sidebar on the column */
.sidebar{position:sticky; top:96px; height:fit-content; align-self:flex-start}
.nav-card{max-height:calc(100vh - 120px); overflow:auto} /* optional: scroll inside if tall */
.soft{background:linear-gradient(135deg, rgba(var(--v-theme-primary),.05), rgba(var(--v-theme-secondary),.05))}

/* Category nav */
:deep(.v-list-item){border-radius:8px; margin:4px 8px; transition:.2s}
:deep(.v-list-item:hover){background-color:rgba(var(--v-theme-primary),.08)}
.active{background-color:rgba(var(--v-theme-primary),.12)!important; color:rgb(var(--v-theme-primary)); font-weight:600}

/* Panels */
.panel{border-radius:12px!important; margin-bottom:14px; overflow:hidden; transition:.25s}
.panel:hover{box-shadow:0 8px 25px rgba(0,0,0,.08)}
:deep(.v-expansion-panel--active){box-shadow:0 6px 20px rgba(0,0,0,.08)!important}
:deep(.v-expansion-panel-title){min-height:68px; padding:18px 22px; font-size:1.06rem}
:deep(.v-expansion-panel-text__wrapper){padding:0 22px 22px}
.activeTitle{color:rgb(var(--v-theme-primary))}
.answer{line-height:1.7}
.answer :deep(a){color:rgb(var(--v-theme-primary)); text-decoration:none}
.answer :deep(a:hover){text-decoration:underline}

/* Empty */
.empty{background:rgba(0,0,0,.02); border-radius:16px}

/* Responsive */
@media (max-width:960px){
  .hero{padding:32px 16px}
  .hero h1{font-size:2rem!important}
  .hero p{font-size:1.1rem!important}
  :deep(.v-expansion-panel-title){min-height:60px; padding:16px; font-size:1rem}
  :deep(.v-expansion-panel-text__wrapper){padding:0 16px 16px}
}
</style>
