<template>
  <v-container class="career-tools">
    <!-- HERO -->
    <section class="hero text-center py-12">
      <v-icon size="56" color="primary" class="mb-3">mdi-toolbox</v-icon>
      <h1 class="display-1 mb-2">Career Development Tools</h1>
      <p class="text-medium-emphasis mb-5">Everything you need to advance your career in one place</p>
      <v-btn color="primary" size="large" rounded="lg" @click="scrollToTools">
        <v-icon start>mdi-arrow-down</v-icon> Explore Tools
      </v-btn>
    </section>

    <!-- STATS -->
    <section class="py-8 bg-grey-lighten-4">
      <v-row>
        <v-col v-for="(s,i) in stats" :key="i" cols="6" md="3" class="text-center">
          <div class="stat">{{ s.value }}</div>
          <div class="muted">{{ s.label }}</div>
        </v-col>
      </v-row>
    </section>

    <!-- TOOLS GRID -->
    <section class="py-12" ref="toolsSection">
      <div class="text-center mb-8">
        <h2 class="section-title">Career Development Tools</h2>
        <p class="muted">Resources for every stage of your journey</p>
      </div>
      <v-row>
        <v-col v-for="(t,i) in tools" :key="i" cols="12" md="6" lg="4">
          <v-card class="tool" :to="t.route" rounded="lg" elevation="2" hover>
            <v-card-text>
              <div class="text-center mb-3"><v-icon size="56" :color="t.color">{{ t.icon }}</v-icon></div>
              <h3 class="text-h5 mb-2">{{ t.title }}</h3>
              <p class="text-body-2 text-medium-emphasis mb-3">{{ t.description }}</p>
              <div class="chips mb-4">
                <v-chip v-for="(f,j) in t.features" :key="j" size="small" variant="outlined" class="mr-2 mb-2" :color="t.color">{{ f }}</v-chip>
              </div>
              <v-btn :color="t.color" block><v-icon start>mdi-arrow-right</v-icon>Explore</v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- PROCESS (Stepper) -->
    <section class="py-12 bg-grey-lighten-4">
      <div class="text-center mb-8">
        <h2 class="section-title">Maximize Your Career Potential</h2>
        <p class="muted">A simple, structured path</p>
      </div>
      <v-stepper alt-labels class="rounded-lg">
        <v-stepper-header>
          <v-stepper-item
            v-for="(p,i) in processSteps"
            :key="i"
            :value="i+1"
            :title="p.title"
            :complete="i < processSteps.length - 1"
          />
        </v-stepper-header>
        <v-stepper-window>
          <v-stepper-window-item v-for="(p,i) in processSteps" :key="i" :value="i+1">
            <v-row class="pa-6" align="center">
              <v-col cols="12" md="6">
                <h3 class="text-h5 mb-2">{{ p.title }}</h3>
                <p class="text-medium-emphasis mb-4">{{ p.description }}</p>
                <v-list lines="two" class="bg-transparent">
                  <v-list-item v-for="(it,j) in p.items" :key="j" :prepend-icon="it.icon" :title="it.title" :subtitle="it.subtitle" />
                </v-list>
              </v-col>
              <v-col cols="12" md="6" class="text-center">
                <v-icon size="96" :color="p.color">{{ p.icon }}</v-icon>
              </v-col>
            </v-row>
          </v-stepper-window-item>
        </v-stepper-window>
      </v-stepper>
    </section>

    <!-- TESTIMONIALS -->
    <section class="py-12">
      <div class="text-center mb-8">
        <h2 class="section-title">Success Stories</h2>
        <p class="muted">Real impact from real users</p>
      </div>
      <v-slide-group show-arrows>
        <v-slide-group-item v-for="(t,i) in testimonials" :key="i">
          <v-card width="340" class="ma-3" rounded="lg" elevation="2" hover>
            <v-card-text>
              <div class="italic">"{{ t.text }}"</div>
              <div class="chips mt-3">
                <v-chip v-for="(x,j) in t.toolsUsed" :key="j" size="x-small" variant="outlined" class="mr-1 mb-1">{{ x }}</v-chip>
              </div>
            </v-card-text>
            <v-divider />
            <v-card-actions>
              <v-avatar size="40" class="mr-3" color="primary" variant="tonal"><v-icon>mdi-account</v-icon></v-avatar>
              <div>
                <div class="font-weight-bold">{{ t.name }}</div>
                <div class="muted">{{ t.role }} • {{ t.result }}</div>
              </div>
            </v-card-actions>
          </v-card>
        </v-slide-group-item>
      </v-slide-group>
    </section>

    <!-- CTA -->
    <section class="py-12">
      <v-card color="primary" class="py-8 px-6 cta" rounded="lg">
        <v-row align="center">
          <v-col cols="12" md="8">
            <h2 class="text-h4 text-white mb-2">Start Your Career Transformation Today</h2>
            <p class="text-white mb-4">Access professional tools and resources to accelerate your growth</p>
            <v-btn color="white" class="mr-3 mb-2" rounded="lg" :to="{name:'SignUp'}">Get Started Free</v-btn>
            <v-btn color="white" variant="outlined" rounded="lg" class="mb-2" @click="scrollToTools">Browse Tools</v-btn>
          </v-col>
          <v-col cols="12" md="4" class="text-center"><v-icon size="84" color="white">mdi-rocket</v-icon></v-col>
        </v-row>
      </v-card>
    </section>

    <!-- RESOURCES -->
    <section class="py-12 bg-grey-lighten-4">
      <div class="text-center mb-8">
        <h2 class="section-title">Additional Resources</h2>
        <p class="muted">Helpful extras to support your journey</p>
      </div>
      <v-row>
        <v-col v-for="(r,i) in resources" :key="i" cols="12" md="6" lg="3">
          <v-card class="res" rounded="lg" elevation="1" hover>
            <v-card-text class="text-center">
              <v-icon size="40" color="primary" class="mb-2">{{ r.icon }}</v-icon>
              <h3 class="text-subtitle-1 mb-1">{{ r.title }}</h3>
              <p class="text-body-2 text-medium-emphasis mb-3">{{ r.description }}</p>
              <v-btn :color="r.color" variant="outlined" size="small">Explore</v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>
  </v-container>
</template>

<script>
export default {
  name: 'CareerTools',
  data: () => ({
    stats: [
      { value: '15+', label: 'Professional Tools' },
      { value: '50K+', label: 'Users Helped' },
      { value: '94%', label: 'Success Rate' },
      { value: '24/7', label: 'Access Available' }
    ],
    tools: [
      { title:'AI Job Matching', icon:'mdi-robot', color:'primary',
        description:'Smart matching between your skills and open roles.',
        features:['Personalized Matches','Skill Analysis','Culture Fit','Salary Estimates'],
        route:{ name:'AIJobMatch' } },
      { title:'CV Builder', icon:'mdi-file-document', color:'secondary',
        description:'ATS-friendly resumes with pro templates and tips.',
        features:['ATS Optimization','Templates','Suggestions','Export'],
        route:{ name:'CVBuilder' } },
      { title:'Skill Builder', icon:'mdi-school', color:'success',
        description:'Identify gaps and follow curated learning paths.',
        features:['Assessments','Learning Paths','Progress','Cert Prep'],
        route:{ name:'SkillBuilder' } },
      { title:'Career Quiz', icon:'mdi-help-circle', color:'info',
        description:'Discover strengths and ideal paths via assessment.',
        features:['Assessment','Strength Finder','Recommendations','Plan'],
        route:{ name:'Quiz' } }
    ],
    processSteps: [
      { title:'Assess', icon:'mdi-clipboard-check', color:'primary',
        description:'Understand where you are and what to improve.',
        items:[ {icon:'mdi-chart-box',title:'Skills Assessment',subtitle:'Spot strengths and gaps'},
                {icon:'mdi-target',title:'Goal Setting',subtitle:'Define clear objectives'},
                {icon:'mdi-account-search',title:'Market Analysis',subtitle:'Research roles & trends'} ] },
      { title:'Develop', icon:'mdi-brain', color:'secondary',
        description:'Build skills and experience intentionally.',
        items:[ {icon:'mdi-book-open',title:'Learning Paths',subtitle:'Curated resources'},
                {icon:'mdi-certificate',title:'Certification Prep',subtitle:'Get exam-ready'},
                {icon:'mdi-account-group',title:'Mentorship',subtitle:'Guidance from experts'} ] },
      { title:'Execute', icon:'mdi-rocket', color:'success',
        description:'Apply, interview, and negotiate with confidence.',
        items:[ {icon:'mdi-file-document',title:'Resume Building',subtitle:'Polished materials'},
                {icon:'mdi-microphone',title:'Interview Practice',subtitle:'Mock sessions'},
                {icon:'mdi-handshake',title:'Networking',subtitle:'Grow connections'} ] },
      { title:'Advance', icon:'mdi-trending-up', color:'warning',
        description:'Keep leveling up after you land the role.',
        items:[ {icon:'mdi-chart-line',title:'Performance',subtitle:'Track progress'},
                {icon:'mdi-cash',title:'Salary Growth',subtitle:'Plan raises'},
                {icon:'mdi-account-supervisor',title:'Leadership',subtitle:'Prep for management'} ] }
    ],
    testimonials: [
      { text:'The CV Builder landed me 3 interviews. ATS tips = gold.', name:'Sarah Chen', role:'Software Dev', result:'Hired at Google', toolsUsed:['CV Builder'] },
      { text:'AI Matching surfaced roles I’d never find. Spot on!', name:'Michael Rodriguez', role:'Product Manager', result:'+65% Salary', toolsUsed:['AI Job Matching'] },
      { text:'Skill Builder mapped my jump into data science.', name:'Jessica Williams', role:'Data Analyst', result:'Career Switch', toolsUsed:['Skill Builder','Career Quiz'] }
    ],
    resources: [
      { title:'Career Guides', icon:'mdi-book-open-variant', color:'primary', description:'Deep dives on paths and roles' },
      { title:'Industry Reports', icon:'mdi-chart-bar', color:'secondary', description:'Fresh trends & insights' },
      { title:'Webinars', icon:'mdi-video', color:'success', description:'Live & recorded sessions' },
      { title:'Templates', icon:'mdi-file-document-multiple', color:'info', description:'Resumes, cover letters, more' }
    ]
  }),
  methods: {
    scrollToTools() { this.$refs.toolsSection?.scrollIntoView({ behavior:'smooth' }) }
  }
}
</script>

<style scoped>
.career-tools { max-width: 1200px; margin: 0 auto; }
.hero {
  background: radial-gradient(1000px 360px at 50% -10%, rgba(var(--v-theme-primary), .08), transparent 60%),
              linear-gradient(135deg, rgba(var(--v-theme-primary), .05), rgba(var(--v-theme-secondary), .05));
  border-radius: 16px;
}
.section-title { font-weight: 800; font-size: clamp(1.6rem, 2.4vw, 2.1rem); }
.stat { font-weight: 800; font-size: clamp(1.6rem,2.4vw,2rem); color: rgb(var(--v-theme-primary)); }
.muted { color: rgba(0,0,0,.62) }
.tool { transition: transform .25s, box-shadow .25s; border: 1px solid rgba(0,0,0,.05) }
.tool:hover { transform: translateY(-6px); box-shadow: 0 14px 30px rgba(0,0,0,.12) !important }
.chips { display: flex; flex-wrap: wrap }
.res { transition: transform .25s, box-shadow .25s; border: 1px solid rgba(0,0,0,.06) }
.res:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,.1) !important }
.cta { background: linear-gradient(180deg, rgba(255,255,255,.06), transparent) }
@media (max-width: 600px) { .cta .v-btn { width: 100%; margin-right: 0 !important } }
</style>


