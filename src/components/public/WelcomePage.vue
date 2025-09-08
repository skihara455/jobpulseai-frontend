<template>
  <main class="welcome-page" aria-labelledby="hero-title">
    <!-- Hero -->
    <section
      class="welcome-hero"
      :style="{
        backgroundImage: heroBg,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat'
      }"
    >
      <div class="hero-content">
        <h1 id="hero-title">Welcome to <span>JobPulseAI</span></h1>
        <p>Your AI-powered gateway to Decent Work and Economic Growth.</p>
        <RouterLink to="/home" class="cta-button">Explore the Platform</RouterLink>
      </div>
    </section>

    <!-- Sponsors -->
    <section class="sponsors" aria-labelledby="sponsors-title">
      <div class="container">
        <h2 id="sponsors-title" class="sponsors-heading">Trusted by Industry Leaders</h2>
        <div class="sponsors-grid">
          <div v-for="(sponsor, index) in sponsors" :key="index" class="sponsor-item">
            <v-img
              :src="sponsor.image"
              :alt="sponsor.name + ' logo'"
              :title="sponsor.name"
              max-width="160"
              max-height="60"
              contain
              eager
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Mission -->
    <section class="mission" aria-labelledby="mission-title">
      <div class="container">
        <h2 id="mission-title">Our Mission</h2>
        <p>
          We empower job seekers and employers to connect, grow, and succeed—leveraging smart AI tools
          in alignment with Sustainable Development Goal 8.
        </p>
      </div>
    </section>

    <!-- Features -->
    <section class="features" aria-labelledby="features-title">
      <div class="container">
        <h2 class="sr-only" id="features-title">Key Features</h2>
        <div class="features-grid">
          <article v-for="(f, i) in features" :key="i" class="feature-box">
            <div class="icon" aria-hidden="true">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'

// Use BASE_URL so it works on subpath deployments.
// Image should be at: public/images/sean-pollock-PhYq704ffdA-unsplash.jpg
const heroBg = computed(
  () => `url('${import.meta.env.BASE_URL}images/sean-pollock-PhYq704ffdA-unsplash.jpg')`
)

const features = [
  { icon: '🧠', title: 'AI Job Matching', desc: 'Precision-driven matches that align your skills to real opportunities.' },
  { icon: '📄', title: 'CV Builder', desc: 'Elegant, recruiter-approved CV templates—customized in minutes.' },
  { icon: '🤝', title: 'Mentorship', desc: 'Expert guidance from industry leaders to accelerate your career path.' },
]

const sponsors = [
  { name: 'TechCorp',                image: '/images/sponsors/Association-of-African-Universities.webp' },
  { name: 'InnovateCo',              image: '/images/sponsors/association-of-commonwealth-universities.webp' },
  { name: 'FutureLabs',              image: '/images/sponsors/enel-foundation.webp' },
  { name: 'IESE Business School',    image: '/images/sponsors/IESE_BusinessSchool.webp' },
  { name: 'Lagos Business School',   image: '/images/sponsors/Lagos_Business_School.webp' },
  { name: 'VisionaryFund',           image: '/images/sponsors/visionaryfund.png' }
]
</script>

<!-- GLOBAL FIXES -->
<style>
html, body, #app {
  margin: 0 !important;
  padding: 0 !important;
  height: 100%;
}
.v-application .v-main,
.v-application .v-main__wrap {
  padding: 0 !important; /* removes Vuetify default page padding */
}
</style>

<!-- COMPONENT STYLES -->
<style scoped>
.welcome-page { overflow-x: hidden; display: block; padding: 0; }

/* HERO — full-bleed, full-height */
.welcome-hero {
  margin-inline: calc(50% - 50vw);
  width: 100vw;
  min-height: 100dvh; /* reliable viewport height */
  display: grid;
  place-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  background-color: #000;
}

/* Overlay */
.welcome-hero::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6));
  z-index: 0;
}

.hero-content {
  max-width: 820px;
  padding-top: 2rem;
  position: relative;
  z-index: 1;
}

.hero-content h1 {
  font-size: clamp(2.5rem, 6vw, 4rem);
  margin-bottom: 1rem;
  color: #fff;
  line-height: 1.2;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}

.hero-content h1 span {
  color: var(--v-theme-primary, #4dd0e1);
  display: block;
}

.hero-content p {
  font-size: clamp(1.1rem, 3vw, 1.3rem);
  margin-bottom: 2rem;
  color: rgba(255,255,255,.95);
  line-height: 1.6;
  text-shadow: 0 1px 2px rgba(0,0,0,0.4);
}

/* CTA */
.cta-button {
  display: inline-block;
  padding: 1rem 2.5rem;
  background: var(--v-theme-primary, #4dd0e1);
  color: #1a1a2e;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  transition: transform .25s ease, box-shadow .25s ease, background-color .25s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}
.cta-button:hover {
  background: #fff;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,.3);
}
.cta-button:focus-visible {
  outline: 3px solid var(--v-theme-primary, #4dd0e1);
  outline-offset: 3px;
}

/* Sponsors */
.sponsors {
  padding: 4rem 1.5rem;
  background: #f8f9fa;
  text-align: center;
}
.sponsors-heading {
  font-size: 1.8rem;
  color: #1a1a2e;
  margin-bottom: 2.5rem;
  position: relative;
  display: inline-block;
}
.sponsors-heading::after {
  content: '';
  position: absolute;
  bottom: -10px; left: 50%;
  transform: translateX(-50%);
  width: 60px; height: 3px;
  background: var(--v-theme-primary, #4dd0e1);
}
.sponsors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2.5rem;
  max-width: 1000px;
  margin: 0 auto;
  align-items: center;
}
.sponsor-item {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80px;
  filter: grayscale(100%);
  opacity: 0.7;
  transition: all 0.3s ease;
}
.sponsor-item:hover {
  filter: grayscale(0%);
  opacity: 1;
  transform: scale(1.05);
}

/* Mission */
.mission {
  padding: 5rem 1.5rem;
  background: var(--v-theme-background, #f5faff);
  text-align: center;
}
.mission .container { max-width: 800px; margin: 0 auto; }
.mission h2 {
  font-size: 2.2rem;
  color: #1a1a2e;
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;
}
.mission h2::after {
  content: '';
  position: absolute;
  bottom: -10px; left: 50%;
  transform: translateX(-50%);
  width: 60px; height: 3px;
  background: var(--v-theme-primary, #4dd0e1);
}
.mission p { font-size: 1.1rem; color: #555; line-height: 1.7; }

/* Features */
.features { padding: 5rem 1.5rem; background: #fff; }
.container { max-width: 1200px; margin: 0 auto; }
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
}
.feature-box {
  background: #f9faff;
  padding: 2.5rem 2rem;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0,0,0,.05);
  text-align: center;
  transition: transform .25s ease, box-shadow .25s ease;
}
.feature-box:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0,0,0,.1);
}
.feature-box .icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  color: var(--v-theme-primary, #4dd0e1);
}
.feature-box h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #1a1a2e;
}
.feature-box p { color: #666; line-height: 1.6; }

/* Accessibility */
.sr-only {
  position: absolute !important;
  height: 1px; width: 1px;
  overflow: hidden;
  clip: rect(1px, 1px, 1px, 1px);
  white-space: nowrap;
}

/* Mobile + performance */
@media (prefers-reduced-motion: reduce) {
  .cta-button, .feature-box, .sponsor-item { transition: none !important; }
}
</style>
    
