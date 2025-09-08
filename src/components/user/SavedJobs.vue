<template>
  <v-container class="saved-jobs">
    <!-- Header -->
    <section class="mb-6">
      <v-row align="center">
        <v-col cols="12" md="8">
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-2">Saved Jobs</h1>
          <p class="text-h6 text-medium-emphasis">Your curated collection of career opportunities</p>
        </v-col>
        <v-col cols="12" md="4" class="text-md-end">
          <v-btn variant="outlined" color="primary" @click="exportJobs">
            <v-icon start>mdi-download</v-icon> Export Jobs
          </v-btn>
        </v-col>
      </v-row>
    </section>

    <!-- Stats -->
    <section class="mb-6">
      <v-row>
        <v-col v-for="(s,i) in jobStats" :key="i" cols="6" md="3">
          <v-card class="stat-card" elevation="1" rounded="lg" :color="s.active ? 'primary' : ''">
            <v-card-text class="d-flex align-center">
              <v-avatar :color="s.active ? 'white' : s.color" size="48" class="mr-4">
                <v-icon :color="s.active ? 'primary' : 'white'">{{ s.icon }}</v-icon>
              </v-avatar>
              <div>
                <div class="stat-value" :class="{ 'text-white': s.active }">{{ s.value }}</div>
                <div class="stat-label" :class="{ 'text-white': s.active }">{{ s.label }}</div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- Filters -->
    <section class="mb-6">
      <v-card elevation="1" rounded="lg">
        <v-card-text>
          <v-row align="center">
            <v-col cols="12" md="6">
              <v-text-field v-model="searchQuery" variant="outlined" density="comfortable"
                prepend-inner-icon="mdi-magnify" placeholder="Search saved jobs..." hide-details />
            </v-col>
            <v-col cols="12" md="6" class="text-md-end">
              <v-btn-toggle v-model="sortBy" mandatory rounded="lg" class="mr-2">
                <v-btn value="date"><v-icon start>mdi-calendar</v-icon> Date</v-btn>
                <v-btn value="relevance"><v-icon start>mdi-star</v-icon> Relevance</v-btn>
              </v-btn-toggle>
              <v-btn variant="text" color="primary" @click="showFilters=!showFilters">
                <v-icon start>mdi-filter</v-icon> Filters
              </v-btn>
            </v-col>
          </v-row>

          <v-expand-transition>
            <div v-if="showFilters" class="mt-4">
              <v-row>
                <v-col cols="12" md="3">
                  <v-select v-model="filters.status" :items="statusOptions" label="Status" multiple chips clearable variant="outlined"/>
                </v-col>
                <v-col cols="12" md="3">
                  <v-select v-model="filters.location" :items="locationOptions" label="Location" multiple chips clearable variant="outlined"/>
                </v-col>
                <v-col cols="12" md="3">
                  <v-select v-model="filters.salary" :items="salaryOptions" label="Salary" clearable variant="outlined"/>
                </v-col>
                <v-col cols="12" md="3">
                  <v-select v-model="filters.industry" :items="industryOptions" label="Industry" multiple chips clearable variant="outlined"/>
                </v-col>
              </v-row>
              <div class="text-right"><v-btn variant="text" color="primary" @click="clearFilters">Clear All</v-btn></div>
            </div>
          </v-expand-transition>
        </v-card-text>
      </v-card>
    </section>

    <!-- View toggle -->
    <section class="mb-4">
      <v-btn-toggle v-model="viewMode" mandatory rounded="lg">
        <v-btn value="grid"><v-icon start>mdi-view-grid</v-icon> Grid</v-btn>
        <v-btn value="list"><v-icon start>mdi-view-list</v-icon> List</v-btn>
      </v-btn-toggle>
    </section>

    <!-- Content -->
    <section>
      <!-- Grid -->
      <v-row v-if="viewMode==='grid' && filteredJobs.length">
        <v-col v-for="job in paginatedJobs" :key="job.id" cols="12" sm="6" md="4" lg="3">
          <v-card class="job-card" elevation="2" rounded="lg">
            <v-card-text>
              <div class="d-flex align-center mb-4">
                <v-avatar size="48" class="mr-3">
                  <v-img :src="job.companyLogo" :alt="job.company"/>
                </v-avatar>
                <div>
                  <h3 class="text-h6 font-weight-bold text-truncate">{{ job.title }}</h3>
                  <p class="text-body-2 text-medium-emphasis">{{ job.company }}</p>
                </div>
              </div>
              <div class="job-details mb-4">
                <div class="detail-item mb-2"><v-icon size="small" class="mr-2">mdi-map-marker</v-icon><span>{{ job.location }}</span></div>
                <div class="detail-item mb-2"><v-icon size="small" class="mr-2">mdi-cash</v-icon><span>{{ job.salary }}</span></div>
                <div class="detail-item"><v-icon size="small" class="mr-2">mdi-clock</v-icon><span>Saved {{ formatTime(job.savedDate) }}</span></div>
              </div>
              <v-chip :color="getStatusColor(job.status)" size="small" class="mb-4">{{ job.status }}</v-chip>
              <div class="match-score mb-4">
                <div class="d-flex justify-space-between align-center mb-2">
                  <span class="text-caption">Match Score</span>
                  <span class="text-caption font-weight-bold">{{ job.matchScore }}%</span>
                </div>
                <v-progress-linear :model-value="job.matchScore" :color="getMatchColor(job.matchScore)" height="8" rounded/>
              </div>
            </v-card-text>
            <v-card-actions>
              <v-btn color="primary" variant="flat" size="small" :to="`/job/${job.id}`" block>View Job</v-btn>
              <v-btn icon variant="text" color="grey" @click="toggleSaveJob(job)">
                <v-icon>{{ job.saved ? 'mdi-bookmark' : 'mdi-bookmark-outline' }}</v-icon>
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>

      <!-- List -->
      <v-card v-else-if="viewMode==='list' && filteredJobs.length" elevation="1" rounded="lg">
        <v-list lines="two">
          <v-list-item v-for="job in paginatedJobs" :key="job.id" class="job-list-item">
            <template #prepend>
              <v-avatar size="48" class="mr-4">
                <v-img :src="job.companyLogo"/>
              </v-avatar>
            </template>
            <v-list-item-title class="text-h6 font-weight-medium mb-1">{{ job.title }}</v-list-item-title>
            <v-list-item-subtitle class="text-body-1 font-weight-medium mb-2">{{ job.company }}</v-list-item-subtitle>
            <v-list-item-subtitle>
              <div class="job-meta">
                <span class="meta-item"><v-icon size="small">mdi-map-marker</v-icon>{{ job.location }}</span>
                <span class="meta-item"><v-icon size="small">mdi-cash</v-icon>{{ job.salary }}</span>
                <span class="meta-item"><v-icon size="small">mdi-clock</v-icon>Saved {{ formatTime(job.savedDate) }}</span>
              </div>
            </v-list-item-subtitle>
            <template #append>
              <div class="job-actions">
                <div class="text-center mr-4">
                  <div class="text-h6 font-weight-bold" :class="`text-${getMatchColor(job.matchScore)}`">{{ job.matchScore }}%</div>
                  <div class="text-caption">Match</div>
                </div>
                <v-chip :color="getStatusColor(job.status)" size="small" class="mr-4">{{ job.status }}</v-chip>
                <v-btn icon variant="text" color="primary" :to="`/job/${job.id}`"><v-icon>mdi-eye</v-icon></v-btn>
                <v-btn icon variant="text" color="grey" @click="toggleSaveJob(job)">
                  <v-icon>{{ job.saved ? 'mdi-bookmark' : 'mdi-bookmark-outline' }}</v-icon>
                </v-btn>
              </div>
            </template>
          </v-list-item>
        </v-list>
      </v-card>

      <!-- Empty -->
      <v-card v-else class="empty-state text-center py-12" elevation="1" rounded="lg">
        <v-icon size="64" color="grey-lighten-2" class="mb-4">mdi-bookmark-off</v-icon>
        <h3 class="text-h5 font-weight-medium mb-2">No saved jobs found</h3>
        <p class="text-body-1 text-medium-emphasis mb-4">
          {{ hasActiveFilters ? 'Try adjusting your filters or search query' : 'Start saving jobs to build your collection' }}
        </p>
        <v-btn color="primary" :to="{ name: 'JobListing' }"><v-icon start>mdi-briefcase</v-icon> Browse Jobs</v-btn>
        <v-btn v-if="hasActiveFilters" variant="text" color="primary" class="ml-2" @click="clearFilters">Clear Filters</v-btn>
      </v-card>
    </section>

    <!-- Pagination -->
    <section v-if="filteredJobs.length > itemsPerPage" class="text-center mt-8">
      <v-pagination
        v-model="currentPage"
        :length="totalPages"
        :total-visible="7"
        rounded
        @update:model-value="scrollToTop"
      ></v-pagination>
    </section>

    <!-- Footer CTA -->
    <section class="mt-8">
      <v-card color="primary" class="py-4" rounded="lg">
        <v-card-text class="text-center">
          <h3 class="text-h5 font-weight-bold text-white mb-2">Ready to take the next step?</h3>
          <p class="text-body-1 text-white mb-4">Your dream job is waiting - make your move</p>
          <div class="action-buttons">
            <v-btn color="white" variant="flat" class="mr-4" :to="{ name: 'AIJobMatch' }"><v-icon start>mdi-robot</v-icon> Get Recommendations</v-btn>
            <v-btn color="white" variant="outlined" :to="{ name: 'CVBuilder' }"><v-icon start>mdi-file-document</v-icon> Update CV</v-btn>
          </div>
        </v-card-text>
      </v-card>
    </section>

    <!-- Snackbar -->
    <v-snackbar v-model="showSnackbar" :color="snackbarColor" :timeout="3000">
      {{ snackbarMessage }}
      <template #actions><v-btn variant="text" @click="showSnackbar=false">Close</v-btn></template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

/* State */
const searchQuery = ref('')
const sortBy = ref('date')
const viewMode = ref('grid')
const showFilters = ref(false)
const showSnackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')
const currentPage = ref(1)
const itemsPerPage = ref(12)

/* Filters */
const filters = ref({ 
  status: [], 
  location: [], 
  salary: null, 
  industry: [] 
})

/* Stats */
const jobStats = ref([
  { icon:'mdi-bookmark', label:'Total Saved', value:'0', color:'primary', active:true },
  { icon:'mdi-send', label:'Applications', value:'0', color:'secondary', active:false },
  { icon:'mdi-eye', label:'Being Reviewed', value:'0', color:'info', active:false },
  { icon:'mdi-calendar', label:'Interviews', value:'0', color:'success', active:false }
])

/* Options */
const statusOptions = ['Saved','Applied','Interviewing','Offer','Rejected','Expired']
const locationOptions = ['Remote','Hybrid','New York, NY','San Francisco, CA','Austin, TX','Chicago, IL', 'Seattle, WA', 'Boston, MA']
const salaryOptions = ['$50k - $75k','$75k - $100k','$100k - $125k','$125k - $150k','$150k+']
const industryOptions = [
  "Software Development", "Artificial Intelligence & Machine Learning", "Cybersecurity", 
  "Data Science", "Cloud Computing", "Game Development", "Blockchain & Web3", 
  "Systems & Hardware", "UI/UX & Product", "Education", "Health Care", 
  "Agriculture – Crop Production", "Utilities – Electricity Generation", 
  "Construction – Civil Engineering", "Transportation – Rail", 
  "Information – Broadcasting", "Financial Services – Investment Banking", 
  "Professional Services – Legal", "Arts – Performing", "ICT – Network Administration", 
  "Clean Energy – Wind Energy", "Fashion Design & Retail"
]

/* Mock data generation */
const generateSavedJobs = () => {
  const locations = ['San Francisco, CA', 'New York, NY', 'Remote', 'Austin, TX', 'Chicago, IL', 'Seattle, WA', 'Boston, MA', 'Hybrid']
  const statuses = ['Saved', 'Applied', 'Interviewing', 'Offer', 'Rejected']
  const industries = industryOptions
  
  // Base jobs from your JobListingPage
  const baseJobs = [
    { id:1, title:'Frontend Developer', company:'TechCorp', category:'Software Development', description:'Work on building beautiful and responsive interfaces.' },
    { id:2, title:'Backend Engineer', company:'ServerStack', category:'Software Development', description:'Develop robust server-side applications and APIs.' },
    { id:3, title:'AI Researcher', company:'BrainAI', category:'Artificial Intelligence & Machine Learning', description:'Push the boundaries of AGI and contribute to breakthrough research.' },
    { id:4, title:'ML Engineer', company:'DataMind', category:'Artificial Intelligence & Machine Learning', description:'Build and deploy machine learning models at scale.' },
    { id:5, title:'Security Analyst', company:'CyberShield', category:'Cybersecurity', description:'Monitor and protect systems from security threats.' },
    { id:6, title:'Ethical Hacker', company:'SecureNet', category:'Cybersecurity', description:'Identify vulnerabilities through penetration testing.' },
    { id:7, title:'Data Scientist', company:'InsightCorp', category:'Data Science', description:'Extract insights from complex datasets using statistical methods.' },
    { id:8, title:'BI Analyst', company:'AnalyticsPro', category:'Data Science', description:'Create dashboards and reports for business intelligence.' },
    { id:9, title:'Cloud Architect', company:'CloudBuilders', category:'Cloud Computing', description:'Design and implement cloud infrastructure solutions.' },
    { id:10, title:'DevOps Engineer', company:'InfraTech', category:'Cloud Computing', description:'Automate deployment and operations processes.' },
    { id:11, title:'Game Designer', company:'PlayStudios', category:'Game Development', description:'Create engaging gameplay mechanics and narratives.' },
    { id:12, title:'Unity Developer', company:'GameForge', category:'Game Development', description:'Develop interactive games using Unity engine.' },
    { id:13, title:'Blockchain Developer', company:'Chainworks', category:'Blockchain & Web3', description:'Develop smart contracts and Web3 applications.' },
    { id:14, title:'Web3 Product Manager', company:'DecentraLabs', category:'Blockchain & Web3', description:'Lead development of decentralized applications.' },
    { id:15, title:'Embedded Systems Engineer', company:'HardwareTech', category:'Systems & Hardware', description:'Develop firmware for IoT devices.' },
    { id:16, title:'Network Engineer', company:'ConnectPro', category:'Systems & Hardware', description:'Design and maintain enterprise network infrastructure.' },
    { id:17, title:'UX Designer', company:'DesignHub', category:'UI/UX & Product', description:'Create intuitive user experiences for digital products.' },
    { id:18, title:'Product Manager', company:'ProductCraft', category:'UI/UX & Product', description:'Define product vision and lead development teams.' },
    { id:19, title:'EdTech Developer', company:'LearnSphere', category:'Education', description:'Build educational platforms and learning tools.' },
    { id:20, title:'Curriculum Designer', company:'EduInnovate', category:'Education', description:'Develop STEM education programs for schools.' },
    { id:21, title:'Health Informatics Specialist', company:'MedData', category:'Health Care', description:'Manage healthcare data systems and analytics.' },
    { id:22, title:'Biomedical Engineer', company:'BioTech Solutions', category:'Health Care', description:'Develop medical devices and diagnostic equipment.' },
    { id:23, title:'Crop Scientist', company:'AgroGrow', category:'Agriculture – Crop Production', description:'Innovate in sustainable farming and smart agriculture.' },
    { id:24, title:'Agricultural Data Analyst', company:'FarmIntel', category:'Agriculture – Crop Production', description:'Analyze crop data to optimize farming practices.' },
    { id:25, title:'Energy Systems Engineer', company:'PowerGrid', category:'Utilities – Electricity Generation', description:'Design and optimize power generation systems.' },
    { id:26, title:'Renewable Energy Specialist', company:'EcoPower', category:'Utilities – Electricity Generation', description:'Implement solar and wind energy solutions.' },
    { id:27, title:'Structural Engineer', company:'BuildRight', category:'Construction – Civil Engineering', description:'Design and oversee construction of infrastructure projects.' },
    { id:28, title:'Construction Project Manager', company:'UrbanDevelopers', category:'Construction – Civil Engineering', description:'Manage large-scale construction projects from planning to completion.' },
    { id:29, title:'Rail Systems Engineer', company:'TransitSolutions', category:'Transportation – Rail', description:'Design and maintain rail transportation systems.' },
    { id:30, title:'Logistics Coordinator', company:'CargoFlow', category:'Transportation – Rail', description:'Optimize freight and passenger rail operations.' },
    { id:31, title:'Broadcast Engineer', company:'MediaWorks', category:'Information – Broadcasting', description:'Maintain and operate broadcast equipment for live events.' },
    { id:32, title:'Content Producer', company:'NewsNetwork', category:'Information – Broadcasting', description:'Create and manage digital content for news platforms.' },
    { id:33, title:'Investment Analyst', company:'CapitalGrowth', category:'Financial Services – Investment Banking', description:'Analyze financial markets and investment opportunities.' },
    { id:34, title:'Wealth Manager', company:'EliteFinance', category:'Financial Services – Investment Banking', description:'Provide financial planning services to high-net-worth clients.' },
    { id:35, title:'Corporate Lawyer', company:'LegalEdge', category:'Professional Services – Legal', description:'Advise businesses on legal compliance and contracts.' },
    { id:36, title:'IP Specialist', company:'InnovateLegal', category:'Professional Services – Legal', description:'Manage intellectual property portfolios for tech companies.' },
    { id:37, title:'Theater Director', company:'StageCraft', category:'Arts – Performing', description:'Direct and produce live theatrical performances.' },
    { id:38, title:'Creative Producer', company:'ArtVenture', category:'Arts – Performing', description:'Develop and manage arts programs and events.' },
    { id:39, title:'Network Administrator', company:'NetSecure', category:'ICT – Network Administration', description:'Manage and secure corporate network infrastructure.' },
    { id:40, title:'Systems Administrator', company:'ITInfra', category:'ICT – Network Administration', description:'Maintain server infrastructure and cloud services.' },
    { id:41, title:'Wind Energy Technician', company:'CleanFuture', category:'Clean Energy – Wind Energy', description:'Maintain and monitor wind turbines for maximum efficiency.' },
    { id:42, title:'Solar Project Manager', company:'SunPower', category:'Clean Energy – Wind Energy', description:'Oversee installation of commercial solar energy systems.' },
    { id:43, title:'Fashion Designer', company:'StyleHouse', category:'Fashion Design & Retail', description:'Design stylish collections and define trends in modern fashion.' },
    { id:44, title:'Retail Merchandiser', company:'FashionHub', category:'Fashion Design & Retail', description:'Plan and execute product displays for fashion retailers.' }
  ]

  // Enhance base jobs with additional properties for the saved jobs view
  return baseJobs.map(job => {
    const randomLocation = locations[Math.floor(Math.random() * locations.length)]
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
    const randomMatchScore = Math.floor(Math.random() * 41) + 60 // 60-100%
    const daysAgo = Math.floor(Math.random() * 30) // 0-30 days ago
    
    return {
      ...job,
      companyLogo: `https://via.placeholder.com/48/${getRandomColor()}/FFFFFF?text=${job.company.substring(0,2)}`,
      location: randomLocation,
      salary: getSalaryForJob(job.title),
      matchScore: randomMatchScore,
      savedDate: new Date(Date.now() - daysAgo * 864e5),
      status: randomStatus,
      saved: true,
      industry: job.category
    }
  })
}

// Helper functions
const getRandomColor = () => {
  const colors = ['3F51B5', '4CAF50', 'FF9800', '9C27B0', 'E91E63', '00BCD4', '795548', '607D8B']
  return colors[Math.floor(Math.random() * colors.length)]
}

const getSalaryForJob = (title) => {
  if (title.includes('Senior') || title.includes('Lead') || title.includes('Director')) {
    return '$125k - $180k'
  } else if (title.includes('Junior') || title.includes('Entry')) {
    return '$60k - $90k'
  } else {
    const options = ['$75k - $100k', '$100k - $125k', '$125k - $150k']
    return options[Math.floor(Math.random() * options.length)]
  }
}

const savedJobs = ref(generateSavedJobs())

/* Computed */
const filteredJobs = computed(() => {
  let list = savedJobs.value.filter(j => j.saved)

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(j => 
      j.title.toLowerCase().includes(q) || 
      j.company.toLowerCase().includes(q) ||
      j.location.toLowerCase().includes(q)
    )
  }
  
  if (filters.value.status.length) {
    list = list.filter(j => filters.value.status.includes(j.status))
  }
  
  if (filters.value.location.length) {
    list = list.filter(j => filters.value.location.some(l => j.location.includes(l)))
  }
  
  if (filters.value.salary) {
    list = list.filter(j => j.salary === filters.value.salary)
  }
  
  if (filters.value.industry.length) {
    list = list.filter(j => filters.value.industry.includes(j.industry))
  }

  // Sort based on selected option
  list.sort((a, b) => {
    if (sortBy.value === 'date') {
      return new Date(b.savedDate) - new Date(a.savedDate)
    } else { // relevance
      return b.matchScore - a.matchScore
    }
  })

  return list
})

const paginatedJobs = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredJobs.value.slice(start, end)
})

const totalPages = computed(() => Math.ceil(filteredJobs.value.length / itemsPerPage.value))

const hasActiveFilters = computed(() => 
  !!searchQuery.value || 
  filters.value.status.length > 0 || 
  filters.value.location.length > 0 || 
  !!filters.value.salary || 
  filters.value.industry.length > 0
)

/* Helpers */
const formatTime = (d) => {
  const days = Math.floor((Date.now() - new Date(d)) / 864e5)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days/7)} weeks ago`
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const getStatusColor = (s) => ({
  Saved: 'primary',
  Applied: 'info',
  Interviewing: 'warning',
  Offer: 'success',
  Rejected: 'error',
  Expired: 'grey'
})[s] || 'grey'

const getMatchColor = (n) => n >= 90 ? 'success' : n >= 75 ? 'info' : n >= 60 ? 'warning' : 'error'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/* Actions */
const toggleSaveJob = (job) => {
  job.saved = !job.saved
  snackbarMessage.value = job.saved ? 'Job saved to your collection' : 'Job removed from saved'
  snackbarColor.value = job.saved ? 'success' : 'info'
  showSnackbar.value = true
  updateStats()
}

const clearFilters = () => { 
  searchQuery.value = ''
  filters.value = { status: [], location: [], salary: null, industry: [] }
  currentPage.value = 1
}

const exportJobs = () => { 
  showSnackbar.value = true
  snackbarMessage.value = 'Preparing your job export...'
  snackbarColor.value = 'info'
}

const updateStats = () => {
  const total = savedJobs.value.filter(j => j.saved).length
  const applied = savedJobs.value.filter(j => j.saved && j.status === 'Applied').length
  const interviewing = savedJobs.value.filter(j => j.saved && j.status === 'Interviewing').length
  const offers = savedJobs.value.filter(j => j.saved && j.status === 'Offer').length
  
  jobStats.value[0].value = String(total)
  jobStats.value[1].value = String(applied)
  jobStats.value[2].value = String(interviewing)
  jobStats.value[3].value = String(offers)
}

/* Init */
onMounted(updateStats)
</script>

<style scoped>
.saved-jobs {
  padding: 24px 0 48px;
}
.stat-card {
  transition: .3s;
  cursor: pointer;
}
.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,.15)!important;
}
.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
}
.stat-label {
  font-size: .9rem;
  opacity: .8;
  text-transform: uppercase;
  letter-spacing: .5px;
}
.job-card {
  transition: .3s;
  height: 100%;
}
.job-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,.15)!important;
}
.job-details {
  border-left: 3px solid rgb(var(--v-theme-primary));
  padding-left: 12px;
}
.detail-item {
  display: flex;
  align-items: center;
}
.match-score {
  background: rgba(0,0,0,.03);
  padding: 12px;
  border-radius: 8px;
}
.job-list-item {
  transition: .3s;
  border-bottom: 1px solid rgba(0,0,0,.1);
}
.job-list-item:hover {
  background: rgba(0,0,0,.02);
}
.job-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}
.job-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.empty-state {
  background: rgba(0,0,0,.02);
}
.action-buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 960px) {
  .job-meta {
    flex-direction: column;
    gap: 8px;
  }
  .job-actions {
    flex-direction: column;
    align-items: flex-end;
  }
}

@media (max-width: 600px) {
  .text-md-end {
    text-align: left !important;
    margin-top: 16px;
  }
  .action-buttons {
    flex-direction: column;
  }
  .action-buttons .v-btn {
    width: 100%;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.job-card, .job-list-item {
  animation: fadeInUp .6s ease;
}

:deep(.v-progress-linear__determinate) {
  transition: width .5s ease;
}
.v-chip {
  transition: .3s;
}
.v-chip:hover {
  transform: translateY(-1px);
}
</style>
