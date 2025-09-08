<template>
  <div class="homepage">
    <!-- HERO -->
    <v-parallax :src="img('hero-bg.jpg')" height="680">
      <div class="overlay">
        <v-container>
          <v-row>
            <v-col cols="12" md="6">
              <div class="badge">AI-Powered Career Platform</div>
              <h1 class="title">Find Your Dream Job With Intelligent Matching</h1>
              <p class="subtitle">JobPulseAI connects you with perfect opportunities, mentors, and skills training.</p>

              <div class="actions">
                <v-btn color="primary" size="x-large" rounded="lg" :to="{ name:'JobListing' }">
                  <v-icon start>mdi-briefcase-search</v-icon>Explore Jobs
                </v-btn>
                <v-btn variant="outlined" color="white" size="x-large" rounded="lg" :to="{ name:'SignUp' }">
                  <v-icon start>mdi-rocket</v-icon>Launch Career
                </v-btn>
              </div>

              <div class="stats">
                <div v-for="s in stats" :key="s.label" class="stat">
                  <span class="value">{{ s.value }}</span><span class="label">{{ s.label }}</span>
                </div>
              </div>
            </v-col>

            <v-col cols="12" md="6" class="text-center">
              <v-img :src="img('hero-illustration.png')" max-width="500" class="float" />
            </v-col>
          </v-row>
        </v-container>
      </div>
    </v-parallax>

    <!-- SHOWCASE -->
    <section class="py-10 bg-white">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" lg="10">
            <v-sheet rounded="xl" elevation="8" class="showcase">
              <v-img :src="img('ben-rosett-WdJkXFQ4VHY-unsplash.jpg')" height="420" cover class="rounded-xl" />
              <div class="showcase-caption"><v-icon size="18" class="mr-2">mdi-sparkles</v-icon>Crafted for Students & Early Careers — clean, fast, and powerful.</div>
            </v-sheet>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- TRUSTED -->
    <section class="py-10 bg-white text-center">
      <p class="label">Trusted by professionals at</p>
      <v-slide-group show-arrows class="partners">
        <v-slide-group-item v-for="p in partners" :key="p.name">
          <div class="partner-cell">
            <v-img :src="img(p.logo)" height="56" width="160" class="partner-logo object-contain mx-8" />
          </div>
        </v-slide-group-item>
      </v-slide-group>
    </section>

    <!-- BENEFITS -->
    <section class="py-14 bg-white text-center">
      <h2 class="section-title">Your Career Transformation Starts Here</h2>
      <p class="section-subtitle">We provide everything you need to land your ideal role and grow professionally</p>
      <v-row class="mt-8">
        <v-col v-for="b in benefits" :key="b.title" cols="12" md="4">
          <div class="card-base">
            <v-icon size="40">{{ b.icon }}</v-icon>
            <h3>{{ b.title }}</h3><p>{{ b.description }}</p>
          </div>
        </v-col>
      </v-row>
    </section>

    <!-- HOW IT WORKS -->
    <section class="py-14 bg-light text-center">
      <h2 class="section-title">How JobPulseAI Works</h2>
      <p class="section-subtitle">Three simple steps to success</p>
      <v-row class="mt-8">
        <v-col v-for="(s,i) in steps" :key="s.title" cols="12" md="4">
          <div class="card-base">
            <div class="number">{{ i + 1 }}</div>
            <v-icon size="40">{{ s.icon }}</v-icon>
            <h3>{{ s.title }}</h3><p>{{ s.description }}</p>
          </div>
        </v-col>
      </v-row>
      <v-btn color="primary" size="x-large" rounded="lg" class="mt-8" :to="{ name:'SignUp' }">
        Start Your Journey <v-icon end>mdi-arrow-right</v-icon>
      </v-btn>
    </section>

    <!-- FEATURES -->
    <section class="py-14 text-center">
      <h2 class="section-title">Powerful Features</h2>
      <p class="section-subtitle">Designed to give you a competitive edge</p>
      <v-row class="mt-8">
        <v-col v-for="f in features" :key="f.title" cols="12" md="4">
          <v-card elevation="0" class="card-base">
            <v-img :src="img(f.image)" height="200" cover />
            <v-card-title>{{ f.title }}</v-card-title>
            <v-card-text>{{ f.description }}</v-card-text>
            <v-card-actions><v-btn color="primary" variant="text" :to="f.link">Explore Feature</v-btn></v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- TESTIMONIALS -->
    <section class="py-14 testimonials text-center">
      <div class="bg" :style="{ backgroundImage: 'url(' + img('success-stories-bg.jpg') + ')' }"></div>
      <div class="veil"></div>
      <v-container>
        <h2 class="section-title text-white">Success Stories</h2>
        <p class="section-subtitle text-white-70">Real people. Real results.</p>
        <v-row class="mt-8">
          <v-col v-for="t in testimonials" :key="t.name" cols="12" md="6" lg="3">
            <v-card elevation="6" class="card-base testimonial">
              <v-img :src="img(t.photo)" height="200" cover class="testimonial-photo">
                <template #placeholder><div class="skeleton"/></template>
              </v-img>
              <v-card-text class="testimonial-quote"><span class="quote">“</span>{{ t.text }}<span class="quote">”</span></v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <v-parallax :src="img('cta-bg.jpg')" height="380">
      <div class="overlay center">
        <div>
          <h2 class="cta-title">Ready to Transform Your Career?</h2>
          <p class="cta-subtitle">Join thousands who found jobs with JobPulseAI</p>
          <v-btn color="primary" size="x-large" rounded="lg" class="mr-4" :to="{ name:'SignUp' }">
            <v-icon start>mdi-account-plus</v-icon>Create Free Account
          </v-btn>
          <v-btn variant="outlined" color="white" size="x-large" rounded="lg" :to="{ name:'JobListing' }">
            <v-icon start>mdi-magnify</v-icon>Browse Jobs
          </v-btn>
        </div>
      </div>
    </v-parallax>
  </div>
</template>

<script setup>
const img = (f) => `/images/home/${f}`

const stats = [
  { value: '10K+', label: 'Jobs Posted' },
  { value: '5K+',  label: 'Hired' },
  { value: '98%',  label: 'Success Rate' }
]

const benefits = [
  { icon:'mdi-robot',          title:'AI Matching',  description:'Advanced algorithms match you with ideal jobs.' },
  { icon:'mdi-account-group',  title:'Mentorship',   description:'Learn from industry experts and leaders.' },
  { icon:'mdi-school',         title:'Skill Builder',description:'Curated paths to build in-demand skills.' }
]

const steps = [
  { icon:'mdi-account-details', title:'Create Profile', description:'Share your skills & goals.' },
  { icon:'mdi-auto-fix',        title:'AI Recs',         description:'Tailored job & mentor suggestions.' },
  { icon:'mdi-check-circle',    title:'Apply & Succeed', description:'Track your applications & progress.' }
]

const features = [
  { title:'Smart Job Matching', description:'AI finds roles suited to you.', image:'nasa-Q1p7bh3SHj8-unsplash.jpg', link:{ name:'AIJobMatch' } },
  { title:'Career Guidance',    description:'Get advice from top mentors.',  image:'the-jopwell-collection-GB4ScXwxNGI-unsplash.jpg', link:{ name:'Mentorship' } },
  { title:'Skill Builder',      description:'Learn and grow professionally.', image:'flipsnack-Hp4RPL_Z6wE-unsplash.jpg', link:{ name:'SkillBuilder' } }
]

const testimonials = [
  { text:'JobPulseAI helped me transition into tech.',            name:'Sarah Johnson',   photo:'aiony-haust-3TLl_97HNJo-unsplash.jpg' },
  { text:'I found my dream job in 3 weeks!',                     name:'Michael Chen',    photo:'alexander-hipp-iEEBWgY_6lA-unsplash.jpg' },
  { text:'The skill builder gave me confidence.',                 name:'David Johnson',   photo:'albert-dera-ILip77SbmOE-unsplash.jpg' },
  { text:'My mentor helped me negotiate +25% salary!',            name:'David Martinez',  photo:'mubariz-mehdizadeh-t3zrEm88ehc-unsplash.jpg' }
]

const partners = [
  { name:'Safaricom', logo:'SAF-MAIN-LOGO-400x280.png' },
  { name:'Samsung',   logo:'samsung-01-1-400x280.png' },
  { name:'IBM',       logo:'IBM_logo_in-400x280.jpg' },
  { name:'Google',    logo:'Google-02-01-400x280.png' },
  { name:'Deloitte',  logo:'deloitte-01-400x280 (1).png' },
  { name:'Ericsson',  logo:'Ericsson-01-400x280.png' }
]
</script>

<style scoped>
.homepage{ overflow-x:hidden }
.overlay{ background:rgba(0,0,0,.65); color:#fff; padding:3rem; display:flex; align-items:center; min-height:100% }
.center{ justify-content:center; text-align:center }
.badge{ background:#4dd0e1; padding:.5rem 1rem; border-radius:9999px; margin-bottom:1rem; display:inline-block }
.title{ font-size:2.6rem; font-weight:800; margin:.2rem 0 1rem }
.subtitle{ opacity:.92; margin-bottom:1.5rem }
.actions .v-btn{ margin:0 .7rem .7rem 0 }
.stats{ display:flex; gap:1.5rem; margin-top:1.4rem }
.stat{ display:flex; flex-direction:column }
.value{ font-size:1.5rem; font-weight:800; color:#4dd0e1 }

.showcase{ position:relative; overflow:hidden }
.showcase-caption{ position:absolute; left:16px; bottom:16px; background:rgba(0,0,0,.55); color:#fff; padding:10px 14px; border-radius:12px; font-weight:600 }

.section-title{ font-size:2rem; font-weight:800; margin-bottom:.4rem }
.section-subtitle{ opacity:.75; max-width:620px; margin:0 auto }
.card-base{ padding:1.6rem; border-radius:16px; box-shadow:0 8px 20px rgba(0,0,0,.08); background:#fff; transition:.25s }
.card-base:hover{ transform:translateY(-6px) }
.number{ width:40px; height:40px; border-radius:50%; background:#4dd0e1; color:#fff; display:flex; align-items:center; justify-content:center; margin:0 auto 12px }

.partners{ align-items:center }
.partner-cell{ display:flex; align-items:center; justify-content:center; height:78px }
.partner-logo{ filter:grayscale(1); opacity:.75; transition:.25s }
.partner-logo:hover{ filter:none; opacity:1; transform:scale(1.05) }
.object-contain :deep(img), .object-contain img{ object-fit:contain!important }

.testimonials{ position:relative; color:#fff; isolation:isolate }
.testimonials .bg{ position:absolute; inset:0; background-size:cover; background-position:center; filter:brightness(.6); z-index:-2 }
.testimonials .veil{ position:absolute; inset:0; background:radial-gradient(ellipse at center, rgba(0,0,0,.15), rgba(0,0,0,.55)); z-index:-1 }
.text-white{ color:#fff } .text-white-70{ color:rgba(255,255,255,.85) }
.testimonial{ background:rgba(255,255,255,.96); overflow:hidden }
.skeleton{ width:100%; height:100%; background:linear-gradient(90deg,#eee 25%,#f5f5f5 37%,#eee 63%); background-size:400% 100%; animation:shimmer 1.4s ease infinite }
@keyframes shimmer{ 0%{background-position:100% 0} 100%{background-position:-100% 0} }
.testimonial-quote{ font-size:.98rem; line-height:1.6; padding:1.2rem }
.quote{ font-size:1.5rem; color:#4dd0e1; font-weight:800; margin:0 .25rem }

.cta-title{ font-size:2.2rem; font-weight:800; margin-bottom:.4rem }
.cta-subtitle{ opacity:.9; margin-bottom:1.1rem }

.float{ animation:float 6s ease-in-out infinite }
@keyframes float{ 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }

@media (max-width:600px){
  .title{ font-size:2rem }
  .stats{ flex-direction:column; align-items:center }
  .partner-cell{ height:64px }
}
</style>

