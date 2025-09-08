<template>
  <v-container class="dashboard">
    <!-- Welcome -->
    <section class="mb-6">
      <v-row align="center">
        <v-col cols="12" md="8">
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-2">Welcome back, {{ userName }}! 👋</h1>
          <p class="text-h6 text-medium-emphasis">{{ greeting }}, ready to advance your career today?</p>
        </v-col>
        <v-col cols="12" md="4" class="text-md-end">
          <v-btn color="primary" rounded="lg" @click="quickAction"><v-icon start>mdi-rocket</v-icon>Quick Job Search</v-btn>
        </v-col>
      </v-row>
    </section>

    <!-- Stats -->
    <section class="mb-8">
      <v-row>
        <v-col v-for="(s,i) in quickStats" :key="i" cols="6" md="3">
          <v-card class="stat-card" elevation="2" rounded="lg">
            <v-card-text class="d-flex align-center">
              <v-avatar :color="s.color" size="48" class="mr-4"><v-icon color="white">{{ s.icon }}</v-icon></v-avatar>
              <div><div class="stat-value">{{ s.value }}</div><div class="stat-label">{{ s.label }}</div></div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <v-row>
      <!-- LEFT -->
      <v-col cols="12" lg="8">
        <!-- Job Matches -->
        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-title class="text-h5 font-weight-bold">
            <v-icon color="primary" class="mr-2">mdi-briefcase</v-icon> Recent Job Matches
            <v-spacer/>
            <v-btn variant="text" color="primary" :to="{name:'AIJobMatch'}">View All<v-icon end>mdi-arrow-right</v-icon></v-btn>
          </v-card-title>
          <v-card-text>
            <v-tabs v-model="jobMatchTab" grow>
              <v-tab value="top">Top Matches</v-tab>
              <v-tab value="recent">Recent</v-tab>
              <v-tab value="saved">Saved</v-tab>
            </v-tabs>
            
            <v-window v-model="jobMatchTab" class="mt-4">
              <v-window-item value="top">
                <v-list lines="two">
                  <v-list-item v-for="(j,i) in topJobMatches" :key="i" :prepend-avatar="getAvatar(j.company)" :title="j.title" :subtitle="j.company">
                    <template #append>
                      <div class="text-right">
                        <div class="text-caption text-medium-emphasis">{{ j.location }}</div>
                        <div class="text-caption font-weight-medium" :class="`text-${j.matchColor}`">{{ j.matchScore }}% Match</div>
                      </div>
                    </template>
                  </v-list-item>
                </v-list>
              </v-window-item>
              
              <v-window-item value="recent">
                <v-list lines="two">
                  <v-list-item v-for="(j,i) in recentJobMatches" :key="i" :prepend-avatar="getAvatar(j.company)" :title="j.title" :subtitle="j.company">
                    <template #append>
                      <div class="text-right">
                        <div class="text-caption text-medium-emphasis">{{ j.location }}</div>
                        <div class="text-caption">{{ formatTime(j.postedDate) }}</div>
                      </div>
                    </template>
                  </v-list-item>
                </v-list>
              </v-window-item>
              
              <v-window-item value="saved">
                <v-list lines="two">
                  <v-list-item v-for="(j,i) in savedJobMatches" :key="i" :prepend-avatar="getAvatar(j.company)" :title="j.title" :subtitle="j.company">
                    <template #append>
                      <div class="text-right">
                        <div class="text-caption text-medium-emphasis">{{ j.location }}</div>
                        <div class="text-caption">Saved {{ formatTime(j.savedDate) }}</div>
                      </div>
                    </template>
                  </v-list-item>
                </v-list>
              </v-window-item>
            </v-window>
            
            <div class="text-center mt-4" v-if="jobMatchTab === 'top' && topJobMatches.length === 0">
              <v-icon size="48" color="grey-lighten-2" class="mb-2">mdi-briefcase-off</v-icon>
              <p class="text-body-1 text-medium-emphasis">No job matches yet</p>
              <v-btn color="primary" variant="outlined" :to="{name:'AIJobMatch'}">Find Matches</v-btn>
            </div>
          </v-card-text>
        </v-card>

        <!-- Learning + Events -->
        <v-row>
          <v-col cols="12" md="6">
            <v-card class="h-100" elevation="2" rounded="lg">
              <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-school</v-icon>Learning Progress</v-card-title>
              <v-card-text>
                <div v-for="(c,i) in learningProgress" :key="i" class="mb-4">
                  <div class="d-flex justify-space-between mb-1"><span class="text-body-2 font-weight-medium">{{ c.title }}</span><span class="text-caption">{{ c.progress }}%</span></div>
                  <v-progress-linear :model-value="c.progress" :color="c.color" height="8" rounded />
                </div>
                <v-btn color="primary" variant="outlined" block :to="{name:'SkillBuilder'}">Continue Learning</v-btn>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card class="h-100" elevation="2" rounded="lg">
              <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-calendar</v-icon>Upcoming Events</v-card-title>
              <v-card-text>
                <v-list lines="two">
                  <v-list-item v-for="(e,i) in upcomingEvents" :key="i" :prepend-icon="e.icon" :title="e.title" :subtitle="e.time">
                    <template #append><v-btn icon variant="text" size="small" color="primary"><v-icon>mdi-calendar-plus</v-icon></v-btn></template>
                  </v-list-item>
                </v-list>
                <v-btn color="primary" variant="outlined" block :to="{name:'Events'}">View All Events</v-btn>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>

      <!-- RIGHT -->
      <v-col cols="12" lg="4">
        <!-- Profile Strength -->
        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-account</v-icon>Profile Strength</v-card-title>
          <v-card-text>
            <div class="text-center mb-4">
              <v-progress-circular :model-value="profileCompletion" :size="120" :width="12" color="primary"><span class="text-h6">{{ profileCompletion }}%</span></v-progress-circular>
            </div>
            <v-list lines="two">
              <v-list-item v-for="(it,i) in profileItems" :key="i" :prepend-icon="it.completed?'mdi-check-circle':'mdi-circle-outline'" :title="it.title" :class="it.completed && 'text-medium-emphasis'">
                <template #append>
                  <v-btn v-if="!it.completed" icon variant="text" size="small" color="primary" @click="complete(it)"><v-icon>mdi-plus</v-icon></v-btn>
                </template>
              </v-list-item>
            </v-list>
            <v-btn color="primary" block :to="{name:'Profile'}">Complete Profile</v-btn>
          </v-card-text>
        </v-card>

        <!-- Quick Actions -->
        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-lightning-bolt</v-icon>Quick Actions</v-card-title>
          <v-card-text>
            <v-row>
              <v-col v-for="(a,i) in quickActions" :key="i" cols="6" class="text-center">
                <v-btn :color="a.color" variant="flat" :icon="a.icon" size="large" class="mb-2 action-btn" :to="a.route" />
                <div class="text-caption font-weight-medium">{{ a.title }}</div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Recent Activity -->
        <v-card elevation="2" rounded="lg">
          <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-history</v-icon>Recent Activity</v-card-title>
          <v-card-text>
            <v-timeline align="start" density="compact">
              <v-timeline-item v-for="(r,i) in recentActivity" :key="i" :dot-color="r.color" size="small">
                <div class="text-caption text-medium-emphasis mb-1">{{ r.time }}</div>
                <div class="text-body-2">{{ r.message }}</div>
              </v-timeline-item>
            </v-timeline>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Mentor CTA -->
    <section class="mt-8">
      <v-card color="primary" class="py-6" rounded="lg">
        <v-row align="center">
          <v-col cols="12" md="8">
            <h2 class="text-h4 font-weight-bold text-white mb-2">Connect with a Mentor</h2>
            <p class="text-h6 text-white">Get personalized guidance from industry experts</p>
          </v-col>
          <v-col cols="12" md="4" class="text-center">
            <v-btn color="white" size="large" rounded="lg" :to="{name:'Mentorship'}">Find a Mentor <v-icon end>mdi-account-group</v-icon></v-btn>
          </v-col>
        </v-row>
      </v-card>
    </section>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const userName = ref('Alex')
const profileCompletion = ref(75)
const jobMatchTab = ref('top')

// Generate all 44 jobs from your JobListingPage
const generateAllJobs = () => {
  const locations = ['San Francisco, CA', 'New York, NY', 'Remote', 'Austin, TX', 'Chicago, IL', 'Seattle, WA', 'Boston, MA', 'Hybrid']
  const industries = [
    "Software Development", "Artificial Intelligence & Machine Learning", "Cybersecurity", 
    "Data Science", "Cloud Computing", "Game Development", "Blockchain & Web3", 
    "Systems & Hardware", "UI/UX & Product", "Education", "Health Care", 
    "Agriculture – Crop Production", "Utilities – Electricity Generation", 
    "Construction – Civil Engineering", "Transportation – Rail", 
    "Information – Broadcasting", "Financial Services – Investment Banking", 
    "Professional Services – Legal", "Arts – Performing", "ICT – Network Administration", 
    "Clean Energy – Wind Energy", "Fashion Design & Retail"
  ]
  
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

  // Enhance base jobs with additional properties for the dashboard
  return baseJobs.map(job => {
    const randomLocation = locations[Math.floor(Math.random() * locations.length)]
    const randomMatchScore = Math.floor(Math.random() * 41) + 60 // 60-100%
    const daysAgoPosted = Math.floor(Math.random() * 14) // 0-14 days ago
    const daysAgoSaved = Math.floor(Math.random() * 30) // 0-30 days ago
    const isSaved = Math.random() > 0.5 // 50% chance of being saved
    
    return {
      ...job,
      location: randomLocation,
      matchScore: randomMatchScore,
      matchColor: getMatchColor(randomMatchScore),
      postedDate: new Date(Date.now() - daysAgoPosted * 864e5),
      savedDate: isSaved ? new Date(Date.now() - daysAgoSaved * 864e5) : null,
      saved: isSaved
    }
  })
}

const allJobs = ref(generateAllJobs())

const quickStats = ref([
  { icon:'mdi-briefcase', label:'Job Matches', value:'24', color:'primary' },
  { icon:'mdi-eye', label:'Profile Views', value:'18', color:'secondary' },
  { icon:'mdi-bookmark', label:'Saved Jobs', value:'12', color:'success' },
  { icon:'mdi-calendar', label:'Upcoming Interviews', value:'2', color:'warning' }
])

const topJobMatches = computed(() => {
  return allJobs.value
    .filter(job => job.matchScore >= 80)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5)
})

const recentJobMatches = computed(() => {
  return [...allJobs.value]
    .sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
    .slice(0, 5)
})

const savedJobMatches = computed(() => {
  return allJobs.value
    .filter(job => job.saved)
    .sort((a, b) => new Date(b.savedDate) - new Date(a.savedDate))
    .slice(0, 5)
})

const learningProgress = [
  { title:'Advanced React Patterns', progress:85, color:'primary' },
  { title:'Data Visualization', progress:60, color:'secondary' },
  { title:'Leadership Skills', progress:45, color:'success' }
]

const upcomingEvents = [
  { icon:'mdi-video', title:'Technical Interview Prep', time:'Tomorrow, 2:00 PM' },
  { icon:'mdi-account-group', title:'Networking Event', time:'Feb 15, 6:00 PM' },
  { icon:'mdi-school', title:'Web Development Workshop', time:'Feb 18, 10:00 AM' }
]

const profileItems = ref([
  { title:'Profile Photo', completed:true },
  { title:'Work Experience', completed:true },
  { title:'Education', completed:true },
  { title:'Skills', completed:true },
  { title:'Portfolio', completed:false },
  { title:'References', completed:false }
])

const quickActions = [
  { icon:'mdi-file-document', title:'CV Builder', color:'primary', route:{name:'CVBuilder'} },
  { icon:'mdi-robot', title:'AI Match', color:'secondary', route:{name:'AIJobMatch'} },
  { icon:'mdi-tools', title:'Skills', color:'success', route:{name:'SkillBuilder'} },
  { icon:'mdi-help-circle', title:'Quiz', color:'info', route:{name:'Quiz'} }
]

const recentActivity = ref([
  { message:'Updated your profile skills', time:'2 hours ago', color:'primary' },
  { message:'Applied for Senior Developer at TechCorp', time:'1 day ago', color:'secondary' },
  { message:'Completed React Fundamentals course', time:'2 days ago', color:'success' },
  { message:'Connected with mentor Sarah Johnson', time:'3 days ago', color:'warning' }
])

const greeting = computed(() => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
})

const getAvatar = (company) => {
  const colors = ['3F51B5', '4CAF50', 'FF9800', '9C27B0', 'E91E63', '00BCD4']
  const color = colors[company.length % colors.length]
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(company)}&background=${color}&color=fff&size=64`
}

const getMatchColor = (n) => n >= 90 ? 'success' : n >= 75 ? 'info' : n >= 60 ? 'warning' : 'error'

const formatTime = (d) => {
  if (!d) return 'N/A'
  const days = Math.floor((Date.now() - new Date(d)) / 864e5)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days/7)} weeks ago`
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const toast = (msg, kind='info') => {
  const t = (globalThis?.$toast) || (window?.$nuxt?.$toast) || (window?.app?.$toast)
  t ? t[kind](msg) : console.log(`[${kind}]`, msg)
}

const quickAction = () => { toast('Starting quick job search...', 'info'); router.push({name:'JobListing'}) }

const complete = (item) => {
  item.completed = true
  profileCompletion.value = Math.min(100, profileCompletion.value + 5)
  toast(`Completed: ${item.title}`, 'success')
  recentActivity.value.unshift({ message:`Completed ${item.title.toLowerCase()}`, time:'Just now', color:'success' })
  recentActivity.value = recentActivity.value.slice(0, 4)
}

// Update stats based on actual data
onMounted(() => {
  quickStats.value[0].value = String(allJobs.value.filter(j => j.matchScore >= 70).length)
  quickStats.value[2].value = String(allJobs.value.filter(j => j.saved).length)
})
</script>

<style scoped>
.dashboard{padding:24px 0 48px}
.stat-card{transition:.25s}
.stat-card:hover{transform:translateY(-2px)}
.stat-value{font-size:1.6rem;font-weight:700;color:rgb(var(--v-theme-primary))}
.stat-label{font-size:.9rem;color:rgba(0,0,0,.7);text-transform:uppercase;letter-spacing:.5px}
.action-btn{width:56px;height:56px}
.h-100{height:100%}
.v-card{transition:box-shadow .25s, transform .25s}
.v-card:hover{box-shadow:0 8px 25px rgba(0,0,0,.12)!important}
@media (max-width:960px){.stat-value{font-size:1.4rem}}
@media (max-width:600px){.text-md-end{text-align:left!important}.action-btn{width:48px;height:48px}}
</style>
