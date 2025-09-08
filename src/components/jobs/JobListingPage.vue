<template>
  <section class="job-listing-page">
    <!-- Header -->
    <div class="page-header">
      <h1>Explore Opportunities</h1>
      <p>Find your dream job from over 100 industries and specializations</p>
    </div>

    <!-- Filters -->
    <div class="filters">
      <input type="text" v-model="searchTerm" placeholder="Search job titles, companies..." />
      <select v-model="selectedCategory">
        <option value="">All Categories</option>
        <option v-for="category in categories" :key="category" :value="category">
          {{ category }}
        </option>
      </select>
    </div>

    <!-- Job Cards Grid -->
    <div class="job-categories">
      <template v-if="Object.keys(filteredJobsByCategory).length > 0">
        <div class="category-group" v-for="(jobs, category) in filteredJobsByCategory" :key="category">
          <h2>{{ category }}</h2>
          <div class="job-grid">
            <div class="job-card" v-for="job in jobs" :key="job.id">
              <div class="job-header">
                <h3>{{ job.title }}</h3>
                <p class="company">{{ job.company }}</p>
              </div>
              <div class="job-body">
                <p class="description">{{ job.description }}</p>
                <router-link :to="`/job/${job.id}`" class="view-details">View Details →</router-link>
              </div>
            </div>
          </div>
        </div>
      </template>
      <div v-else class="no-results">
        <h3>No jobs found</h3>
        <p>Try adjusting your search criteria</p>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  name: 'JobListingPage',
  setup() {
    const searchTerm = ref('')
    const selectedCategory = ref('')

    const categories = [
      "Software Development",
      "Artificial Intelligence & Machine Learning",
      "Cybersecurity",
      "Data Science",
      "Cloud Computing",
      "Game Development",
      "Blockchain & Web3",
      "Systems & Hardware",
      "UI/UX & Product",
      "Education",
      "Health Care",
      "Agriculture – Crop Production",
      "Utilities – Electricity Generation",
      "Construction – Civil Engineering",
      "Transportation – Rail",
      "Information – Broadcasting",
      "Financial Services – Investment Banking",
      "Professional Services – Legal",
      "Arts – Performing",
      "ICT – Network Administration",
      "Clean Energy – Wind Energy",
      "Fashion Design & Retail"
    ]

    const allJobs = ref([
      // Software Development (2)
      { id: 1, title: 'Frontend Developer', company: 'TechCorp', category: 'Software Development', description: 'Work on building beautiful and responsive interfaces.' },
      { id: 2, title: 'Backend Engineer', company: 'ServerStack', category: 'Software Development', description: 'Develop robust server-side applications and APIs.' },
      
      // AI & ML (2)
      { id: 3, title: 'AI Researcher', company: 'BrainAI', category: 'Artificial Intelligence & Machine Learning', description: 'Push the boundaries of AGI and contribute to breakthrough research.' },
      { id: 4, title: 'ML Engineer', company: 'DataMind', category: 'Artificial Intelligence & Machine Learning', description: 'Build and deploy machine learning models at scale.' },
      
      // Cybersecurity (2)
      { id: 5, title: 'Security Analyst', company: 'CyberShield', category: 'Cybersecurity', description: 'Monitor and protect systems from security threats.' },
      { id: 6, title: 'Ethical Hacker', company: 'SecureNet', category: 'Cybersecurity', description: 'Identify vulnerabilities through penetration testing.' },
      
      // Data Science (2)
      { id: 7, title: 'Data Scientist', company: 'InsightCorp', category: 'Data Science', description: 'Extract insights from complex datasets using statistical methods.' },
      { id: 8, title: 'BI Analyst', company: 'AnalyticsPro', category: 'Data Science', description: 'Create dashboards and reports for business intelligence.' },
      
      // Cloud Computing (2)
      { id: 9, title: 'Cloud Architect', company: 'CloudBuilders', category: 'Cloud Computing', description: 'Design and implement cloud infrastructure solutions.' },
      { id: 10, title: 'DevOps Engineer', company: 'InfraTech', category: 'Cloud Computing', description: 'Automate deployment and operations processes.' },
      
      // Game Development (2)
      { id: 11, title: 'Game Designer', company: 'PlayStudios', category: 'Game Development', description: 'Create engaging gameplay mechanics and narratives.' },
      { id: 12, title: 'Unity Developer', company: 'GameForge', category: 'Game Development', description: 'Develop interactive games using Unity engine.' },
      
      // Blockchain & Web3 (2)
      { id: 13, title: 'Blockchain Developer', company: 'Chainworks', category: 'Blockchain & Web3', description: 'Develop smart contracts and Web3 applications.' },
      { id: 14, title: 'Web3 Product Manager', company: 'DecentraLabs', category: 'Blockchain & Web3', description: 'Lead development of decentralized applications.' },
      
      // Systems & Hardware (2)
      { id: 15, title: 'Embedded Systems Engineer', company: 'HardwareTech', category: 'Systems & Hardware', description: 'Develop firmware for IoT devices.' },
      { id: 16, title: 'Network Engineer', company: 'ConnectPro', category: 'Systems & Hardware', description: 'Design and maintain enterprise network infrastructure.' },
      
      // UI/UX & Product (2)
      { id: 17, title: 'UX Designer', company: 'DesignHub', category: 'UI/UX & Product', description: 'Create intuitive user experiences for digital products.' },
      { id: 18, title: 'Product Manager', company: 'ProductCraft', category: 'UI/UX & Product', description: 'Define product vision and lead development teams.' },
      
      // Education (2)
      { id: 19, title: 'EdTech Developer', company: 'LearnSphere', category: 'Education', description: 'Build educational platforms and learning tools.' },
      { id: 20, title: 'Curriculum Designer', company: 'EduInnovate', category: 'Education', description: 'Develop STEM education programs for schools.' },
      
      // Health Care (2)
      { id: 21, title: 'Health Informatics Specialist', company: 'MedData', category: 'Health Care', description: 'Manage healthcare data systems and analytics.' },
      { id: 22, title: 'Biomedical Engineer', company: 'BioTech Solutions', category: 'Health Care', description: 'Develop medical devices and diagnostic equipment.' },
      
      // Agriculture (2)
      { id: 23, title: 'Crop Scientist', company: 'AgroGrow', category: 'Agriculture – Crop Production', description: 'Innovate in sustainable farming and smart agriculture.' },
      { id: 24, title: 'Agricultural Data Analyst', company: 'FarmIntel', category: 'Agriculture – Crop Production', description: 'Analyze crop data to optimize farming practices.' },
      
      // Utilities (2)
      { id: 25, title: 'Energy Systems Engineer', company: 'PowerGrid', category: 'Utilities – Electricity Generation', description: 'Design and optimize power generation systems.' },
      { id: 26, title: 'Renewable Energy Specialist', company: 'EcoPower', category: 'Utilities – Electricity Generation', description: 'Implement solar and wind energy solutions.' },
      
      // Construction (2)
      { id: 27, title: 'Structural Engineer', company: 'BuildRight', category: 'Construction – Civil Engineering', description: 'Design and oversee construction of infrastructure projects.' },
      { id: 28, title: 'Construction Project Manager', company: 'UrbanDevelopers', category: 'Construction – Civil Engineering', description: 'Manage large-scale construction projects from planning to completion.' },
      
      // Transportation (2)
      { id: 29, title: 'Rail Systems Engineer', company: 'TransitSolutions', category: 'Transportation – Rail', description: 'Design and maintain rail transportation systems.' },
      { id: 30, title: 'Logistics Coordinator', company: 'CargoFlow', category: 'Transportation – Rail', description: 'Optimize freight and passenger rail operations.' },
      
      // Information (2)
      { id: 31, title: 'Broadcast Engineer', company: 'MediaWorks', category: 'Information – Broadcasting', description: 'Maintain and operate broadcast equipment for live events.' },
      { id: 32, title: 'Content Producer', company: 'NewsNetwork', category: 'Information – Broadcasting', description: 'Create and manage digital content for news platforms.' },
      
      // Financial Services (2)
      { id: 33, title: 'Investment Analyst', company: 'CapitalGrowth', category: 'Financial Services – Investment Banking', description: 'Analyze financial markets and investment opportunities.' },
      { id: 34, title: 'Wealth Manager', company: 'EliteFinance', category: 'Financial Services – Investment Banking', description: 'Provide financial planning services to high-net-worth clients.' },
      
      // Professional Services (2)
      { id: 35, title: 'Corporate Lawyer', company: 'LegalEdge', category: 'Professional Services – Legal', description: 'Advise businesses on legal compliance and contracts.' },
      { id: 36, title: 'IP Specialist', company: 'InnovateLegal', category: 'Professional Services – Legal', description: 'Manage intellectual property portfolios for tech companies.' },
      
      // Arts (2)
      { id: 37, title: 'Theater Director', company: 'StageCraft', category: 'Arts – Performing', description: 'Direct and produce live theatrical performances.' },
      { id: 38, title: 'Creative Producer', company: 'ArtVenture', category: 'Arts – Performing', description: 'Develop and manage arts programs and events.' },
      
      // ICT (2)
      { id: 39, title: 'Network Administrator', company: 'NetSecure', category: 'ICT – Network Administration', description: 'Manage and secure corporate network infrastructure.' },
      { id: 40, title: 'Systems Administrator', company: 'ITInfra', category: 'ICT – Network Administration', description: 'Maintain server infrastructure and cloud services.' },
      
      // Clean Energy (2)
      { id: 41, title: 'Wind Energy Technician', company: 'CleanFuture', category: 'Clean Energy – Wind Energy', description: 'Maintain and monitor wind turbines for maximum efficiency.' },
      { id: 42, title: 'Solar Project Manager', company: 'SunPower', category: 'Clean Energy – Wind Energy', description: 'Oversee installation of commercial solar energy systems.' },
      
      // Fashion (2)
      { id: 43, title: 'Fashion Designer', company: 'StyleHouse', category: 'Fashion Design & Retail', description: 'Design stylish collections and define trends in modern fashion.' },
      { id: 44, title: 'Retail Merchandiser', company: 'FashionHub', category: 'Fashion Design & Retail', description: 'Plan and execute product displays for fashion retailers.' }
    ])

    const filteredJobsByCategory = computed(() => {
      const filtered = allJobs.value.filter(job => {
        const matchesCategory = selectedCategory.value ? job.category === selectedCategory.value : true
        const matchesSearch = searchTerm.value ? 
          job.title.toLowerCase().includes(searchTerm.value.toLowerCase()) || 
          job.company.toLowerCase().includes(searchTerm.value.toLowerCase()) : true
        return matchesCategory && matchesSearch
      })

      const grouped = {}
      filtered.forEach(job => {
        if (!grouped[job.category]) grouped[job.category] = []
        grouped[job.category].push(job)
      })
      return grouped
    })

    return {
      searchTerm,
      selectedCategory,
      categories,
      filteredJobsByCategory
    }
  }
}
</script>

<style scoped>
.job-listing-page {
  padding: 2rem;
  max-width: 1400px;
  margin: auto;
}
.page-header {
  text-align: center;
  margin-bottom: 2rem;
}
.page-header h1 {
  font-size: 2.8rem;
  color: #1a1a2e;
}
.page-header p {
  color: #555;
  max-width: 700px;
  margin: 0.5rem auto 0;
}
.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}
.filters input,
.filters select {
  padding: 0.8rem 1.2rem;
  font-size: 1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  flex: 1 1 300px;
}
.filters input:focus,
.filters select:focus {
  border-color: #4dd0e1;
  outline: none;
  box-shadow: 0 0 0 2px rgba(77, 208, 225, 0.2);
}
.category-group {
  margin-top: 3rem;
}
.category-group h2 {
  color: #4dd0e1;
  font-size: 1.8rem;
  border-bottom: 2px solid #e0f7fa;
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
}
.job-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.8rem;
}
.job-card {
  background: #fff;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
  border: 1px solid #eee;
}
.job-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
  border-color: #d1f0f5;
}
.job-header h3 {
  margin-bottom: 0.2rem;
  color: #1a1a2e;
  font-size: 1.3rem;
}
.job-header .company {
  font-size: 0.95rem;
  color: #4dd0e1;
  font-weight: 500;
  margin-bottom: 0.8rem;
}
.job-body .description {
  font-size: 0.95rem;
  color: #555;
  margin-bottom: 1rem;
  line-height: 1.6;
}
.view-details {
  text-decoration: none;
  color: #1a1a2e;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  transition: color 0.3s;
}
.view-details:hover {
  color: #4dd0e1;
}
.view-details::after {
  content: "→";
  transition: transform 0.3s;
}
.view-details:hover::after {
  transform: translateX(3px);
}
.no-results {
  text-align: center;
  padding: 3rem;
  color: #666;
}
.no-results h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}
@media (max-width: 768px) {
  .filters {
    flex-direction: column;
  }
  .job-grid {
    grid-template-columns: 1fr;
  }
  .page-header h1 {
    font-size: 2.2rem;
  }
}
@media (min-width: 1200px) {
  .job-grid {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  }
}
</style>