<template>
  <v-container class="career-quiz">
    <!-- Welcome -->
    <section v-if="screen==='welcome'" class="welcome text-center py-12">
      <v-icon size="64" color="primary" class="mb-4">mdi-help-circle</v-icon>
      <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">Career Discovery Quiz</h1>
      <p class="text-h6 text-medium-emphasis mb-6">Find your ideal career path in just 5 minutes</p>

      <v-card class="mx-auto mb-8" elevation="2" rounded="lg" max-width="640">
        <v-card-text>
          <v-row>
            <v-col v-for="(f,i) in features" :key="i" cols="6" md="3" class="text-center">
              <v-icon size="32" :color="f.color" class="mb-2">{{ f.icon }}</v-icon>
              <p class="text-body-2 font-weight-medium">{{ f.text }}</p>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>

      <v-btn color="primary" size="x-large" rounded="lg" @click="start">
        <v-icon start>mdi-play</v-icon> Start Quiz
      </v-btn>
    </section>

    <!-- Quiz -->
    <section v-else-if="screen==='quiz'" class="py-8">
      <div class="mx-auto" style="max-width:700px">
        <div class="mb-6">
          <div class="d-flex justify-space-between text-caption mb-1">
            <span>Question {{ idx+1 }} of {{ questions.length }}</span>
            <span>{{ Math.round(progress) }}% Complete</span>
          </div>
          <v-progress-linear :model-value="progress" color="primary" height="8" rounded />
        </div>

        <v-card elevation="2" rounded="lg" class="mb-6 pa-6 text-center">
          <div class="text-h5 font-weight-bold mb-1">{{ q.text }}</div>
          <div class="text-body-2 text-medium-emphasis">{{ q.subtext }}</div>
        </v-card>

        <v-row>
          <v-col v-for="(o,i) in q.options" :key="i" cols="12" md="6">
            <v-card class="option" :class="{selected: sel===i}" rounded="lg" elevation="1" @click="select(i)">
              <v-card-text class="d-flex align-center">
                <v-avatar size="40" :color="sel===i?'primary':'grey-lighten-3'" class="mr-4">
                  <span class="text-h6">{{ String.fromCharCode(65+i) }}</span>
                </v-avatar>
                <span class="text-body-1">{{ o.text }}</span>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <div class="text-center mt-8">
          <v-btn v-if="idx>0" variant="text" color="primary" class="mr-4" @click="prev">
            <v-icon start>mdi-arrow-left</v-icon> Previous
          </v-btn>
          <v-btn color="primary" :disabled="sel===null" @click="next">
            {{ idx===questions.length-1 ? 'See Results' : 'Next' }}
            <v-icon end>mdi-arrow-right</v-icon>
          </v-btn>
        </div>
      </div>
    </section>

    <!-- Results -->
    <section v-else class="py-8">
      <div class="text-center mb-8">
        <v-icon size="64" color="success" class="mb-4">mdi-check-circle</v-icon>
        <h1 class="text-h3 font-weight-bold mb-4">Your Career Profile</h1>
        <p class="text-h6 text-medium-emphasis">Based on your answers, here's your ideal career direction</p>
      </div>

      <v-card elevation="2" rounded="lg" class="mb-8 pa-6 text-center mx-auto" max-width="800">
        <v-avatar size="80" color="primary" class="mb-4">
          <v-icon size="40" color="white">{{ result.icon }}</v-icon>
        </v-avatar>
        <h2 class="text-h4 font-weight-bold mb-2">{{ result.title }}</h2>
        <p class="text-body-1 mb-4">{{ result.description }}</p>
        <v-chip color="primary" variant="outlined" size="large">{{ result.matchPercentage }}% Match</v-chip>
      </v-card>

      <v-row class="mb-8">
        <v-col cols="12" md="6">
          <v-card elevation="1" rounded="lg">
            <v-card-title class="text-h6 font-weight-bold">
              <v-icon color="primary" class="mr-2">mdi-star</v-icon> Your Strengths
            </v-card-title>
            <v-list lines="two">
              <v-list-item v-for="(s,i) in result.strengths" :key="i" :prepend-icon="s.icon" :title="s.title" :subtitle="s.description" />
            </v-list>
          </v-card>
        </v-col>
        <v-col cols="12" md="6">
          <v-card elevation="1" rounded="lg">
            <v-card-title class="text-h6 font-weight-bold">
              <v-icon color="primary" class="mr-2">mdi-account</v-icon> Work Style
            </v-card-title>
            <v-list lines="two">
              <v-list-item v-for="(w,i) in result.workStyle" :key="i" :prepend-icon="w.icon" :title="w.title" :subtitle="w.description" />
            </v-list>
          </v-card>
        </v-col>
      </v-row>

      <v-card elevation="1" rounded="lg" class="mb-8">
        <v-card-title class="text-h5 font-weight-bold">
          <v-icon color="primary" class="mr-2">mdi-briefcase</v-icon> Recommended Career Paths
        </v-card-title>
        <v-card-text>
          <v-slide-group show-arrows>
            <v-slide-group-item v-for="(p,i) in result.recommendedPaths" :key="i">
              <v-card class="ma-2" width="300" elevation="2" rounded="lg">
                <v-card-text class="text-center">
                  <v-icon size="48" color="primary" class="mb-2">{{ p.icon }}</v-icon>
                  <h3 class="text-h6 font-weight-bold mb-2">{{ p.title }}</h3>
                  <p class="text-body-2 mb-3">{{ p.description }}</p>
                  <v-chip size="small" variant="outlined" color="primary">{{ p.demand }} Demand</v-chip>
                </v-card-text>
              </v-card>
            </v-slide-group-item>
          </v-slide-group>
        </v-card-text>
      </v-card>

      <v-card elevation="1" rounded="lg" class="mb-8">
        <v-card-title class="text-h5 font-weight-bold">
          <v-icon color="primary" class="mr-2">mdi-road-variant</v-icon> Next Steps
        </v-card-title>
        <v-list lines="two">
          <v-list-item v-for="(s,i) in nextSteps" :key="i" :prepend-icon="s.icon" :title="s.title" :subtitle="s.description">
            <template #append><v-btn :color="s.color" variant="text" :to="s.route">Explore</v-btn></template>
          </v-list-item>
        </v-list>
      </v-card>

      <div class="text-center">
        <v-btn variant="outlined" color="primary" class="mr-4" @click="retake"><v-icon start>mdi-refresh</v-icon> Retake Quiz</v-btn>
        <v-btn color="primary" @click="save"><v-icon start>mdi-content-save</v-icon> Save Results</v-btn>
      </div>
    </section>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'

/* STATE */
const screen = ref('welcome')
const idx = ref(0)
const sel = ref(null)
const answers = ref([])

/* DATA (trimmed but equivalent) */
const features = [
  { icon:'mdi-clock-fast', text:'5 Minutes', color:'primary' },
  { icon:'mdi-brain', text:'Personalized', color:'secondary' },
  { icon:'mdi-chart-bar', text:'Data-Driven', color:'success' },
  { icon:'mdi-account-tie', text:'Insights', color:'warning' }
]

const questions = [
  { text:'What type of work environment do you prefer?', subtext:'Where you feel most productive',
    options:[{text:'Structured with clear processes',value:'structured'},{text:'Dynamic & fast-paced',value:'dynamic'},
             {text:'Collaborative team-based',value:'collaborative'},{text:'Independent & self-directed',value:'independent'}]},
  { text:'Which activities energize you the most?', subtext:'What you genuinely enjoy',
    options:[{text:'Solving complex problems',value:'problem_solving'},{text:'Creating visual ideas',value:'creative'},
             {text:'Helping and supporting others',value:'helping'},{text:'Organizing projects',value:'organizing'}]},
  { text:'How do you prefer to learn?', subtext:'Your effective style',
    options:[{text:'Hands-on practice',value:'practical'},{text:'Reading/research',value:'theoretical'},
             {text:'Mentorship & guidance',value:'guided'},{text:'Collaboratively',value:'collaborative_learn'}]},
  { text:'What matters most in a career?', subtext:'Top priorities',
    options:[{text:'Security & stability',value:'security'},{text:'Creativity & expression',value:'creativity'},
             {text:'Helping others',value:'impact'},{text:'Continuous growth',value:'growth'}]},
  { text:'How do you handle challenges?', subtext:'Your natural approach',
    options:[{text:'Analyze & plan',value:'analytical'},{text:'Brainstorm creatively',value:'innovative'},
             {text:'Collaborate for input',value:'collaborative_solve'},{text:'Adapt quickly',value:'adaptive'}]},
  { text:'Which skills come naturally?', subtext:'Innate abilities',
    options:[{text:'Technical/analytical',value:'technical'},{text:'Communication',value:'communication'},
             {text:'Leadership',value:'leadership'},{text:'Design sense',value:'design'}]},
  { text:'What impact do you want?', subtext:'Your legacy',
    options:[{text:'Innovate new solutions',value:'innovation'},{text:'Build reliable systems',value:'reliability'},
             {text:'Mentor others',value:'development'},{text:'Advocate change',value:'advocacy'}]},
  { text:'How do you measure success?', subtext:'What achievement means',
    options:[{text:'Tangible results',value:'results'},{text:'Mastery & growth',value:'mastery'},
             {text:'Positive impact',value:'impact_success'},{text:'Recognition',value:'recognition'}]}
]

const careerTypes = [
  { type:'analytical_innovator', title:'Analytical Innovator', icon:'mdi-chart-box', matchPercentage:92,
    description:'You thrive on solving complex problems and creating innovative solutions through systematic thinking.',
    strengths:[{icon:'mdi-magnify',title:'Problem Solving',description:'Break down complex issues'},
               {icon:'mdi-lightbulb',title:'Innovation',description:'Create novel solutions'},
               {icon:'mdi-cog',title:'Technical Aptitude',description:'Grasp technical concepts fast'}],
    workStyle:[{icon:'mdi-clock',title:'Focused Work',description:'Deep, uninterrupted sessions'},
               {icon:'mdi-chart-tree',title:'Systematic',description:'Methodical processes'},
               {icon:'mdi-test-tube',title:'Experimental',description:'Iterate & refine ideas'}],
    recommendedPaths:[
      {icon:'mdi-code-braces',title:'Software Development',description:'Build software products',demand:'High'},
      {icon:'mdi-chart-bar',title:'Data Science',description:'Analyze and model data',demand:'Very High'},
      {icon:'mdi-robot',title:'AI Engineering',description:'Create intelligent systems',demand:'Growing'},
      {icon:'mdi-finance',title:'Quant Analysis',description:'Solve financial problems',demand:'High'}
    ]},
  { type:'creative_connector', title:'Creative Connector', icon:'mdi-palette', matchPercentage:88,
    description:'You excel at communication, relationships, and creating solutions that resonate with people.',
    strengths:[{icon:'mdi-account-group',title:'Relationship Building',description:'Connect naturally'},
               {icon:'mdi-brush',title:'Creative Expression',description:'Strong visual sense'},
               {icon:'mdi-microphone',title:'Communication',description:'Clear & persuasive'}],
    workStyle:[{icon:'mdi-account-multiple',title:'Collaborative',description:'Team environments'},
               {icon:'mdi-flash',title:'Adaptable',description:'Comfortable with change'},
               {icon:'mdi-emoticon',title:'People-Oriented',description:'Energized by others'}],
    recommendedPaths:[
      {icon:'mdi-pencil',title:'UX/UI Design',description:'Craft user experiences',demand:'High'},
      {icon:'mdi-megaphone',title:'Marketing',description:'Tell brand stories',demand:'Steady'},
      {icon:'mdi-human-greeting',title:'HR Development',description:'Grow organizations',demand:'Growing'},
      {icon:'mdi-presentation',title:'Content Strategy',description:'Build content systems',demand:'High'}
    ]}
]

const nextSteps = [
  { icon:'mdi-briefcase-search', title:'Explore Job Matches', description:'Opportunities aligned to your profile', color:'primary', route:{name:'AIJobMatch'} },
  { icon:'mdi-school', title:'Skill Development', description:'Build skills for your paths', color:'secondary', route:{name:'SkillBuilder'} },
  { icon:'mdi-account-group', title:'Find a Mentor', description:'Connect with professionals', color:'success', route:{name:'Mentorship'} }
]

/* COMPUTEDS */
const q = computed(() => questions[idx.value])
const progress = computed(() => (idx.value / questions.length) * 100)
const result = computed(() => {
  const bins = { analytical_innovator:0, creative_connector:0 }
  const map = {
    structured:'analytical_innovator', problem_solving:'analytical_innovator', theoretical:'analytical_innovator',
    analytical:'analytical_innovator', technical:'analytical_innovator', innovation:'analytical_innovator',
    results:'analytical_innovator',
    collaborative:'creative_connector', creative:'creative_connector', guided:'creative_connector',
    creativity:'creative_connector', innovative:'creative_connector', communication:'creative_connector',
    impact_success:'creative_connector'
  }
  answers.value.forEach(v => { const k = map[v]; if (k) bins[k]++ })
  const top = Object.entries(bins).sort((a,b)=>b[1]-a[1])[0]?.[0] || 'analytical_innovator'
  return careerTypes.find(c=>c.type===top) || careerTypes[0]
})

/* ACTIONS */
const start = () => { screen.value='quiz'; idx.value=0; sel.value=null; answers.value=[] }
const select = (i) => { sel.value = i }
const next = () => {
  if (sel.value!==null) answers.value[idx.value] = q.value.options[sel.value].value
  if (idx.value < questions.length-1) { idx.value++; sel.value = getSelectedIndex() }
  else screen.value = 'results'
}
const prev = () => { if (idx.value>0) { idx.value--; sel.value = getSelectedIndex() } }
const getSelectedIndex = () => {
  const saved = answers.value[idx.value]
  return saved ? q.value.options.findIndex(o=>o.value===saved) : null
}
const retake = () => { screen.value='welcome' }
const save = () => {
  if (typeof window !== 'undefined' && window?.$nuxt?.$toast) window.$nuxt.$toast.success('Results saved to your profile!')
  else if (typeof window !== 'undefined' && window?.app?.$toast) window.app.$toast.success('Results saved to your profile!')
  else console.log('Results saved to profile')
}
</script>

<style scoped>
.career-quiz{padding:24px 0 48px}
.welcome{background:linear-gradient(135deg,rgba(var(--v-theme-primary),.05),rgba(var(--v-theme-secondary),.05));border-radius:16px;margin-bottom:24px}
.option{cursor:pointer;border:2px solid transparent;transition:.2s}
.option:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,.1)!important}
.option.selected{border-color:rgb(var(--v-theme-primary));background:rgba(var(--v-theme-primary),.05)}
/* Animations */
@keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
.option, .welcome, .pa-6{animation:fadeIn .4s ease}
/* Responsive */
@media (max-width:960px){.welcome h1{font-size:2.2rem!important}}
@media (max-width:600px){
  .welcome h1{font-size:1.8rem!important}
  .v-btn{width:100%}
}
</style>
