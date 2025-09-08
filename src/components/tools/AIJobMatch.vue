<template>
  <div class="ai-job-match">
    <header class="match-header">
      <h1>AI Job Match</h1>
      <p>Find your perfect career match with our intelligent matching system</p>
    </header>

    <section class="match-container">
      <!-- Filters -->
      <aside class="panel">
        <h2>Your Skills & Preferences</h2>

        <div class="field">
          <label>Select your skills:</label>
          <div class="chips">
            <button
              v-for="s in AVAILABLE_SKILLS"
              :key="s"
              :class="['chip', {selected: selectedSkills.includes(s)}]"
              @click="toggleSkill(s)"
              type="button"
            >{{ s }}</button>
          </div>
        </div>

        <div class="field">
          <label>Experience Level:</label>
          <select v-model="experienceLevel" class="select">
            <option value="">Any</option>
            <option v-for="lvl in LEVELS" :key="lvl" :value="lvl">{{ lvl }}</option>
          </select>
        </div>

        <div class="field">
          <label>Preferred Category:</label>
          <select v-model="preferredCategory" class="select">
            <option value="">All Categories</option>
            <option v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>

        <button class="btn" @click="findMatches">
          Find My Matches <span aria-hidden="true">→</span>
        </button>
      </aside>

      <!-- Results -->
      <main class="panel">
        <div class="results-head">
          <h2>Your Job Matches</h2>
          <label class="sort">
            <span>Sort by:</span>
            <select v-model="sortBy" class="select small">
              <option value="matchScore">Best Match</option>
              <option value="category">Category</option>
              <option value="title">Job Title</option>
            </select>
          </label>
        </div>

        <div v-if="sortedMatches.length" class="list">
          <article
            v-for="j in sortedMatches"
            :key="j.id"
            :class="['card', `match-${getMatchLevel(j.matchScore)}`]"
          >
            <div class="badge">
              <div class="ring">{{ Math.round(j.matchScore * 100) }}%</div>
              <small>Match</small>
            </div>

            <div class="body">
              <h3>{{ j.title }}</h3>
              <p class="company">{{ j.company }}</p>
              <p class="muted">{{ j.category }}</p>
              <p class="desc">{{ j.description }}</p>

              <div v-if="j.matchedSkills?.length" class="skills">
                <strong>Matched Skills:</strong>
                <div class="tags">
                  <span v-for="ms in j.matchedSkills" :key="ms" class="tag">{{ ms }}</span>
                </div>
              </div>

              <div class="actions">
                <router-link :to="`/job/${j.id}`" class="btn primary">View Details</router-link>
                <button class="btn ghost" type="button">Save Job</button>
              </div>
            </div>
          </article>
        </div>

        <div v-else class="empty">
          <div class="icon" aria-hidden="true">🔍</div>
          <h3>No matches yet</h3>
          <p>Select your skills and preferences to find your ideal job matches</p>
        </div>
      </main>
    </section>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'

// ——— Constants (kept outside setup to shorten component body) ———
const LEVELS = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive']

const AVAILABLE_SKILLS = [
  'JavaScript','Python','Java','React','Vue','Angular','Node.js','Machine Learning','Data Analysis','UI/UX Design',
  'Cloud Computing','Cybersecurity','DevOps','AWS','Azure','Docker','Kubernetes','TensorFlow','PyTorch','SQL','NoSQL',
  'Agile','Scrum','Project Management','Network Security','Blockchain','Smart Contracts','Embedded Systems','Game Development',
  'Unity','Unreal Engine','Bioinformatics','Healthcare IT','Renewable Energy','Structural Engineering','Logistics','Broadcasting',
  'Financial Analysis','Legal Compliance','Performing Arts','Network Administration','Fashion Design','Curriculum Development','Agriculture Technology'
]

// Categories displayed in the filter; you can also derive from JOBS if you prefer.
const CATEGORIES = [
  'Software Development','Artificial Intelligence & Machine Learning','Cybersecurity','Data Science','Cloud Computing',
  'Game Development','Blockchain & Web3','Systems & Hardware','UI/UX & Product','Education','Health Care',
  'Agriculture – Crop Production','Utilities – Electricity Generation','Construction – Civil Engineering','Transportation – Rail',
  'Information – Broadcasting','Financial Services – Investment Banking','Professional Services – Legal','Arts – Performing',
  'ICT – Network Administration','Clean Energy – Wind Energy','Fashion Design & Retail'
]

// 44 seeded jobs (compact one-liners to save space)
const JOBS = [
  {id:1,title:'Frontend Developer',company:'TechCorp',category:'Software Development',description:'Build beautiful, responsive interfaces.',skills:['JavaScript','React','Vue','UI/UX Design']},
  {id:2,title:'Backend Engineer',company:'ServerStack',category:'Software Development',description:'Develop robust APIs and services.',skills:['Python','Java','Node.js','SQL']},
  {id:3,title:'AI Researcher',company:'BrainAI',category:'Artificial Intelligence & Machine Learning',description:'Push AGI frontiers via research.',skills:['Machine Learning','Python','TensorFlow','PyTorch']},
  {id:4,title:'ML Engineer',company:'DataMind',category:'Artificial Intelligence & Machine Learning',description:'Deploy ML models at scale.',skills:['Machine Learning','Python','AWS','Docker']},
  {id:5,title:'Security Analyst',company:'CyberShield',category:'Cybersecurity',description:'Monitor and protect systems.',skills:['Cybersecurity','Network Security','Python']},
  {id:6,title:'Ethical Hacker',company:'SecureNet',category:'Cybersecurity',description:'Find vulnerabilities via pentests.',skills:['Cybersecurity','Network Security','Python','JavaScript']},
  {id:7,title:'Data Scientist',company:'InsightCorp',category:'Data Science',description:'Extract insights from data.',skills:['Data Analysis','Python','SQL','Machine Learning']},
  {id:8,title:'BI Analyst',company:'AnalyticsPro',category:'Data Science',description:'Build BI dashboards and reports.',skills:['Data Analysis','SQL','NoSQL','JavaScript']},
  {id:9,title:'Cloud Architect',company:'CloudBuilders',category:'Cloud Computing',description:'Design cloud architectures.',skills:['Cloud Computing','AWS','Azure','DevOps']},
  {id:10,title:'DevOps Engineer',company:'InfraTech',category:'Cloud Computing',description:'Automate CI/CD & ops.',skills:['DevOps','Docker','Kubernetes','AWS']},
  {id:11,title:'Game Designer',company:'PlayStudios',category:'Game Development',description:'Design mechanics & narrative.',skills:['Game Development','Unity','UI/UX Design']},
  {id:12,title:'Unity Developer',company:'GameForge',category:'Game Development',description:'Ship games in Unity.',skills:['Game Development','Unity','C#','3D Modeling']},
  {id:13,title:'Blockchain Developer',company:'Chainworks',category:'Blockchain & Web3',description:'Build smart contracts & dApps.',skills:['Blockchain','Smart Contracts','JavaScript','Python']},
  {id:14,title:'Web3 Product Manager',company:'DecentraLabs',category:'Blockchain & Web3',description:'Lead decentralized products.',skills:['Blockchain','Project Management','Smart Contracts']},
  {id:15,title:'Embedded Systems Engineer',company:'HardwareTech',category:'Systems & Hardware',description:'Firmware for IoT devices.',skills:['Embedded Systems','C','C++','Python']},
  {id:16,title:'Network Engineer',company:'ConnectPro',category:'Systems & Hardware',description:'Design & maintain networks.',skills:['Network Administration','Cybersecurity','AWS']},
  {id:17,title:'UX Designer',company:'DesignHub',category:'UI/UX & Product',description:'Craft intuitive experiences.',skills:['UI/UX Design','Figma','User Research','JavaScript']},
  {id:18,title:'Product Manager',company:'ProductCraft',category:'UI/UX & Product',description:'Own product vision & delivery.',skills:['Project Management','Agile','Scrum','UI/UX Design']},
  {id:19,title:'EdTech Developer',company:'LearnSphere',category:'Education',description:'Build learning platforms.',skills:['JavaScript','Python','Curriculum Development']},
  {id:20,title:'Curriculum Designer',company:'EduInnovate',category:'Education',description:'Create STEM programs.',skills:['Curriculum Development','Education','Project Management']},
  {id:21,title:'Health Informatics Specialist',company:'MedData',category:'Health Care',description:'Run healthcare data systems.',skills:['Data Analysis','Healthcare IT','SQL']},
  {id:22,title:'Biomedical Engineer',company:'BioTech Solutions',category:'Health Care',description:'Develop medical devices.',skills:['Bioinformatics','Python','Embedded Systems']},
  {id:23,title:'Crop Scientist',company:'AgroGrow',category:'Agriculture – Crop Production',description:'Smart, sustainable farming.',skills:['Agriculture Technology','Data Analysis','Python']},
  {id:24,title:'Agricultural Data Analyst',company:'FarmIntel',category:'Agriculture – Crop Production',description:'Optimize with crop data.',skills:['Data Analysis','Agriculture Technology','SQL']},
  {id:25,title:'Energy Systems Engineer',company:'PowerGrid',category:'Utilities – Electricity Generation',description:'Design generation systems.',skills:['Renewable Energy','Project Management','Data Analysis']},
  {id:26,title:'Renewable Energy Specialist',company:'EcoPower',category:'Utilities – Electricity Generation',description:'Implement solar & wind.',skills:['Renewable Energy','Project Management','Engineering']},
  {id:27,title:'Structural Engineer',company:'BuildRight',category:'Construction – Civil Engineering',description:'Design infrastructure.',skills:['Structural Engineering','Project Management','CAD']},
  {id:28,title:'Construction PM',company:'UrbanDevelopers',category:'Construction – Civil Engineering',description:'Lead construction projects.',skills:['Project Management','Agile','Scrum','Structural Engineering']},
  {id:29,title:'Rail Systems Engineer',company:'TransitSolutions',category:'Transportation – Rail',description:'Maintain rail systems.',skills:['Engineering','Project Management','Logistics']},
  {id:30,title:'Logistics Coordinator',company:'CargoFlow',category:'Transportation – Rail',description:'Optimize rail ops.',skills:['Logistics','Data Analysis','Project Management']},
  {id:31,title:'Broadcast Engineer',company:'MediaWorks',category:'Information – Broadcasting',description:'Run live broadcast kit.',skills:['Broadcasting','Network Administration','Electronics']},
  {id:32,title:'Content Producer',company:'NewsNetwork',category:'Information – Broadcasting',description:'Produce digital content.',skills:['Broadcasting','Content Creation','Project Management']},
  {id:33,title:'Investment Analyst',company:'CapitalGrowth',category:'Financial Services – Investment Banking',description:'Analyze markets.',skills:['Financial Analysis','Data Analysis','Excel']},
  {id:34,title:'Wealth Manager',company:'EliteFinance',category:'Financial Services – Investment Banking',description:'Advise HNW clients.',skills:['Financial Analysis','Client Management','Legal Compliance']},
  {id:35,title:'Corporate Lawyer',company:'LegalEdge',category:'Professional Services – Legal',description:'Advise on contracts & compliance.',skills:['Legal Compliance','Contract Law','Corporate Law']},
  {id:36,title:'IP Specialist',company:'InnovateLegal',category:'Professional Services – Legal',description:'Manage IP portfolios.',skills:['Legal Compliance','Intellectual Property','Patent Law']},
  {id:37,title:'Theater Director',company:'StageCraft',category:'Arts – Performing',description:'Direct live shows.',skills:['Performing Arts','Project Management','Creative Direction']},
  {id:38,title:'Creative Producer',company:'ArtVenture',category:'Arts – Performing',description:'Run arts programs.',skills:['Performing Arts','Project Management','Event Planning']},
  {id:39,title:'Network Administrator',company:'NetSecure',category:'ICT – Network Administration',description:'Manage corp networks.',skills:['Network Administration','Cybersecurity','AWS']},
  {id:40,title:'Systems Administrator',company:'ITInfra',category:'ICT – Network Administration',description:'Maintain servers & cloud.',skills:['Network Administration','DevOps','AWS','Azure']},
  {id:41,title:'Wind Energy Technician',company:'CleanFuture',category:'Clean Energy – Wind Energy',description:'Service wind turbines.',skills:['Renewable Energy','Electrical Engineering','Maintenance']},
  {id:42,title:'Solar Project Manager',company:'SunPower',category:'Clean Energy – Wind Energy',description:'Oversee solar installs.',skills:['Renewable Energy','Project Management','Engineering']},
  {id:43,title:'Fashion Designer',company:'StyleHouse',category:'Fashion Design & Retail',description:'Design stylish collections.',skills:['Fashion Design','Creative Direction','Trend Analysis']},
  {id:44,title:'Retail Merchandiser',company:'FashionHub',category:'Fashion Design & Retail',description:'Plan product displays.',skills:['Fashion Design','Inventory Management','Visual Merchandising']}
]

export default {
  name: 'AIJobMatch',
  setup() {
    const selectedSkills = ref([])
    const experienceLevel = ref('')
    const preferredCategory = ref('')
    const sortBy = ref('matchScore')
    const matchedJobs = ref([])
    const allJobs = ref([])

    onMounted(() => { allJobs.value = JOBS })

    const toggleSkill = (s) => {
      const i = selectedSkills.value.indexOf(s)
      i > -1 ? selectedSkills.value.splice(i, 1) : selectedSkills.value.push(s)
    }

    const scoreJob = (job) => {
      let score = 0
      const matched = []
      if (selectedSkills.value.length) {
        for (const s of job.skills) if (selectedSkills.value.includes(s)) { score += 20; matched.push(s) }
      }
      if (preferredCategory.value && job.category === preferredCategory.value) score += 30
      // experienceLevel is present for future tuning; currently neutral
      return { ...job, matchScore: Math.min(score, 100) / 100, matchedSkills: matched }
    }

    const findMatches = () => {
      const pool = allJobs.value.filter(j => !preferredCategory.value || j.category === preferredCategory.value)
      matchedJobs.value = (selectedSkills.value.length || preferredCategory.value)
        ? pool.map(scoreJob).filter(j => j.matchScore > 0.1)
        : pool.map(j => ({ ...j, matchScore: Math.random() * 0.5 + 0.3, matchedSkills: [] }))
    }

    const getMatchLevel = (s) => (s >= 0.8 ? 'excellent' : s >= 0.6 ? 'good' : s >= 0.4 ? 'fair' : 'low')

    const sortedMatches = computed(() => {
      const list = [...matchedJobs.value]
      if (sortBy.value === 'matchScore') return list.sort((a, b) => b.matchScore - a.matchScore)
      if (sortBy.value === 'title') return list.sort((a, b) => a.title.localeCompare(b.title))
      return list.sort((a, b) => a.category.localeCompare(b.category))
    })

    return {
      // data
      selectedSkills, experienceLevel, preferredCategory, sortBy, matchedJobs, sortedMatches,
      // methods
      toggleSkill, findMatches, getMatchLevel,
      // constants for template
      AVAILABLE_SKILLS, CATEGORIES, LEVELS
    }
  }
}
</script>

<style scoped>
:root { --ink:#1a1a2e; --muted:#6b7280; --brand:#1a1a2e; --bg:#fff; --chip:#f0f5f9; --chip-hover:#e0eaf3; --sel:#4dd0e1; --ring:#fff; --shadow:0 4px 20px rgba(0,0,0,.08); }
.ai-job-match{max-width:1200px;margin:auto;padding:2rem;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;}
.match-header{text-align:center;margin-bottom:2rem;}
.match-header h1{color:var(--ink);font-size:2.4rem;margin:0 0 .25rem;}
.match-header p{color:#555;margin:0 auto;max-width:600px}

.match-container{display:grid;grid-template-columns:340px 1fr;gap:1.5rem}
.panel{background:var(--bg);border-radius:12px;box-shadow:var(--shadow);padding:1.5rem}
h2{font-size:1.25rem;margin:0 0 1rem;color:var(--ink)}
.field{margin-bottom:1rem}
label{display:block;margin-bottom:.5rem;font-weight:600;color:#333}

.chips{display:flex;flex-wrap:wrap;gap:.5rem}
.chip{border:0;border-radius:999px;background:var(--chip);padding:.45rem .9rem;cursor:pointer;font-size:.9rem}
.chip:hover{background:var(--chip-hover)}
.chip.selected{background:var(--sel);color:#fff}

.select{width:100%;padding:.7rem 1rem;border:1px solid #e5e7eb;border-radius:8px;background:#fff}
.select.small{padding:.45rem .8rem;width:auto}
.btn{width:100%;display:inline-flex;justify-content:center;align-items:center;gap:.4rem;border:0;border-radius:8px;background:var(--brand);color:#fff;padding:.9rem;font-weight:700;cursor:pointer}
.btn:hover{filter:brightness(.95)}
.btn.primary{width:auto}
.btn.ghost{background:#fff;color:var(--brand);border:1px solid var(--brand)}
.btn.ghost:hover{background:#f5f5f5}

.results-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
.results-head h2{margin:0}
.sort{display:flex;gap:.6rem;align-items:center}

.list{display:flex;flex-direction:column;gap:1rem}
.card{display:flex;border-radius:12px;overflow:hidden;box-shadow:0 3px 15px rgba(0,0,0,.07);transition:.2s transform,.2s box-shadow}
.card:hover{transform:translateY(-4px);box-shadow:0 6px 20px rgba(0,0,0,.1)}
.badge{min-width:110px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1.2rem;color:#fff}
.match-excellent .badge{background:linear-gradient(135deg,#4dd0e1,#26c6da)}
.match-good .badge{background:linear-gradient(135deg,#7cb342,#689f38)}
.match-fair .badge{background:linear-gradient(135deg,#ffb74d,#ffa726)}
.match-low .badge{background:linear-gradient(135deg,#ff8a65,#ff7043)}
.ring{width:64px;height:64px;border-radius:50%;background:var(--ring);display:flex;align-items:center;justify-content:center;font-weight:800}
.body{padding:1.2rem;flex:1}
h3{margin:.1rem 0 .35rem 0;color:var(--ink);font-size:1.2rem}
.company{color:#4dd0e1;font-weight:700;margin:.1rem 0}
.muted{color:var(--muted);font-size:.9rem;margin:0 0 .7rem}
.desc{color:#4b5563;margin:0 0 .8rem;line-height:1.55}
.skills{margin:.5rem 0 1rem}
.tags{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.35rem}
.tag{background:#e0f7fa;color:#006d77;border-radius:999px;padding:.25rem .65rem;font-size:.8rem}
.actions{display:flex;gap:.6rem;flex-wrap:wrap}

.empty{text-align:center;color:#666;padding:2.5rem}
.empty .icon{font-size:2.2rem;margin-bottom:.5rem}

@media (max-width:1024px){
  .match-container{grid-template-columns:1fr}
}
@media (max-width:768px){
  .ai-job-match{padding:1rem}
  .card{flex-direction:column}
  .badge{flex-direction:row;gap:1rem;justify-content:flex-start}
  .results-head{flex-direction:column;align-items:flex-start;gap:.6rem}
  .actions{flex-direction:column;align-items:flex-start}
}
</style>
