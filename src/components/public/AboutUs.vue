<template>
  <div class="about-us">
    <!-- HERO -->
    <v-parallax height="460" src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1771&q=80">
      <div class="overlay">
        <div class="hero-content">
          <h1 class="hero-title">About JobPulseAI</h1>
          <p class="hero-subtitle">Connecting talent with opportunity through innovation</p>
        </div>
      </div>
    </v-parallax>

    <!-- MISSION -->
    <section class="section gradient">
      <v-container>
        <v-row align="center">
          <v-col cols="12" md="6">
            <h2 class="title">Our Mission</h2>
            <p class="body">At JobPulseAI, we leverage AI to match professionals with opportunities that fit their skills, passions, and goals.</p>
            <p class="body">Everyone deserves a career they love. We break down job-market barriers with innovative tech and personalized guidance.</p>

            <div class="stats">
              <div v-for="s in stats" :key="s.title" class="stat card">
                <div class="stat-num">{{ s.number }}</div>
                <div class="stat-title">{{ s.title }}</div>
              </div>
            </div>
          </v-col>

          <v-col cols="12" md="6" class="text-center">
            <v-img class="mission-img" height="360" contain
              src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1769&q=80" />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- VALUES -->
    <section class="section">
      <v-container>
        <div class="center mb-8">
          <h2 class="title">Our Values</h2>
          <p class="subtitle">The principles that guide everything we do</p>
        </div>

        <v-row>
          <v-col v-for="v in values" :key="v.title" cols="12" md="4" class="d-flex">
            <v-card class="card text-center pa-6" hover>
              <v-icon size="56" :color="v.color" class="mb-3">{{ v.icon }}</v-icon>
              <h3 class="h3">{{ v.title }}</h3>
              <p class="muted">{{ v.description }}</p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- TEAM -->
    <section class="section soft">
      <v-container>
        <div class="center mb-8">
          <h2 class="title">Leadership Team</h2>
          <p class="subtitle">The passionate people driving our mission forward</p>
        </div>

        <v-row>
          <v-col v-for="m in team" :key="m.name" cols="12" sm="6" md="3" class="d-flex">
            <v-card flat class="text-center team-card pa-4">
              <v-avatar size="120" class="mb-3"><v-img :src="m.image" /></v-avatar>
              <h3 class="h3">{{ m.name }}</h3>
              <p class="accent">{{ m.role }}</p>
              <p class="muted small">{{ m.bio }}</p>
              <div>
                <v-btn v-for="s in m.social" :key="s.icon" :href="s.link" icon size="small" target="_blank" class="mx-1">
                  <v-icon size="18">{{ s.icon }}</v-icon>
                </v-btn>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- TIMELINE -->
    <section class="section">
      <v-container>
        <div class="center mb-8">
          <h2 class="title">Our Journey</h2>
          <p class="subtitle">Milestones in our growth and impact</p>
        </div>

        <v-timeline align-top density="compact">
          <v-timeline-item v-for="(m,i) in milestones" :key="i" :color="m.color" size="small">
            <template #opposite><span class="year" :class="`text-${m.color}`">{{ m.year }}</span></template>
            <v-card class="elevation-2">
              <v-card-title class="h4">{{ m.title }}</v-card-title>
              <v-card-text class="muted">{{ m.description }}</v-card-text>
            </v-card>
          </v-timeline-item>
        </v-timeline>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="cta">
      <v-container>
        <v-card color="primary" dark class="cta-card py-8 px-6 text-center">
          <h2 class="cta-title mb-2">Join Our Mission</h2>
          <p class="cta-text mb-5">Looking for your next role or hiring great talent? We’re here to help.</p>
          <div class="d-flex justify-center flex-wrap">
            <v-btn size="large" color="white" class="mr-3 mb-2" to="/signup">Get Started</v-btn>
            <v-btn size="large" variant="outlined" color="white" class="mb-2" to="/contact">Contact Us</v-btn>
          </div>
        </v-card>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const stats = [
  { number: '100K+', title: 'Active Users' },
  { number: '50K+', title: 'Jobs Posted' },
  { number: '30+',   title: 'Countries' },
  { number: '95%',   title: 'Success Rate' }
]
const values = [
  { icon:'mdi-heart',     title:'Passion',    color:'red',   description:'We help people find fulfilling careers and businesses find exceptional talent.' },
  { icon:'mdi-lightbulb', title:'Innovation', color:'amber', description:'We push boundaries with AI solutions that transform job search.' },
  { icon:'mdi-shield',    title:'Integrity',  color:'blue',  description:'We uphold honesty, transparency, and ethical practices.' }
]
const team = [
  { name:'Sarah Johnson',  role:'CEO & Founder',   bio:'Former tech executive with 15+ years in HR tech', image:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=774&q=80',  social:[{icon:'mdi-linkedin',link:'#'},{icon:'mdi-twitter',link:'#'}] },
  { name:'Michael Chen',   role:'CTO',             bio:'AI & ML expert from Stanford',                    image:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=1770&q=80', social:[{icon:'mdi-linkedin',link:'#'},{icon:'mdi-github',link:'#'}] },
  { name:'Emma Rodriguez', role:'Head of Product', bio:'Product leader from top tech companies',          image:'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=761&q=80',  social:[{icon:'mdi-linkedin',link:'#'},{icon:'mdi-instagram',link:'#'}] },
  { name:'David Kim',      role:'Head of Growth',  bio:'Marketing expert building inclusive communities', image:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=774&q=80',  social:[{icon:'mdi-linkedin',link:'#'},{icon:'mdi-twitter',link:'#'}] }
]
const milestones = [
  { year:'2020', title:'Company Founded',    description:'Launched with a vision to transform career connectivity.', color:'primary' },
  { year:'2021', title:'AI Matching Engine', description:'Built a proprietary algorithm for smarter job matching.',   color:'green'   },
  { year:'2022', title:'Series A Funding',   description:'Secured $10M to expand platform capabilities.',            color:'orange'  },
  { year:'2023', title:'Global Expansion',   description:'Launched in 15 new countries across 3 continents.',        color:'red'     },
  { year:'2024', title:'Mobile App Launch',  description:'Released an award-winning mobile experience.',             color:'purple'  }
]
</script>

<style scoped>
:root{ --ink:#1a1a2e; --muted:#666; --accent:#4dd0e1; }
.about-us{ overflow-x:hidden }

/* HERO */
.overlay{ position:absolute; inset:0; background:rgba(0,0,0,.5); display:grid; place-items:center }
.hero-content{ text-align:center; padding:0 16px; }
.hero-title{ color:#fff; font-size:3rem; font-weight:800; margin:0 0 .4rem; animation:fadeUp .6s ease }
.hero-subtitle{ color:#fff; opacity:.92; font-size:1.15rem; animation:fadeUp .75s ease }

/* SECTIONS */
.section{ padding:3rem 0 }
.gradient{ background:linear-gradient(135deg,#f5f7fa 0%,#c3cfe2 100%) }
.soft{ background:#f8f9fa }
.center{text-align:center}
.title{ color:var(--ink); font-size:2rem; font-weight:800; margin:0 0 .8rem }
.subtitle{ color:var(--muted); margin:0 }
.body{ color:#444; line-height:1.7; margin:.5rem 0 0 }

/* CARDS / UTIL */
.card{ border-radius:14px; box-shadow:0 6px 16px rgba(0,0,0,.08); transition:transform .2s, box-shadow .2s; background:#fff }
.card:hover{ transform:translateY(-3px); box-shadow:0 12px 28px rgba(0,0,0,.12) }
.h3{ margin:.2rem 0; color:var(--ink); font-weight:700 }
.h4{ font-weight:700; color:var(--ink) }
.muted{ color:var(--muted) }
.small{ font-size:.9rem }
.accent{ color:var(--accent); font-weight:600 }

/* Mission */
.mission-img{ border-radius:12px; box-shadow:0 16px 36px rgba(0,0,0,.1) }
.stats{ display:grid; grid-template-columns:repeat(2,1fr); gap:1rem; margin-top:1rem }
.stat{ padding:1rem }
.stat-num{ font-size:1.8rem; font-weight:800; color:var(--accent); line-height:1 }
.stat-title{ color:#777 }

/* Team */
.team-card{ background:transparent!important }

/* Timeline */
.year{ font-weight:800 }
.v-card__text.muted{ line-height:1.55 }

/* CTA */
.cta{ background:linear-gradient(135deg,#667eea 0%,#764ba2 100%); padding:3rem 0 }
.cta-card{ border-radius:18px }
.cta-title{ font-size:2rem; font-weight:800 }
.cta-text{ max-width:620px; margin:0 auto; opacity:.95 }

/* Animations */
@keyframes fadeUp{ from{opacity:0; transform:translateY(18px)} to{opacity:1; transform:translateY(0)} }

/* Responsive */
@media (max-width:960px){
  .hero-title{ font-size:2.4rem }
  .title{ font-size:1.8rem }
  .stats{ grid-template-columns:1fr }
}
@media (max-width:600px){
  .hero-title{ font-size:2rem }
}
</style>
