<template>
  <div class="skill-builder">
    <!-- HERO -->
    <header class="hero">
      <h1>Skill Builder</h1>
      <p>Pick a path. Work through bite-size steps. Track progress that sticks.</p>
    </header>

    <!-- CAREER PATHS -->
    <section class="paths">
      <h2 class="section-title">Choose Your Career Path</h2>
      <div class="cards">
        <button
          v-for="c in CATEGORIES"
          :key="c"
          :class="['card', { selected: selectedCareer === c }]"
          @click="selectCareer(c)"
          type="button"
        >
          <div class="icon">{{ getCareerIcon(c) }}</div>
          <h3>{{ c }}</h3>
          <p class="muted">{{ getCareerDescription(c) }}</p>
        </button>
      </div>
    </section>

    <!-- SKILL PLAN -->
    <section v-if="selectedCareer" class="plan panel">
      <header class="plan-head">
        <div>
          <h2 class="plan-title">Skill Path: {{ selectedCareer }}</h2>
          <p class="muted small">
            {{ completedCount }}/{{ totalSteps }} steps • ~{{ totalTime }} total • ETA: {{ eta }}
          </p>
        </div>
        <div class="controls">
          <button class="btn outline small" type="button" @click="startNext">Start next</button>
          <button class="btn danger outline small" type="button" @click="resetPath">Reset path</button>
        </div>
      </header>

      <!-- PROGRESS -->
      <div class="progress">
        <div class="row">
          <span>Progress</span><span>{{ progress }}%</span>
        </div>
        <div class="bar"><div class="fill" :style="{ width: progress + '%' }"></div></div>
      </div>

      <!-- STEPS -->
      <ol class="timeline">
        <li
          v-for="(s, i) in careerSkills"
          :key="s.name"
          :class="['step', { completed: s.completed, current: currentSkillIndex === i }]"
        >
          <div class="dot">{{ i + 1 }}</div>

          <div class="content">
            <div class="head">
              <h3 class="title">{{ s.name }}</h3>
              <span class="pill time">⏱ {{ s.timeEstimate }}</span>
            </div>

            <p class="muted desc">{{ s.description }}</p>

            <div class="resources">
              <h4>Learning resources</h4>
              <ul>
                <li v-for="(r, k) in s.resources" :key="k">
                  <a :href="r.link" target="_blank" rel="noopener">{{ r.title }}</a>
                  <span class="pill type">{{ r.type }}</span>
                </li>
              </ul>
            </div>

            <div class="actions">
              <button
                v-if="!s.completed"
                class="btn"
                type="button"
                @click="completeSkill(s, i)"
              >
                Mark as Complete
              </button>

              <span v-else class="done">
                <span class="check">✓</span> Completed
              </span>

              <button
                v-if="i !== careerSkills.length - 1"
                class="btn ghost"
                type="button"
                @click="goTo(i + 1)"
              >
                Next step →
              </button>
            </div>
          </div>
        </li>
      </ol>
    </section>

    <!-- EMPTY STATE -->
    <section v-else class="empty panel">
      <div class="emoji">🎯</div>
      <h3>Pick a career path to begin</h3>
      <p class="muted">Your personalized plan will appear here.</p>
    </section>

    <!-- ACHIEVEMENT MODAL -->
    <div v-if="showAchievement" class="modal">
      <div class="modal-card">
        <div class="trophy">🏆</div>
        <h3>Skill Unlocked!</h3>
        <p>You’ve completed <strong>{{ achievedSkill }}</strong></p>
        <button class="btn" type="button" @click="showAchievement = false">Continue</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from 'vue'

/* -------------------- STATIC CONTENT -------------------- */
const CATEGORIES = [
  'Software Development','Artificial Intelligence & Machine Learning','Cybersecurity','Data Science','Cloud Computing',
  'Game Development','Blockchain & Web3','Systems & Hardware','UI/UX & Product','Education','Health Care',
  'Agriculture – Crop Production','Utilities – Electricity Generation','Construction – Civil Engineering',
  'Transportation – Rail','Information – Broadcasting','Financial Services – Investment Banking',
  'Professional Services – Legal','Arts – Performing','ICT – Network Administration','Clean Energy – Wind Energy',
  'Fashion Design & Retail'
]

// Three rich paths; you can extend with the remaining categories anytime.
const SKILL_PATHS = {
  'Software Development': [
    {
      name: 'HTML/CSS Fundamentals',
      description: 'Learn the building blocks of the web and responsive layouts.',
      completed: false,
      timeEstimate: '2 weeks',
      resources: [
        { title: 'MDN HTML', link: 'https://developer.mozilla.org/en-US/docs/Web/HTML', type: 'Docs' },
        { title: 'CSS Tricks – Guides', link: 'https://css-tricks.com/guides/', type: 'Guide' },
        { title: 'freeCodeCamp – Responsive Web Design', link: 'https://www.freecodecamp.org/learn/responsive-web-design/', type: 'Course' }
      ]
    },
    {
      name: 'JavaScript Programming',
      description: 'Core JS syntax, DOM, async patterns, and modern tooling.',
      completed: false,
      timeEstimate: '4 weeks',
      resources: [
        { title: 'javascript.info', link: 'https://javascript.info/', type: 'Guide' },
        { title: 'Eloquent JavaScript', link: 'https://eloquentjavascript.net/', type: 'Book' },
        { title: 'JavaScript30', link: 'https://javascript30.com/', type: 'Project series' }
      ]
    },
    {
      name: 'Version Control with Git',
      description: 'Branching, pull requests, and collaboration workflows.',
      completed: false,
      timeEstimate: '1 week',
      resources: [
        { title: 'Git Docs', link: 'https://git-scm.com/doc', type: 'Docs' },
        { title: 'Atlassian Git Tutorials', link: 'https://www.atlassian.com/git/tutorials', type: 'Guide' },
        { title: 'GitHub Learning Lab', link: 'https://lab.github.com/', type: 'Interactive' }
      ]
    },
    {
      name: 'Frontend Framework (Vue/React)',
      description: 'Components, state, routing, and patterns for SPAs.',
      completed: false,
      timeEstimate: '5 weeks',
      resources: [
        { title: 'Vue Docs – Guide', link: 'https://vuejs.org/guide/introduction.html', type: 'Docs' },
        { title: 'React Tutorial', link: 'https://react.dev/learn', type: 'Guide' },
        { title: 'Frontend Masters', link: 'https://frontendmasters.com/', type: 'Course' }
      ]
    },
    {
      name: 'Backend Development',
      description: 'REST APIs, auth, databases, and deployment basics.',
      completed: false,
      timeEstimate: '6 weeks',
      resources: [
        { title: 'Node.js Docs', link: 'https://nodejs.org/en/docs/', type: 'Docs' },
        { title: 'Express Guide', link: 'https://expressjs.com/en/guide.html', type: 'Guide' },
        { title: 'SQL vs NoSQL', link: 'https://www.mongodb.com/nosql-explained', type: 'Article' }
      ]
    }
  ],
  'Data Science': [
    {
      name: 'Python Programming',
      description: 'Syntax, data structures, functions, and environments.',
      completed: false,
      timeEstimate: '4 weeks',
      resources: [
        { title: 'Python Docs', link: 'https://docs.python.org/3/', type: 'Docs' },
        { title: 'DataCamp – Intro to Python', link: 'https://www.datacamp.com/courses/intro-to-python-for-data-science', type: 'Course' },
        { title: 'Real Python', link: 'https://realpython.com/', type: 'Guide' }
      ]
    },
    {
      name: 'Data Analysis with Pandas',
      description: 'DataFrames, cleaning, joins, aggregation, and I/O.',
      completed: false,
      timeEstimate: '3 weeks',
      resources: [
        { title: 'Pandas Docs', link: 'https://pandas.pydata.org/docs/', type: 'Docs' },
        { title: '10 Minutes to Pandas', link: 'https://pandas.pydata.org/docs/user_guide/10min.html', type: 'Guide' },
        { title: 'Kaggle – Pandas', link: 'https://www.kaggle.com/learn/pandas', type: 'Course' }
      ]
    },
    {
      name: 'Data Visualization',
      description: 'Matplotlib fundamentals and design for clarity.',
      completed: false,
      timeEstimate: '3 weeks',
      resources: [
        { title: 'Matplotlib Tutorials', link: 'https://matplotlib.org/stable/tutorials/index.html', type: 'Guide' },
        { title: 'Seaborn Tutorial', link: 'https://seaborn.pydata.org/tutorial.html', type: 'Docs' },
        { title: 'Storytelling with Data', link: 'https://www.storytellingwithdata.com/', type: 'Book' }
      ]
    },
    {
      name: 'Statistical Analysis',
      description: 'Distributions, hypothesis tests, and inference.',
      completed: false,
      timeEstimate: '4 weeks',
      resources: [
        { title: 'Khan Academy – Stats', link: 'https://www.khanacademy.org/math/statistics-probability', type: 'Course' },
        { title: 'Think Stats', link: 'https://greenteapress.com/thinkstats/', type: 'Book' },
        { title: 'StatQuest', link: 'https://www.youtube.com/c/statquest', type: 'Video' }
      ]
    },
    {
      name: 'Machine Learning Fundamentals',
      description: 'Modeling workflow, metrics, and common algorithms.',
      completed: false,
      timeEstimate: '5 weeks',
      resources: [
        { title: 'scikit-learn Tutorials', link: 'https://scikit-learn.org/stable/tutorial/index.html', type: 'Guide' },
        { title: 'ISL (free PDF)', link: 'https://www.statlearning.com/', type: 'Book' },
        { title: 'Kaggle – Intro to ML', link: 'https://www.kaggle.com/learn/intro-to-machine-learning', type: 'Course' }
      ]
    }
  ],
  'Cybersecurity': [
    {
      name: 'Networking Fundamentals',
      description: 'OSI model, TCP/IP, routing, subnets, VLANs.',
      completed: false,
      timeEstimate: '3 weeks',
      resources: [
        { title: 'Cisco – CCNA overview', link: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/entry/ccna.html', type: 'Guide' },
        { title: 'CompTIA Network+', link: 'https://www.comptia.org/certifications/network', type: 'Guide' },
        { title: 'Wireshark User Guide', link: 'https://www.wireshark.org/docs/wsug_html_chunked/', type: 'Docs' }
      ]
    },
    {
      name: 'Operating System Security',
      description: 'Hardening Linux & Windows, least privilege, patching.',
      completed: false,
      timeEstimate: '4 weeks',
      resources: [
        { title: 'Udacity – Linux CLI', link: 'https://www.udacity.com/course/linux-command-line-basics--ud595', type: 'Course' },
        { title: 'Windows Security Docs', link: 'https://learn.microsoft.com/windows/security', type: 'Docs' },
        { title: 'CIS Benchmarks', link: 'https://www.cisecurity.org/benchmarks/', type: 'Guide' }
      ]
    },
    {
      name: 'Ethical Hacking',
      description: 'Enumeration, exploitation, post-exploitation.',
      completed: false,
      timeEstimate: '5 weeks',
      resources: [
        { title: 'Kali Linux Tutorials', link: 'https://www.kali.org/tutorials/', type: 'Guide' },
        { title: 'Metasploit Unleashed', link: 'https://www.offensive-security.com/metasploit-unleashed/', type: 'Course' },
        { title: 'TryHackMe Paths', link: 'https://tryhackme.com/paths', type: 'Interactive' }
      ]
    },
    {
      name: 'Cryptography Basics',
      description: 'Symmetric/asymmetric crypto and practical usage.',
      completed: false,
      timeEstimate: '3 weeks',
      resources: [
        { title: 'Coursera – Cryptography I', link: 'https://www.coursera.org/learn/crypto', type: 'Course' },
        { title: 'Crypto 101', link: 'https://www.crypto101.io/', type: 'Book' },
        { title: 'Khan Academy – Crypto', link: 'https://www.khanacademy.org/computing/computer-science/cryptography', type: 'Guide' }
      ]
    },
    {
      name: 'Security Operations',
      description: 'SIEM, detections, incident response, reporting.',
      completed: false,
      timeEstimate: '4 weeks',
      resources: [
        { title: 'Splunk Fundamentals', link: 'https://www.splunk.com/en_us/training/free-courses/splunk-fundamentals-1.html', type: 'Course' },
        { title: 'SANS IR Handbook', link: 'https://www.sans.org/reading-room/whitepapers/incident/incident-handlers-handbook-33901', type: 'Guide' },
        { title: 'Blue Team Labs', link: 'https://blueteamlabs.online/', type: 'Interactive' }
      ]
    }
  ]
}

/* -------------------- HELPERS -------------------- */
const parseWeeks = (str) => {
  // accepts "X week(s)" or "Y weeks"
  const m = /(\d+)\s*week/i.exec(str || '')
  return m ? Number(m[1]) : 0
}

const STORAGE_KEY = 'skill_builder_v1'

export default {
  name: 'SkillBuilder',
  setup() {
    const selectedCareer = ref('')
    const currentSkillIndex = ref(0)
    const showAchievement = ref(false)
    const achievedSkill = ref('')
    const careerSkills = ref([]) // active array bound to selectedCareer

    // load from storage
    onMounted(() => {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        try {
          const { career, steps, currentIndex } = JSON.parse(raw)
          if (career && SKILL_PATHS[career]) {
            selectedCareer.value = career
            careerSkills.value = steps.length ? steps : structuredClone(SKILL_PATHS[career])
            currentSkillIndex.value = Number.isInteger(currentIndex) ? currentIndex : 0
          }
        } catch { /* ignore */ }
      }
    })

    // whenever career changes, load a fresh copy (unless we already hydrated from storage)
    const selectCareer = (career) => {
      selectedCareer.value = career
      careerSkills.value = structuredClone(SKILL_PATHS[career] || [])
      currentSkillIndex.value = 0
      persist()
      // small polish: scroll to plan
      requestAnimationFrame(() => {
        document.querySelector('.plan')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }

    const persist = () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        career: selectedCareer.value,
        steps: careerSkills.value,
        currentIndex: currentSkillIndex.value
      }))
    }

    const goTo = (i) => {
      currentSkillIndex.value = i
      persist()
    }

    const completeSkill = (skill, index) => {
      if (skill.completed) return
      skill.completed = true
      achievedSkill.value = skill.name
      showAchievement.value = true
      // move to next incomplete
      const next = careerSkills.value.findIndex(s => !s.completed)
      currentSkillIndex.value = next !== -1 ? next : index
      persist()
    }

    const startNext = () => {
      const next = careerSkills.value.findIndex(s => !s.completed)
      if (next !== -1) goTo(next)
    }

    const resetPath = () => {
      if (!selectedCareer.value) return
      careerSkills.value = structuredClone(SKILL_PATHS[selectedCareer.value] || [])
      currentSkillIndex.value = 0
      persist()
    }

    /* --------- Derived metrics --------- */
    const totalSteps = computed(() => careerSkills.value.length)
    const completedCount = computed(() => careerSkills.value.filter(s => s.completed).length)
    const progress = computed(() => totalSteps.value ? Math.round((completedCount.value / totalSteps.value) * 100) : 0)

    const totalTime = computed(() => {
      const weeks = careerSkills.value.reduce((sum, s) => sum + parseWeeks(s.timeEstimate), 0)
      return weeks ? (weeks === 1 ? '1 week' : `${weeks} weeks`) : '—'
    })

    const eta = computed(() => {
      const remaining = careerSkills.value.reduce((sum, s) => sum + (s.completed ? 0 : parseWeeks(s.timeEstimate)), 0)
      return remaining ? (remaining === 1 ? '1 week left' : `${remaining} weeks left`) : 'Done'
    })

    /* --------- Display helpers --------- */
    const getCareerIcon = (c) => ({
      'Software Development':'💻','Artificial Intelligence & Machine Learning':'🤖','Cybersecurity':'🔒','Data Science':'📊',
      'Cloud Computing':'☁️','Game Development':'🎮','Blockchain & Web3':'🔗','Systems & Hardware':'⚙️','UI/UX & Product':'🎨',
      'Education':'📚','Health Care':'⚕️','Agriculture – Crop Production':'🌱','Utilities – Electricity Generation':'⚡',
      'Construction – Civil Engineering':'🏗️','Transportation – Rail':'🚆','Information – Broadcasting':'📡',
      'Financial Services – Investment Banking':'💼','Professional Services – Legal':'⚖️','Arts – Performing':'🎭',
      'ICT – Network Administration':'🌐','Clean Energy – Wind Energy':'🌬️','Fashion Design & Retail':'👗'
    }[c] || '🎯')

    const getCareerDescription = (c) => ({
      'Software Development':'Build applications and systems that power our digital world.',
      'Artificial Intelligence & Machine Learning':'Create intelligent systems that learn and adapt.',
      'Cybersecurity':'Protect digital assets and infrastructure from threats.',
      'Data Science':'Extract insights and value from data.',
      'Cloud Computing':'Design and manage scalable cloud infrastructure.',
      'Game Development':'Create interactive entertainment experiences.',
      'Blockchain & Web3':'Build decentralized applications and systems.',
      'Systems & Hardware':'Work with physical computing systems.',
      'UI/UX & Product':'Design user-centered digital experiences.',
      'Education':'Teach and develop educational content and systems.',
      'Health Care':'Apply technology to improve health outcomes.',
      'Agriculture – Crop Production':'Use technology to enhance food production.',
      'Utilities – Electricity Generation':'Manage and optimize energy systems.',
      'Construction – Civil Engineering':'Plan and execute infrastructure projects.',
      'Transportation – Rail':'Design and manage rail transport systems.',
      'Information – Broadcasting':'Create and distribute information content.',
      'Financial Services – Investment Banking':'Manage financial transactions and investments.',
      'Professional Services – Legal':'Provide specialized legal expertise.',
      'Arts – Performing':'Create and perform artistic works.',
      'ICT – Network Administration':'Maintain and optimize network infrastructure.',
      'Clean Energy – Wind Energy':'Develop sustainable energy solutions.',
      'Fashion Design & Retail':'Create and market fashion products.'
    }[c] || 'Develop skills for this career path.')

    // keep storage in sync if user toggles completion elsewhere
    watch([careerSkills, currentSkillIndex, selectedCareer], persist, { deep: true })

    return {
      // data
      selectedCareer, currentSkillIndex, careerSkills, showAchievement, achievedSkill,
      // constants
      CATEGORIES,
      // metrics
      progress, totalSteps, completedCount, totalTime, eta,
      // actions
      selectCareer, completeSkill, startNext, resetPath, goTo,
      // ui helpers
      getCareerIcon, getCareerDescription
    }
  }
}
</script>

<style scoped>
:root{
  --ink:#0f172a; --muted:#64748b; --bg:#f8fafc; --card:#ffffff; --brand:#0ea5e9;
  --accent:#06b6d4; --success:#16a34a; --danger:#ef4444; --ring:#e2e8f0;
  --shadow:0 8px 30px rgba(2,8,23,.08);
}

.skill-builder{max-width:1100px;margin:auto;padding:2rem;font-family:'Inter','Segoe UI',system-ui,Arial,sans-serif}
.hero{text-align:center;margin-bottom:1.25rem}
.hero h1{margin:0 0 .25rem;font-size:2.1rem;letter-spacing:-.02em;color:var(--ink)}
.hero p{margin:0;color:var(--muted)}

.section-title{text-align:center;margin:1rem 0 .75rem;color:var(--ink);font-size:1.15rem}

/* Cards grid */
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:1rem;margin-bottom:1.5rem}
.card{background:var(--card);border:1px solid var(--ring);border-radius:14px;padding:1rem;text-align:left;cursor:pointer;transition:transform .15s, box-shadow .15s, border-color .15s;box-shadow:0 2px 12px rgba(0,0,0,.04)}
.card:hover{transform:translateY(-3px);box-shadow:0 10px 22px rgba(0,0,0,.08)}
.card.selected{border-color:var(--accent);box-shadow:0 10px 24px rgba(6,182,212,.18)}
.icon{font-size:1.8rem}
.card h3{margin:.4rem 0 .25rem;color:var(--ink);font-size:1rem}
.muted{color:var(--muted)}
.small{font-size:.9rem}

/* Panel */
.panel{background:var(--card);border-radius:16px;box-shadow:var(--shadow);border:1px solid var(--ring);padding:1.2rem}
.plan{margin-bottom:1.5rem}
.plan-head{display:flex;justify-content:space-between;align-items:center;gap:.8rem;flex-wrap:wrap}
.plan-title{margin:.1rem 0;color:var(--ink);font-size:1.25rem}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;border-radius:10px;border:1px solid transparent;background:#111827;color:#fff;padding:.65rem 1rem;font-weight:700;cursor:pointer}
.btn.ghost{background:#fff;color:#111827;border-color:#111827}
.btn.outline{background:#fff;color:#111827;border-color:#e5e7eb}
.btn.small{padding:.45rem .8rem;font-weight:600}
.btn.danger{border-color:var(--danger);color:var(--danger)}
.btn.danger.outline:hover{background:#fef2f2}

/* Progress */
.progress{margin:1rem 0 1.2rem}
.progress .row{display:flex;justify-content:space-between;margin-bottom:.35rem;color:#334155;font-weight:600}
.bar{height:10px;background:#e5e7eb;border-radius:999px;overflow:hidden}
.fill{height:100%;background:linear-gradient(90deg,var(--accent),#22d3ee)}

/* Timeline */
.timeline{list-style:none;margin:0;padding:0;position:relative}
.step{display:flex;gap:1rem;position:relative;padding-left:2.4rem;margin:.9rem 0}
.step::before{content:"";position:absolute;left:1.2rem;top:0;bottom:0;width:2px;background:#e5e7eb}
.step:last-child::before{display:none}
.dot{position:absolute;left:0;width:2rem;height:2rem;border-radius:999px;background:#f1f5f9;border:2px solid #e2e8f0;display:flex;align-items:center;justify-content:center;color:#475569;font-weight:800;z-index:1}
.step.completed .dot{background:#10b981;color:#fff;border-color:#10b981}
.step.current .dot{background:#fff;border:3px solid var(--accent);animation:pulse 2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(6,182,212,.35)}70%{box-shadow:0 0 0 10px rgba(6,182,212,0)}100%{box-shadow:0 0 0 0 rgba(6,182,212,0)}}

.content{flex:1;background:#f9fafb;border:1px solid #eef2f7;border-radius:12px;padding:1rem;box-shadow:0 2px 10px rgba(0,0,0,.04)}
.step.current .content{background:#fff;border-left:4px solid var(--accent);box-shadow:0 8px 24px rgba(6,182,212,.16)}
.head{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap}
.title{margin:.1rem 0;color:var(--ink);font-size:1.05rem}
.pill{display:inline-flex;align-items:center;gap:.35rem;border-radius:999px;padding:.25rem .6rem;font-size:.8rem}
.pill.time{background:#e0f2fe;color:#075985;font-weight:600}
.pill.type{background:#ecfdf5;color:#065f46}

.resources{margin:.7rem 0 1rem}
.resources h4{margin:0 0 .5rem;color:#0f172a;font-size:.95rem}
.resources ul{list-style:none;margin:0;padding:0}
.resources li{display:flex;justify-content:space-between;gap:.6rem;padding:.45rem 0;border-bottom:1px solid #eef2f7}
.resources li:last-child{border-bottom:0}
.resources a{color:#0ea5e9;text-decoration:none;font-weight:600}
.resources a:hover{text-decoration:underline}

.actions{display:flex;gap:.6rem;flex-wrap:wrap}
.done{display:inline-flex;align-items:center;gap:.4rem;background:#ecfdf5;color:#065f46;border-radius:999px;padding:.35rem .7rem;font-weight:700}
.check{display:inline-grid;place-items:center;background:#10b981;color:#fff;width:18px;height:18px;border-radius:999px;font-size:.8rem}

/* Empty */
.empty{text-align:center;padding:2.2rem}
.emoji{font-size:2.2rem;margin-bottom:.3rem}

/* Modal */
.modal{position:fixed;inset:0;background:rgba(2,8,23,.45);display:grid;place-items:center;z-index:50}
.modal-card{background:#fff;border-radius:14px;box-shadow:var(--shadow);padding:1.4rem 1.6rem;text-align:center;width:min(420px,92%)}
.trophy{font-size:3rem;margin-bottom:.4rem}
.modal-card h3{margin:.2rem 0 .4rem}

/* Responsive */
@media (max-width:768px){
  .skill-builder{padding:1rem}
  .plan-head{flex-direction:column;align-items:flex-start}
  .step{padding-left:2.2rem}
  .dot{width:1.8rem;height:1.8rem}
  .resources li{flex-direction:column;align-items:flex-start}
}
</style>
