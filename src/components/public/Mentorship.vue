<template>
  <v-container class="mentorship">
    <!-- HERO -->
    <section class="hero text-center">
      <h1 class="title">Find Your Perfect Mentor</h1>
      <p class="subtitle">Connect with industry experts who can guide your career journey.</p>

      <!-- Search + chips -->
      <v-card class="searchbar" elevation="2" rounded="lg">
        <v-row align="center" no-gutters>
          <v-col cols="12" md="6" class="pr-md-2 mb-2 mb-md-0">
            <v-text-field
              v-model="q"
              variant="solo"
              density="comfortable"
              rounded="lg"
              prepend-inner-icon="mdi-magnify"
              placeholder="Search by skill, industry, or name…"
              hide-details
            />
          </v-col>
          <v-col cols="12" md="6" class="pl-md-2">
            <div class="chip-row">
              <v-chip
                v-for="c in catWithCounts"
                :key="c.id"
                class="mr-2 mb-2"
                :color="cat === c.id ? 'primary' : undefined"
                variant="flat"
                @click="cat = c.id"
              >
                {{ c.name }} <span class="chip-count">{{ c.count }}</span>
              </v-chip>
              <v-btn variant="text" color="primary" size="small" class="mb-2" @click="resetAll">Clear</v-btn>
            </div>
          </v-col>
        </v-row>
      </v-card>

      <!-- Quick filters -->
      <div class="filters-quick">
        <v-select
          v-model="sortBy"
          :items="sortOptions"
          label="Sort by"
          variant="outlined"
          density="comfortable"
          hide-details
          class="mr-2"
        />
        <v-select
          v-model="minRating"
          :items="ratingOpts"
          label="Min rating"
          variant="outlined"
          density="comfortable"
          hide-details
          class="mr-2"
        />
        <v-switch v-model="verifiedOnly" color="primary" hide-details inset label="Verified only" />
      </div>
    </section>

    <!-- RESULTS HEAD -->
    <section class="results-head">
      <div class="left">
        <h2 class="count">
          {{ results.length }} mentors
          <span v-if="cat !== 'all'" class="accent">in {{ catName(cat) }}</span>
        </h2>
      </div>
      <div class="right">
        <v-btn
          v-if="results.length < filteredAll.length"
          variant="outlined"
          size="large"
          color="primary"
          @click="loadMore"
        >
          Load more
        </v-btn>
      </div>
    </section>

    <!-- GRID -->
    <v-row v-if="results.length">
      <v-col v-for="m in results" :key="m.id" cols="12" sm="6" md="4" lg="3">
        <v-card class="mcard" :to="`/mentor/${m.id}`" elevation="2" rounded="lg">
          <div class="img-wrap">
            <v-img :src="img(`mentors/${m.image}`)" :alt="m.name" height="200" cover class="img" />
            <v-chip v-if="m.verified" class="badge" size="small" color="primary" variant="flat">
              <v-icon size="14" class="mr-1">mdi-check-decagram</v-icon> Verified
            </v-chip>
            <div class="price">${{ m.sessionRate }}/session</div>
          </div>

          <v-card-text class="pt-4">
            <div class="top-row">
              <h3 class="name">{{ m.name }}</h3>
              <v-chip size="small" variant="outlined" color="primary">{{ m.experience }} yrs</v-chip>
            </div>
            <div class="role">{{ m.title }}</div>
            <div class="company">{{ m.company }}</div>

            <div class="rate">
              <v-rating :model-value="m.rating" color="amber" density="compact" size="small" readonly half-increments />
              <span class="muted">({{ m.reviews }})</span>
            </div>

            <div class="tags">
              <v-chip
                v-for="(s, i) in m.specialties.slice(0, 2)"
                :key="i"
                size="small"
                variant="outlined"
                class="mr-1 mb-1"
              >{{ s }}</v-chip>
              <span v-if="m.specialties.length > 2" class="muted">
                +{{ m.specialties.length - 2 }} more
              </span>
            </div>

            <div class="availability">
              <v-chip
                v-for="(a, i) in m.availability.slice(0, 2)"
                :key="i"
                size="x-small"
                color="primary"
                variant="tonal"
                class="mr-1 mb-1"
              >{{ a }}</v-chip>
            </div>
          </v-card-text>

          <v-card-actions>
            <v-btn color="primary" block>View Profile</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- EMPTY -->
    <v-card v-else class="empty text-center py-12" elevation="0">
      <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-account-search</v-icon>
      <h3 class="mb-2">No mentors found</h3>
      <p class="muted mb-4">Try adjusting your search or filters.</p>
      <v-btn color="primary" @click="resetAll">Show all mentors</v-btn>
    </v-card>

    <!-- HOW IT WORKS -->
    <section class="how py-12">
      <div class="center mb-8">
        <h2 class="title-sm">How Mentorship Works</h2>
        <p class="subtitle-sm">Simple steps to connect with the right mentor</p>
      </div>
      <v-row>
        <v-col v-for="(s, i) in steps" :key="i" cols="12" md="4" class="text-center">
          <v-card class="step" elevation="0" rounded="lg">
            <div class="step-num">{{ i + 1 }}</div>
            <v-icon size="56" color="primary" class="mb-3">{{ s.icon }}</v-icon>
            <h3 class="mb-2">{{ s.title }}</h3>
            <p class="muted">{{ s.description }}</p>
          </v-card>
        </v-col>
      </v-row>
    </section>
  </v-container>
</template>

<script>
export default {
  name: 'Mentorship',
  data: () => ({
    q: '',
    cat: 'all',
    sortBy: 'rating',
    minRating: null,
    verifiedOnly: false,
    pageSize: 8,

    categories: [
      { id: 'all', name: 'All' },
      { id: 'technology', name: 'Technology' },
      { id: 'business', name: 'Business' },
      { id: 'design', name: 'Design' },
      { id: 'marketing', name: 'Marketing' },
      { id: 'career', name: 'Career Growth' }
    ],
    sortOptions: [
      { title: 'Top rating', value: 'rating' },
      { title: 'Experience (high → low)', value: 'exp' },
      { title: 'Price (low → high)', value: 'price' }
    ],
    ratingOpts: [
      { title: '4.5+', value: 4.5 },
      { title: '4.0+', value: 4.0 },
      { title: '3.5+', value: 3.5 },
      { title: '3.0+', value: 3.0 }
    ],
    steps: [
      { icon: 'mdi-account-search', title: 'Find Your Mentor', description: 'Browse experienced professionals across fields.' },
      { icon: 'mdi-calendar-check', title: 'Book a Session', description: 'Schedule at a time that works for both.' },
      { icon: 'mdi-handshake', title: 'Start Your Journey', description: 'Connect, learn, and grow faster.' }
    ],
    mentors: [
      { id: 1,  name: 'Sarah Johnson',    title: 'Senior Software Engineer', company: 'Tech Innovations Inc.', image: 'christina-wocintechchat-com-0Zx1bDv5BNY-unsplash.jpg', verified: true,  experience: 12, rating: 4.8, reviews: 142, specialties: ['JavaScript','React','Node.js','Career Growth','Interview Prep'], sessionRate: 85,  sessionDuration: 60, category: 'technology', availability: ['Weekdays','Evenings'] },
      { id: 2,  name: 'Michael Rodriguez', title: 'Lead Product Designer',   company: 'Creative Solutions',    image: 'craig-mckay-jmURdhtm7Ng-unsplash.jpg', verified: true,  experience: 8,  rating: 4.7, reviews: 89,  specialties: ['UI/UX','Figma','Product Strategy','Research'],          sessionRate: 75,  sessionDuration: 60, category: 'design',     availability: ['Weekdays','Weekends'] },
      { id: 3,  name: 'Emily Chen',        title: 'Data Science Manager',    company: 'Data Insights Co.',     image: 'houcine-ncib-B4TjXnI0Y2c-unsplash.jpg', verified: true,  experience: 10, rating: 4.9, reviews: 156, specialties: ['Python','ML','Viz','AI'],                     sessionRate: 95,  sessionDuration: 60, category: 'technology', availability: ['Weekdays','Mornings'] },
      { id: 4,  name: 'James Wilson',      title: 'DevOps Engineer',         company: 'Cloud Solutions Ltd.',  image: 'jake-nackos-IF9TK5Uy-KI-unsplash.jpg', verified: false, experience: 7,  rating: 4.5, reviews: 67,  specialties: ['AWS','Kubernetes','CI/CD','Infra'],                sessionRate: 70,  sessionDuration: 45, category: 'technology', availability: ['Weekdays','Evenings'] },
      { id: 5,  name: 'Lisa Thompson',     title: 'Marketing Director',      company: 'Brand Visionaries',     image: 'jonas-kakaroto-mjRwhvqEC0U-unsplash.jpg', verified: true,  experience: 15, rating: 4.6, reviews: 112, specialties: ['Digital','Brand','Social','Content'],         sessionRate: 90,  sessionDuration: 60, category: 'marketing',  availability: ['Weekdays'] },
      { id: 6,  name: 'David Kim',         title: 'Startup Founder',         company: 'Innovate Labs',         image: 'sergio-de-paula-c_GmwfHBDzk-unsplash.jpg', verified: true,  experience: 12, rating: 4.8, reviews: 94,  specialties: ['Entrepreneurship','Funding','Strategy','Startups'], sessionRate: 100, sessionDuration: 60, category: 'business',   availability: ['Weekends','Evenings'] },
      { id: 7,  name: 'Maria Gonzalez',    title: 'HR Director',             company: 'Talent First Inc.',     image: 'stefan-stefancik-QXevDflbl8A-unsplash.jpg', verified: true,  experience: 18, rating: 4.7, reviews: 128, specialties: ['Transition','Resume','Interview','HR'],       sessionRate: 80,  sessionDuration: 45, category: 'career',     availability: ['Weekdays','Mornings'] },
      { id: 8,  name: 'Robert Zhang',      title: 'Product Manager',         company: 'Tech Giant Inc.',       image: 'vicky-hladynets-C8Ta0gwPbQg-unsplash.jpg', verified: false, experience: 9,  rating: 4.4, reviews: 76,  specialties: ['PM','Agile','Roadmap','Leadership'],              sessionRate: 85,  sessionDuration: 60, category: 'business',   availability: ['Weekdays'] }
    ]
  }),
  computed: {
    // category chips with counts
    catWithCounts() {
      const counts = this.mentors.reduce((acc, m) => {
        acc[m.category] = (acc[m.category] || 0) + 1
        return acc
      }, {})
      const all = this.mentors.length
      return this.categories.map(c => ({
        ...c,
        count: c.id === 'all' ? all : (counts[c.id] || 0)
      }))
    },
    // core filtering + sorting
    filteredAll() {
      const q = this.q.trim().toLowerCase()
      return this.mentors
        .filter(m => (this.cat === 'all' || m.category === this.cat))
        .filter(m => !this.minRating || m.rating >= this.minRating)
        .filter(m => !this.verifiedOnly || m.verified)
        .filter(m => !q || [m.name, m.title, m.company, ...m.specialties].some(v => v.toLowerCase().includes(q)))
        .sort((a, b) => {
          if (this.sortBy === 'rating') return b.rating - a.rating
          if (this.sortBy === 'exp') return b.experience - a.experience
          if (this.sortBy === 'price') return a.sessionRate - b.sessionRate
          return 0
        })
    },
    // paginate (Load more)
    results() {
      return this.filteredAll.slice(0, this.pageSize)
    }
  },
  methods: {
    img(p) { return `/images/${p}` },
    catName(id) {
      return (this.categories.find(c => c.id === id) || {}).name || 'All'
    },
    resetAll() {
      this.q = ''
      this.cat = 'all'
      this.minRating = null
      this.verifiedOnly = false
      this.sortBy = 'rating'
      this.pageSize = 8
    },
    loadMore() { this.pageSize += 8 }
  }
}
</script>

<style scoped>
/* layout */
.mentorship { padding-block: 24px 48px; }
.center { display: flex; align-items: center; justify-content: center; }

/* hero */
.hero {
  background: linear-gradient(135deg, rgba(var(--v-theme-primary), .06), rgba(var(--v-theme-secondary), .06));
  border-radius: 16px;
  padding: 32px 16px;
}
.title { font-weight: 800; margin-bottom: 6px; }
.subtitle { opacity: .75; margin-bottom: 18px; }
.searchbar { max-width: 980px; margin: 0 auto; padding: 14px; }
.chip-row { display: flex; flex-wrap: wrap; align-items: center; }
.chip-count { margin-left: .5ch; opacity: .8; font-size: .85em; }
.filters-quick { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; margin-top: 14px; }

/* head */
.results-head { display: flex; align-items: center; justify-content: space-between; margin: 24px 4px 16px; }
.count { font-size: clamp(1.2rem, 2.5vw, 1.6rem); font-weight: 700; margin: 0; }
.accent { color: rgb(var(--v-theme-primary)); margin-left: .35rem; }

/* mentor card */
.mcard { transition: transform .25s ease, box-shadow .25s ease; height: 100%; }
.mcard:hover { transform: translateY(-6px); box-shadow: 0 14px 36px rgba(0,0,0,.12) !important; }
.img-wrap { position: relative; }
.img { border-top-left-radius: 12px; border-top-right-radius: 12px; }
.badge { position: absolute; top: 10px; left: 10px; }
.price {
  position: absolute; bottom: 10px; right: 10px;
  background: rgba(0,0,0,.6); color: #fff; padding: 4px 10px;
  border-radius: 9999px; font-size: .85rem;
}
.top-row { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 6px; }
.name { font-size: 1.05rem; font-weight: 700; margin: 0; }
.role { color: rgb(var(--v-theme-primary)); margin-bottom: 2px; }
.company, .muted { opacity: .7; }
.rate { display: flex; align-items: center; gap: 6px; margin: 6px 0 8px; }
.tags, .availability { display: flex; flex-wrap: wrap; align-items: center; }

/* steps */
.how { background: #f8fafc; border-radius: 16px; padding-inline: 12px; }
.title-sm { font-weight: 800; margin: 0; }
.subtitle-sm { opacity: .75; }
.step { padding: 28px 20px; height: 100%; }
.step-num {
  width: 40px; height: 40px; border-radius: 50%;
  background: rgb(var(--v-theme-primary)); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; margin: 0 auto 12px;
}

/* empty */
.empty { background: rgba(0,0,0,.02); border-radius: 16px; }

/* inverse muted (on primary bg) */
.muted-inverse { opacity: .9; }

/* responsive */
@media (max-width: 600px) {
  .filters-quick { justify-content: stretch; }
}
</style>
