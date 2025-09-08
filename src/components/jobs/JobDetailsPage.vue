<template>
  <section class="job-details">
    <!-- Job Header -->
    <div class="job-header">
      <div class="company-logo-container">
        <img :src="job.companyLogo" :alt="job.company + ' logo'" class="company-logo" />
      </div>
      <div class="job-info">
        <h1>{{ job.title }}</h1>
        <div class="company-info">
          <p class="company-name">{{ job.company }}</p>
          <p class="location">📍 {{ job.location }}</p>
          <p class="posted-date">🗓 Posted {{ job.posted }}</p>
        </div>
        <div class="tags">
          <span v-for="(tag, index) in job.tags" :key="index" class="tag">{{ tag }}</span>
        </div>
        <router-link :to="`/apply/${job.id}`" class="apply-btn">Apply Now</router-link>
      </div>
    </div>

    <!-- Job Body -->
    <div class="job-body">
      <!-- Overview Section -->
      <section class="overview">
        <div class="overview-item">
          <span class="label">Experience:</span>
          <span class="value">{{ job.experience }}</span>
        </div>
        <div class="overview-item">
          <span class="label">Salary:</span>
          <span class="value">{{ job.salary }}</span>
        </div>
        <div class="overview-item">
          <span class="label">Application Deadline:</span>
          <span class="value">{{ job.deadline }}</span>
        </div>
      </section>

      <!-- Description Section -->
      <section class="description">
        <h2>Job Description</h2>
        <p>{{ job.description }}</p>
      </section>

      <!-- Requirements Section -->
      <section class="requirements">
        <h2>Requirements</h2>
        <ul>
          <li v-for="(req, i) in job.requirements" :key="i">
            <span class="check-icon">✅</span>
            <span>{{ req }}</span>
          </li>
        </ul>
      </section>

      <!-- Responsibilities Section -->
      <section class="responsibilities">
        <h2>Key Responsibilities</h2>
        <ul>
          <li v-for="(resp, i) in job.responsibilities" :key="i">
            <span class="bullet">•</span>
            <span>{{ resp }}</span>
          </li>
        </ul>
      </section>

      <!-- Benefits Section -->
      <section class="benefits">
        <h2>Benefits</h2>
        <div class="benefits-grid">
          <div v-for="(benefit, i) in job.benefits" :key="i" class="benefit-card">
            <div class="benefit-icon">{{ benefitIcons[i % benefitIcons.length] }}</div>
            <p>{{ benefit }}</p>
          </div>
        </div>
      </section>

      <!-- About Company -->
      <section class="about-company">
        <h2>About {{ job.company }}</h2>
        <p>{{ job.aboutCompany }}</p>
        <div class="company-stats">
          <div class="stat">
            <span class="number">{{ job.companySize }}+</span>
            <span class="label">Employees</span>
          </div>
          <div class="stat">
            <span class="number">{{ job.founded }}</span>
            <span class="label">Founded</span>
          </div>
          <div class="stat">
            <span class="number">{{ job.offices }}+</span>
            <span class="label">Global Offices</span>
          </div>
        </div>
      </section>

      <!-- Apply Button -->
      <div class="apply-footer">
        <router-link :to="`/apply/${job.id}`" class="apply-btn large">Apply for this Position</router-link>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  name: 'JobDetails',
  setup() {
    const route = useRoute()
    const jobId = parseInt(route.params.id)

    // Benefit icons
    const benefitIcons = ['🏥', '💼', '💰', '🌴', '🎓', '🏡', '🚀', '🍎']

    // Job database with detailed information for all 44 jobs
    const jobDB = {
      1: {
        id: 1,
        title: 'Frontend Developer',
        company: 'TechCorp Solutions',
        companyLogo: '/images/company-logos/declan-sun-pH4OUH41O-A-unsplash.jpg',
        location: 'Nairobi, Kenya (Remote)',
        posted: '3 days ago',
        experience: '3-5 years',
        salary: 'KES 250,000 - 350,000/month',
        deadline: 'August 30, 2025',
        tags: ['Full-Time', 'Remote', 'Vue.js', 'JavaScript', 'Senior'],
        description: 'We are seeking a highly skilled Senior Frontend Developer with strong experience in Vue.js and modern UI practices to join our agile team. You will be responsible for building responsive user interfaces and collaborating with UX designers to implement pixel-perfect designs.',
        requirements: [
          '3+ years of professional experience in frontend development',
          'Expertise in Vue.js, React, or similar modern frameworks',
          'Strong knowledge of HTML5, CSS3, and JavaScript (ES6+)',
          'Experience with state management (Vuex/Pinia)',
          'Familiarity with RESTful APIs and GraphQL',
          'Understanding of responsive design principles',
          'Experience with testing frameworks (Jest, Cypress)',
          'Knowledge of CI/CD pipelines and modern development workflows'
        ],
        responsibilities: [
          'Develop and maintain high-quality web applications',
          'Collaborate with UX/UI designers to implement designs',
          'Optimize applications for maximum speed and scalability',
          'Write clean, maintainable, and well-documented code',
          'Participate in code reviews and mentor junior developers',
          'Troubleshoot and debug applications'
        ],
        benefits: [
          'Comprehensive health insurance',
          'Flexible working hours',
          'Remote work options',
          'Professional development budget',
          'Quarterly performance bonuses',
          '30 days annual leave',
          'Latest tech equipment',
          'Wellness programs'
        ],
        aboutCompany: 'TechCorp Solutions is a global technology consulting firm focused on building cutting-edge digital products for clients across finance, healthcare, and e-commerce industries. With over 15 years of experience, we deliver innovative solutions that drive business transformation.',
        companySize: '500',
        founded: '2010',
        offices: '8'
      },
      
      2: {
        id: 2,
        title: 'Backend Engineer',
        company: 'ServerStack',
        companyLogo: '/images/company-logos/laurenz-heymann-wAygsCk20h8-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '1 week ago',
        experience: '4+ years',
        salary: 'KES 280,000 - 400,000/month',
        deadline: 'September 5, 2025',
        tags: ['Full-Time', 'Remote', 'Node.js', 'API Development'],
        description: 'Design and implement robust server-side applications and APIs. You will work on high-traffic systems and contribute to architectural decisions.',
        requirements: [
          'Proficiency in Node.js/Python/Go',
          'Experience with database systems (SQL and NoSQL)',
          'Knowledge of RESTful API design principles',
          'Experience with cloud platforms (AWS, Azure, GCP)',
          'Understanding of containerization (Docker, Kubernetes)',
          'Familiarity with microservices architecture'
        ],
        responsibilities: [
          'Develop scalable backend services',
          'Design and implement database schemas',
          'Create and maintain API documentation',
          'Optimize application performance',
          'Implement security best practices',
          'Collaborate with frontend developers'
        ],
        benefits: [
          'Flexible remote work',
          'Annual tech conference budget',
          'Performance bonuses',
          'Health and dental coverage',
          'Continuous learning stipend'
        ],
        aboutCompany: 'ServerStack provides enterprise-grade backend solutions for global clients. We specialize in building scalable, secure, and high-performance systems.',
        companySize: '300',
        founded: '2012',
        offices: '6'
      },
      
      3: {
        id: 3,
        title: 'AI Researcher',
        company: 'BrainAI',
        companyLogo: '/images/company-logos/rubaitul-azad-4TYi-oGq_EU-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '1 week ago',
        experience: 'PhD + 2 years',
        salary: 'KES 400,000 - 550,000/month',
        deadline: 'September 15, 2025',
        tags: ['Full-Time', 'Remote', 'Machine Learning', 'Research'],
        description: 'Join our AI research team to push the boundaries of artificial intelligence. You will develop novel algorithms, publish research papers, and contribute to open-source AI projects.',
        requirements: [
          'PhD in Computer Science, AI, or related field',
          'Strong publication record in top AI conferences',
          'Experience with PyTorch/TensorFlow',
          'Knowledge of NLP, computer vision, or reinforcement learning',
          'Ability to translate research into practical applications'
        ],
        responsibilities: [
          'Conduct original research in AI/ML',
          'Develop and implement novel algorithms',
          'Collaborate with engineering teams to productize research',
          'Publish findings in top-tier conferences',
          'Mentor junior researchers'
        ],
        benefits: [
          'Competitive research grant budget',
          'Conference travel allowance',
          'Flexible work schedule',
          'Cutting-edge computing resources',
          'Collaboration with top universities'
        ],
        aboutCompany: 'BrainAI is a research lab focused on advancing artificial intelligence through open research and ethical AI development. We collaborate with academic institutions and industry partners worldwide.',
        companySize: '50',
        founded: '2018',
        offices: '3'
      },
      
      4: {
        id: 4,
        title: 'ML Engineer',
        company: 'DataMind',
        companyLogo: '/images/company-logos/rubaitul-azad-6-zLzaQd2uk-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '2 days ago',
        experience: '3+ years',
        salary: 'KES 300,000 - 450,000/month',
        deadline: 'August 28, 2025',
        tags: ['Full-Time', 'Hybrid', 'Python', 'TensorFlow'],
        description: 'Build and deploy machine learning models at scale. Work with data scientists to productionize ML solutions and create impactful AI products.',
        requirements: [
          'Experience with ML frameworks (TensorFlow, PyTorch)',
          'Proficiency in Python and data processing libraries',
          'Knowledge of MLOps practices',
          'Experience with cloud ML platforms',
          'Understanding of data engineering pipelines'
        ],
        responsibilities: [
          'Develop and deploy ML models',
          'Optimize model performance and scalability',
          'Create data processing pipelines',
          'Collaborate with data science teams',
          'Monitor model performance in production'
        ],
        benefits: [
          'AWS/GCP/Azure certification support',
          'Flexible work arrangements',
          'Annual learning budget',
          'Health and wellness programs',
          'Performance-based bonuses'
        ],
        aboutCompany: 'DataMind transforms businesses through practical AI solutions. We help companies leverage their data to gain competitive advantages and solve complex problems.',
        companySize: '120',
        founded: '2017',
        offices: '4'
      },
      
      5: {
        id: 5,
        title: 'Security Analyst',
        company: 'CyberShield',
        companyLogo: '/images/company-logos/rubaitul-azad-AGyZmG4YNlE-unsplash.jpg',
        location: 'Kampala, Uganda',
        posted: '4 days ago',
        experience: '2-4 years',
        salary: 'KES 220,000 - 320,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'On-site', 'Security', 'Compliance'],
        description: 'Monitor and protect systems from security threats. Analyze security events and implement protective measures to safeguard critical infrastructure.',
        requirements: [
          'Knowledge of security frameworks (NIST, ISO 27001)',
          'Experience with SIEM tools',
          'Understanding of network protocols',
          'Familiarity with threat intelligence',
          'Security certifications (CISSP, CEH) a plus'
        ],
        responsibilities: [
          'Monitor security systems and alerts',
          'Investigate security incidents',
          'Implement security controls',
          'Conduct vulnerability assessments',
          'Develop security documentation',
          'Provide security awareness training'
        ],
        benefits: [
          'Comprehensive health coverage',
          'Professional certification support',
          'Flexible working hours',
          'Remote work options',
          'Performance bonuses'
        ],
        aboutCompany: 'CyberShield provides cybersecurity services to organizations across East Africa. We specialize in threat detection, incident response, and security compliance.',
        companySize: '85',
        founded: '2016',
        offices: '3'
      },
      
      6: {
        id: 6,
        title: 'Ethical Hacker',
        company: 'SecureNet',
        companyLogo: '/images/company-logos/rubaitul-azad-fBZP1wyAdrM-unsplash.jpg',
        location: 'Remote (Global)',
        posted: 'Yesterday',
        experience: '3+ years',
        salary: 'KES 350,000 - 500,000/month',
        deadline: 'August 25, 2025',
        tags: ['Contract', 'Remote', 'Penetration Testing', 'Security'],
        description: 'Identify vulnerabilities through penetration testing and security assessments. Help organizations strengthen their security posture by uncovering weaknesses before malicious actors do.',
        requirements: [
          'Experience with penetration testing tools',
          'Knowledge of web application security',
          'Understanding of network security',
          'Familiarity with OWASP Top 10',
          'Relevant certifications (OSCP, CEH)'
        ],
        responsibilities: [
          'Conduct penetration tests',
          'Perform vulnerability assessments',
          'Document findings and recommendations',
          'Develop exploit code',
          'Provide remediation guidance',
          'Stay current with security threats'
        ],
        benefits: [
          'Flexible project-based work',
          'Competitive hourly rates',
          'Remote work environment',
          'Latest security tools provided',
          'Continuous learning opportunities'
        ],
        aboutCompany: 'SecureNet is a global cybersecurity firm specializing in offensive security and penetration testing. We help organizations identify and fix security vulnerabilities before they can be exploited.',
        companySize: '70',
        founded: '2015',
        offices: '5'
      },
      
      7: {
        id: 7,
        title: 'Data Scientist',
        company: 'InsightCorp',
        companyLogo: '/images/company-logos/rubaitul-azad-gDXPCmktFdY-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '5 days ago',
        experience: '3+ years',
        salary: 'KES 320,000 - 450,000/month',
        deadline: 'September 12, 2025',
        tags: ['Full-Time', 'Hybrid', 'Python', 'Machine Learning'],
        description: 'Extract insights from complex datasets using statistical methods and machine learning. Transform raw data into actionable business intelligence.',
        requirements: [
          'Proficiency in Python/R',
          'Experience with statistical analysis',
          'Knowledge of ML algorithms',
          'Experience with data visualization tools',
          'Understanding of SQL and databases'
        ],
        responsibilities: [
          'Analyze large datasets',
          'Develop predictive models',
          'Create data visualizations',
          'Communicate findings to stakeholders',
          'Collaborate with engineering teams',
          'Maintain data documentation'
        ],
        benefits: [
          'Comprehensive health insurance',
          'Flexible work arrangements',
          'Annual conference budget',
          'Performance bonuses',
          'Continuous learning opportunities'
        ],
        aboutCompany: 'InsightCorp helps organizations make data-driven decisions through advanced analytics and machine learning. We transform complex data into clear, actionable insights.',
        companySize: '200',
        founded: '2014',
        offices: '7'
      },
      
      8: {
        id: 8,
        title: 'BI Analyst',
        company: 'AnalyticsPro',
        companyLogo: '/images/company-logos/rubaitul-azad-gDXPCmktFdY-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '3 days ago',
        experience: '2+ years',
        salary: 'KES 220,000 - 320,000/month',
        deadline: 'September 5, 2025',
        tags: ['Full-Time', 'Remote', 'PowerBI', 'SQL'],
        description: 'Create dashboards and reports for business intelligence. Transform data into visual insights that drive strategic business decisions.',
        requirements: [
          'Experience with BI tools (Power BI, Tableau)',
          'Proficiency in SQL',
          'Understanding of data modeling',
          'Knowledge of data warehousing concepts',
          'Strong analytical skills'
        ],
        responsibilities: [
          'Develop interactive dashboards',
          'Create and maintain reports',
          'Perform data analysis',
          'Collaborate with stakeholders',
          'Ensure data accuracy',
          'Document BI processes'
        ],
        benefits: [
          'Flexible remote work',
          'Professional development budget',
          'Health and wellness programs',
          'Performance bonuses',
          'Modern tech equipment'
        ],
        aboutCompany: 'AnalyticsPro specializes in business intelligence solutions that help organizations understand their performance and identify growth opportunities.',
        companySize: '150',
        founded: '2016',
        offices: '4'
      },
      
      9: {
        id: 9,
        title: 'Cloud Architect',
        company: 'CloudBuilders',
        companyLogo: '/images/company-logos/rubaitul-azad-pBaJRaF4x9Q-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '1 week ago',
        experience: '5+ years',
        salary: 'KES 450,000 - 600,000/month',
        deadline: 'September 20, 2025',
        tags: ['Full-Time', 'Hybrid', 'AWS', 'Azure'],
        description: 'Design and implement cloud infrastructure solutions. Lead cloud migration projects and optimize cloud environments for performance and cost.',
        requirements: [
          'Expertise in cloud platforms (AWS, Azure, GCP)',
          'Experience with infrastructure as code',
          'Knowledge of networking and security',
          'Certifications (AWS Solutions Architect, Azure Architect)',
          'Understanding of DevOps practices'
        ],
        responsibilities: [
          'Design cloud architectures',
          'Lead cloud migration projects',
          'Optimize cloud costs',
          'Implement security best practices',
          'Mentor cloud engineers',
          'Develop cloud strategies'
        ],
        benefits: [
          'Comprehensive health coverage',
          'Cloud certification support',
          'Flexible work arrangements',
          'Performance bonuses',
          'Annual tech budget'
        ],
        aboutCompany: 'CloudBuilders helps organizations transform their IT infrastructure through cloud solutions. We specialize in secure, scalable, and cost-effective cloud architectures.',
        companySize: '250',
        founded: '2015',
        offices: '8'
      },
      
      10: {
        id: 10,
        title: 'DevOps Engineer',
        company: 'InfraTech',
        companyLogo: '/images/company-logos/rubaitul-azad-PSuf3YpqiJ8-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '2 days ago',
        experience: '4+ years',
        salary: 'KES 350,000 - 480,000/month',
        deadline: 'September 8, 2025',
        tags: ['Full-Time', 'Remote', 'Kubernetes', 'CI/CD'],
        description: 'Automate deployment and operations processes. Build and maintain CI/CD pipelines to enable rapid and reliable software delivery.',
        requirements: [
          'Experience with CI/CD tools (Jenkins, GitLab CI)',
          'Knowledge of containerization (Docker, Kubernetes)',
          'Proficiency in scripting (Bash, Python)',
          'Experience with infrastructure as code (Terraform)',
          'Understanding of monitoring tools'
        ],
        responsibilities: [
          'Develop and maintain CI/CD pipelines',
          'Manage container orchestration',
          'Automate infrastructure provisioning',
          'Implement monitoring solutions',
          'Ensure system reliability',
          'Collaborate with development teams'
        ],
        benefits: [
          'Flexible remote work',
          'Professional development budget',
          'Health and wellness programs',
          'Performance bonuses',
          'Latest tech equipment'
        ],
        aboutCompany: 'InfraTech enables organizations to achieve DevOps excellence through automation and infrastructure optimization. We help teams deliver software faster and more reliably.',
        companySize: '180',
        founded: '2017',
        offices: '5'
      },
      
      11: {
        id: 11,
        title: 'Game Designer',
        company: 'PlayStudios',
        companyLogo: '/images/company-logos/rubaitul-azad-WEQT3-ekxTM-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '4 days ago',
        experience: '3+ years',
        salary: 'KES 280,000 - 400,000/month',
        deadline: 'September 15, 2025',
        tags: ['Full-Time', 'On-site', 'Game Design', 'Creative'],
        description: 'Create engaging gameplay mechanics and narratives. Design game systems and levels that provide compelling player experiences.',
        requirements: [
          'Experience in game design',
          'Portfolio of game projects',
          'Understanding of game mechanics',
          'Knowledge of game development tools',
          'Creative problem-solving skills'
        ],
        responsibilities: [
          'Design game mechanics',
          'Create game narratives',
          'Develop level designs',
          'Balance game systems',
          'Collaborate with development team',
          'Playtest and iterate designs'
        ],
        benefits: [
          'Creative work environment',
          'Flexible hours',
          'Game development budget',
          'Health insurance',
          'Performance bonuses'
        ],
        aboutCompany: 'PlayStudios creates innovative gaming experiences for mobile and PC platforms. We believe in games that entertain, challenge, and inspire players.',
        companySize: '90',
        founded: '2018',
        offices: '2'
      },
      
      12: {
        id: 12,
        title: 'Unity Developer',
        company: 'GameForge',
        companyLogo: '/images/company-logos/scott-webb-bmmcfZqSjBU-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '1 day ago',
        experience: '2+ years',
        salary: 'KES 250,000 - 380,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'Remote', 'Unity', 'C#'],
        description: 'Develop interactive games using Unity engine. Implement game features and optimize performance across multiple platforms.',
        requirements: [
          'Proficiency in Unity engine',
          'Strong C# programming skills',
          'Experience with game physics',
          'Knowledge of optimization techniques',
          'Understanding of game development pipelines'
        ],
        responsibilities: [
          'Develop game features',
          'Implement game mechanics',
          'Optimize game performance',
          'Fix bugs and issues',
          'Collaborate with artists and designers',
          'Port games to multiple platforms'
        ],
        benefits: [
          'Remote work options',
          'Flexible schedule',
          'Game development tools provided',
          'Health benefits',
          'Performance bonuses'
        ],
        aboutCompany: 'GameForge specializes in creating immersive gaming experiences across multiple platforms. We push the boundaries of interactive entertainment.',
        companySize: '75',
        founded: '2019',
        offices: '3'
      },
      
      13: {
        id: 13,
        title: 'Blockchain Developer',
        company: 'Chainworks',
        companyLogo: '/images/company-logos/boris-misevic-7pNIHjVLBQY-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '3 days ago',
        experience: '3+ years',
        salary: 'KES 380,000 - 520,000/month',
        deadline: 'September 18, 2025',
        tags: ['Full-Time', 'Remote', 'Blockchain', 'Solidity'],
        description: 'Develop smart contracts and Web3 applications. Build decentralized solutions on various blockchain platforms.',
        requirements: [
          'Experience with blockchain development',
          'Proficiency in Solidity/Rust',
          'Knowledge of Ethereum or other blockchains',
          'Understanding of smart contract security',
          'Familiarity with Web3.js/ethers.js'
        ],
        responsibilities: [
          'Develop smart contracts',
          'Create decentralized applications',
          'Implement blockchain integrations',
          'Ensure security of blockchain solutions',
          'Research new blockchain technologies',
          'Collaborate with frontend developers'
        ],
        benefits: [
          'Flexible remote work',
          'Crypto compensation options',
          'Conference attendance budget',
          'Health insurance',
          'Performance bonuses'
        ],
        aboutCompany: 'Chainworks builds innovative blockchain solutions for enterprises and startups. We specialize in secure, scalable decentralized applications.',
        companySize: '60',
        founded: '2020',
        offices: '4'
      },
      
      14: {
        id: 14,
        title: 'Web3 Product Manager',
        company: 'DecentraLabs',
        companyLogo: '/images/company-logos/christian-dubendorfer-aad1_TNC0u0-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '5 days ago',
        experience: '4+ years',
        salary: 'KES 420,000 - 550,000/month',
        deadline: 'September 22, 2025',
        tags: ['Full-Time', 'Remote', 'Web3', 'Product'],
        description: 'Lead development of decentralized applications. Define product vision and strategy for Web3 products.',
        requirements: [
          'Experience in product management',
          'Knowledge of blockchain technology',
          'Understanding of Web3 ecosystem',
          'Strong leadership skills',
          'Technical background'
        ],
        responsibilities: [
          'Define product vision',
          'Develop product roadmap',
          'Manage product lifecycle',
          'Collaborate with development teams',
          'Conduct market research',
          'Analyze user feedback'
        ],
        benefits: [
          'Remote work flexibility',
          'Token-based compensation',
          'Professional development budget',
          'Health benefits',
          'Performance bonuses'
        ],
        aboutCompany: 'DecentraLabs creates innovative Web3 products that leverage blockchain technology to solve real-world problems. We build the decentralized future.',
        companySize: '40',
        founded: '2021',
        offices: '2'
      },
      
      15: {
        id: 15,
        title: 'Embedded Systems Engineer',
        company: 'HardwareTech',
        companyLogo: '/images/company-logos/claudio-schwarz-1RjVbsYgKfQ-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '1 week ago',
        experience: '3+ years',
        salary: 'KES 300,000 - 420,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'On-site', 'Embedded', 'C/C++'],
        description: 'Develop firmware for IoT devices. Design and implement software for embedded systems in various applications.',
        requirements: [
          'Experience with embedded systems',
          'Proficiency in C/C++',
          'Knowledge of microcontrollers',
          'Understanding of hardware interfaces',
          'Experience with RTOS'
        ],
        responsibilities: [
          'Develop embedded software',
          'Design firmware architecture',
          'Debug hardware/software issues',
          'Optimize system performance',
          'Create technical documentation',
          'Collaborate with hardware engineers'
        ],
        benefits: [
          'On-site lab access',
          'Professional development budget',
          'Health insurance',
          'Flexible hours',
          'Performance bonuses'
        ],
        aboutCompany: 'HardwareTech develops innovative hardware solutions for IoT and embedded applications. We create products that bridge the physical and digital worlds.',
        companySize: '110',
        founded: '2016',
        offices: '3'
      },
      
      16: {
        id: 16,
        title: 'Network Engineer',
        company: 'ConnectPro',
        companyLogo: '/images/company-logos/david-underland-F0Rak6M_Rj4-unsplash.jpg',
        location: 'Kampala, Uganda',
        posted: '3 days ago',
        experience: '4+ years',
        salary: 'KES 320,000 - 450,000/month',
        deadline: 'September 15, 2025',
        tags: ['Full-Time', 'On-site', 'Networking', 'Cisco'],
        description: 'Design and maintain enterprise network infrastructure. Ensure network reliability, security, and performance.',
        requirements: [
          'Experience with network infrastructure',
          'Knowledge of routing and switching',
          'Cisco certifications (CCNA/CCNP)',
          'Understanding of network security',
          'Experience with network monitoring tools'
        ],
        responsibilities: [
          'Design network architecture',
          'Implement network solutions',
          'Troubleshoot network issues',
          'Monitor network performance',
          'Implement security measures',
          'Maintain network documentation'
        ],
        benefits: [
          'Professional certification support',
          'Health and wellness programs',
          'Flexible work arrangements',
          'Performance bonuses',
          'On-site gym access'
        ],
        aboutCompany: 'ConnectPro provides enterprise networking solutions that enable organizations to operate efficiently and securely. We build reliable, high-performance networks.',
        companySize: '150',
        founded: '2014',
        offices: '5'
      },
      
      17: {
        id: 17,
        title: 'UX Designer',
        company: 'DesignHub',
        companyLogo: '/images/company-logos/declan-sun-pH4OUH41O-A-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '2 days ago',
        experience: '3+ years',
        salary: 'KES 280,000 - 400,000/month',
        deadline: 'September 5, 2025',
        tags: ['Full-Time', 'Hybrid', 'Figma', 'User Research'],
        description: 'Create intuitive user experiences for digital products. Conduct user research and design interfaces that solve user problems.',
        requirements: [
          'Experience in UX design',
          'Proficiency with design tools (Figma, Sketch)',
          'Understanding of user research methods',
          'Knowledge of interaction design',
          'Portfolio of UX projects'
        ],
        responsibilities: [
          'Conduct user research',
          'Create wireframes and prototypes',
          'Design user interfaces',
          'Collaborate with developers',
          'Conduct usability testing',
          'Develop design systems'
        ],
        benefits: [
          'Creative work environment',
          'Professional development budget',
          'Flexible hours',
          'Health insurance',
          'Performance bonuses'
        ],
        aboutCompany: 'DesignHub creates user-centered digital experiences that delight users and drive business results. We believe in design that solves real problems.',
        companySize: '80',
        founded: '2017',
        offices: '3'
      },
      
      18: {
        id: 18,
        title: 'Product Manager',
        company: 'ProductCraft',
        companyLogo: '/images/company-logos/jan-zinnbauer-CSD5oE6sxQg-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '4 days ago',
        experience: '5+ years',
        salary: 'KES 450,000 - 600,000/month',
        deadline: 'September 20, 2025',
        tags: ['Full-Time', 'Remote', 'Product Strategy', 'Agile'],
        description: 'Define product vision and lead development teams. Drive product strategy and roadmap to deliver successful products.',
        requirements: [
          'Experience in product management',
          'Technical background',
          'Strong leadership skills',
          'Understanding of agile methodologies',
          'Analytical mindset'
        ],
        responsibilities: [
          'Define product vision',
          'Develop product roadmap',
          'Prioritize features',
          'Lead cross-functional teams',
          'Analyze market trends',
          'Measure product success'
        ],
        benefits: [
          'Remote work flexibility',
          'Professional development budget',
          'Health benefits',
          'Performance bonuses',
          'Equity options'
        ],
        aboutCompany: 'ProductCraft helps companies build successful products through strategic product management and user-centered design. We create products that users love.',
        companySize: '100',
        founded: '2018',
        offices: '4'
      },
      
      19: {
        id: 19,
        title: 'EdTech Developer',
        company: 'LearnSphere',
        companyLogo: '/images/company-logos/joshua-hoehne-hB09cCkBeZw-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '1 week ago',
        experience: '3+ years',
        salary: 'KES 300,000 - 420,000/month',
        deadline: 'September 15, 2025',
        tags: ['Full-Time', 'Remote', 'Education', 'JavaScript'],
        description: 'Build educational platforms and learning tools. Create engaging digital learning experiences for students worldwide.',
        requirements: [
          'Experience with web development',
          'Knowledge of educational technology',
          'Understanding of learning management systems',
          'Passion for education',
          'Strong problem-solving skills'
        ],
        responsibilities: [
          'Develop educational software',
          'Create interactive learning content',
          'Implement accessibility features',
          'Optimize learning platforms',
          'Collaborate with educators',
          'Maintain technical documentation'
        ],
        benefits: [
          'Remote work options',
          'Professional development budget',
          'Health insurance',
          'Flexible hours',
          'Impact-driven work'
        ],
        aboutCompany: 'LearnSphere creates innovative educational technology that makes learning accessible and engaging for students everywhere. We believe in the power of education to transform lives.',
        companySize: '90',
        founded: '2019',
        offices: '3'
      },
      
      20: {
        id: 20,
        title: 'Curriculum Designer',
        company: 'EduInnovate',
        companyLogo: '/images/company-logos/laurenz-heymann-wAygsCk20h8-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '3 days ago',
        experience: '4+ years',
        salary: 'KES 320,000 - 450,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'Hybrid', 'Education', 'STEM'],
        description: 'Develop STEM education programs for schools. Create curriculum materials that make complex subjects accessible and engaging.',
        requirements: [
          'Experience in curriculum design',
          'Background in STEM education',
          'Understanding of pedagogical approaches',
          'Strong writing skills',
          'Knowledge of educational standards'
        ],
        responsibilities: [
          'Design curriculum frameworks',
          'Create learning materials',
          'Develop assessments',
          'Train educators',
          'Evaluate program effectiveness',
          'Stay current with educational trends'
        ],
        benefits: [
          'Impact-driven work',
          'Professional development opportunities',
          'Health benefits',
          'Flexible schedule',
          'Performance bonuses'
        ],
        aboutCompany: 'EduInnovate creates cutting-edge educational programs that prepare students for the future. We specialize in STEM education that inspires innovation.',
        companySize: '70',
        founded: '2017',
        offices: '2'
      },
      
      21: {
        id: 21,
        title: 'Health Informatics Specialist',
        company: 'MedData',
        companyLogo: '/images/company-logos/marcel-strauss-ynXyESA6Fdg-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '2 days ago',
        experience: '3+ years',
        salary: 'KES 350,000 - 480,000/month',
        deadline: 'September 12, 2025',
        tags: ['Full-Time', 'Hybrid', 'Healthcare', 'Data'],
        description: 'Manage healthcare data systems and analytics. Transform medical data into insights that improve patient care.',
        requirements: [
          'Experience with health informatics',
          'Knowledge of healthcare data standards',
          'Understanding of data privacy regulations',
          'Analytical skills',
          'Background in healthcare'
        ],
        responsibilities: [
          'Manage health data systems',
          'Analyze healthcare data',
          'Ensure data quality',
          'Implement data governance',
          'Collaborate with medical staff',
          'Develop data reports'
        ],
        benefits: [
          'Comprehensive health coverage',
          'Professional development budget',
          'Flexible work arrangements',
          'Performance bonuses',
          'Meaningful work in healthcare'
        ],
        aboutCompany: 'MedData provides data solutions that help healthcare organizations improve patient outcomes through better data management and analytics.',
        companySize: '130',
        founded: '2016',
        offices: '4'
      },
      
      22: {
        id: 22,
        title: 'Biomedical Engineer',
        company: 'BioTech Solutions',
        companyLogo: '/images/company-logos/mitchell-luo-jz4ca36oJ_M-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '1 week ago',
        experience: '4+ years',
        salary: 'KES 380,000 - 520,000/month',
        deadline: 'September 18, 2025',
        tags: ['Full-Time', 'On-site', 'Medical Devices', 'Engineering'],
        description: 'Develop medical devices and diagnostic equipment. Combine engineering principles with medical sciences to create healthcare solutions.',
        requirements: [
          'Degree in biomedical engineering',
          'Experience with medical devices',
          'Knowledge of regulatory requirements',
          'Understanding of physiology',
          'Problem-solving skills'
        ],
        responsibilities: [
          'Design medical devices',
          'Develop prototypes',
          'Conduct testing',
          'Ensure regulatory compliance',
          'Collaborate with medical professionals',
          'Maintain technical documentation'
        ],
        benefits: [
          'Cutting-edge lab facilities',
          'Professional development opportunities',
          'Health insurance',
          'Performance bonuses',
          'Impactful work in healthcare'
        ],
        aboutCompany: 'BioTech Solutions develops innovative medical devices that improve healthcare delivery in Africa. We create solutions that address local healthcare challenges.',
        companySize: '95',
        founded: '2018',
        offices: '3'
      },
      
      23: {
        id: 23,
        title: 'Crop Scientist',
        company: 'AgroGrow',
        companyLogo: '/images/company-logos/phil-hearing-mhBy1C8ESRE-unsplash.jpg',
        location: 'Kampala, Uganda',
        posted: '4 days ago',
        experience: '3+ years',
        salary: 'KES 300,000 - 420,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'Field', 'Agriculture', 'Research'],
        description: 'Innovate in sustainable farming and smart agriculture. Develop crop solutions that increase yield and resilience.',
        requirements: [
          'Degree in agricultural science',
          'Experience in crop research',
          'Knowledge of sustainable farming',
          'Understanding of plant genetics',
          'Field research experience'
        ],
        responsibilities: [
          'Conduct crop research',
          'Develop new varieties',
          'Test farming techniques',
          'Analyze crop performance',
          'Collaborate with farmers',
          'Publish research findings'
        ],
        benefits: [
          'Field research opportunities',
          'Professional development',
          'Health coverage',
          'Flexible schedule',
          'Performance bonuses'
        ],
        aboutCompany: 'AgroGrow develops innovative agricultural solutions that help farmers increase productivity while promoting sustainability. We believe in farming that works with nature.',
        companySize: '110',
        founded: '2015',
        offices: '5'
      },
      
      24: {
        id: 24,
        title: 'Agricultural Data Analyst',
        company: 'FarmIntel',
        companyLogo: '/images/company-logos/rubaitul-azad-PSuf3YpqiJ8-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '2 days ago',
        experience: '2+ years',
        salary: 'KES 280,000 - 380,000/month',
        deadline: 'September 8, 2025',
        tags: ['Full-Time', 'Remote', 'Agriculture', 'Data'],
        description: 'Analyze crop data to optimize farming practices. Transform agricultural data into insights that improve farm productivity.',
        requirements: [
          'Experience with data analysis',
          'Knowledge of agriculture',
          'Proficiency in data tools',
          'Understanding of statistical methods',
          'Problem-solving skills'
        ],
        responsibilities: [
          'Analyze agricultural data',
          'Develop predictive models',
          'Create data visualizations',
          'Provide insights to farmers',
          'Monitor crop performance',
          'Maintain data systems'
        ],
        benefits: [
          'Remote work flexibility',
          'Professional development budget',
          'Health benefits',
          'Performance bonuses',
          'Impactful work in agriculture'
        ],
        aboutCompany: 'FarmIntel uses data science to help farmers make better decisions. We transform agricultural data into actionable intelligence that improves farming outcomes.',
        companySize: '65',
        founded: '2019',
        offices: '3'
      },
      
      25: {
        id: 25,
        title: 'Energy Systems Engineer',
        company: 'PowerGrid',
        companyLogo: '/images/company-logos/joshua-hoehne-hB09cCkBeZw-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '1 week ago',
        experience: '5+ years',
        salary: 'KES 450,000 - 600,000/month',
        deadline: 'September 20, 2025',
        tags: ['Full-Time', 'On-site', 'Energy', 'Engineering'],
        description: 'Design and optimize power generation systems. Develop solutions that improve energy efficiency and reliability.',
        requirements: [
          'Degree in electrical engineering',
          'Experience in energy systems',
          'Knowledge of power distribution',
          'Understanding of renewable energy',
          'Project management skills'
        ],
        responsibilities: [
          'Design power systems',
          'Optimize energy efficiency',
          'Develop project plans',
          'Supervise installations',
          'Troubleshoot system issues',
          'Ensure regulatory compliance'
        ],
        benefits: [
          'Comprehensive benefits package',
          'Professional development',
          'Health insurance',
          'Performance bonuses',
          'Retirement plan'
        ],
        aboutCompany: 'PowerGrid provides energy solutions that power communities across East Africa. We specialize in reliable, efficient power generation and distribution.',
        companySize: '300',
        founded: '2012',
        offices: '8'
      },
      
      26: {
        id: 26,
        title: 'Renewable Energy Specialist',
        company: 'EcoPower',
        companyLogo: '/images/company-logos/rubaitul-azad-fFAsaSG05g0-unsplash.jpg',
        location: 'Remote (Global)',
        posted: '3 days ago',
        experience: '3+ years',
        salary: 'KES 350,000 - 480,000/month',
        deadline: 'September 15, 2025',
        tags: ['Full-Time', 'Remote', 'Solar', 'Sustainability'],
        description: 'Implement solar and wind energy solutions. Develop renewable energy projects that reduce carbon footprint.',
        requirements: [
          'Experience in renewable energy',
          'Knowledge of solar/wind technologies',
          'Understanding of energy storage',
          'Project management skills',
          'Passion for sustainability'
        ],
        responsibilities: [
          'Design renewable energy systems',
          'Manage installation projects',
          'Conduct site assessments',
          'Calculate energy savings',
          'Develop sustainability reports',
          'Stay current with green tech'
        ],
        benefits: [
          'Remote work options',
          'Impact-driven work',
          'Professional development',
          'Health benefits',
          'Performance bonuses'
        ],
        aboutCompany: 'EcoPower accelerates the transition to renewable energy through innovative solar and wind solutions. We build a sustainable future for all.',
        companySize: '120',
        founded: '2017',
        offices: '5'
      },
      
      27: {
        id: 27,
        title: 'Structural Engineer',
        company: 'BuildRight',
        companyLogo: '/images/company-logos/marcel-strauss-ynXyESA6Fdg-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '4 days ago',
        experience: '4+ years',
        salary: 'KES 380,000 - 500,000/month',
        deadline: 'September 12, 2025',
        tags: ['Full-Time', 'On-site', 'Construction', 'Engineering'],
        description: 'Design and oversee construction of infrastructure projects. Ensure structural integrity and safety of buildings and bridges.',
        requirements: [
          'Degree in civil engineering',
          'Professional engineering license',
          'Experience with structural design',
          'Knowledge of building codes',
          'Project management skills'
        ],
        responsibilities: [
          'Design structural systems',
          'Create engineering plans',
          'Supervise construction',
          'Conduct site inspections',
          'Ensure safety standards',
          'Manage project budgets'
        ],
        benefits: [
          'Comprehensive benefits',
          'Professional development',
          'Health insurance',
          'Performance bonuses',
          'Retirement plan'
        ],
        aboutCompany: 'BuildRight constructs infrastructure that shapes communities. We specialize in safe, durable structures that stand the test of time.',
        companySize: '250',
        founded: '2014',
        offices: '7'
      },
      
      28: {
        id: 28,
        title: 'Construction Project Manager',
        company: 'UrbanDevelopers',
        companyLogo: '/images/company-logos/scott-webb-bmmcfZqSjBU-unsplash.jpg',
        location: 'Kampala, Uganda',
        posted: '1 week ago',
        experience: '6+ years',
        salary: 'KES 500,000 - 650,000/month',
        deadline: 'September 25, 2025',
        tags: ['Full-Time', 'On-site', 'Management', 'Construction'],
        description: 'Manage large-scale construction projects from planning to completion. Ensure projects are delivered on time and within budget.',
        requirements: [
          'Experience in construction management',
          'Knowledge of construction methods',
          'Project management certification',
          'Leadership skills',
          'Budget management experience'
        ],
        responsibilities: [
          'Plan construction projects',
          'Manage project teams',
          'Control project budgets',
          'Ensure timeline adherence',
          'Coordinate with stakeholders',
          'Ensure quality standards'
        ],
        benefits: [
          'Competitive salary package',
          'Performance bonuses',
          'Health and retirement benefits',
          'Company vehicle',
          'Professional development'
        ],
        aboutCompany: 'UrbanDevelopers transforms cityscapes through innovative construction projects. We build communities, not just buildings.',
        companySize: '350',
        founded: '2013',
        offices: '9'
      },
      
      29: {
        id: 29,
        title: 'Rail Systems Engineer',
        company: 'TransitSolutions',
        companyLogo: '/images/company-logos/steve-johnson-o2fWGKCO3nQ-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '3 days ago',
        experience: '5+ years',
        salary: 'KES 420,000 - 550,000/month',
        deadline: 'September 18, 2025',
        tags: ['Full-Time', 'On-site', 'Rail', 'Engineering'],
        description: 'Design and maintain rail transportation systems. Ensure safe and efficient rail operations.',
        requirements: [
          'Degree in transportation engineering',
          'Experience with rail systems',
          'Knowledge of signaling systems',
          'Understanding of rail safety',
          'Project management skills'
        ],
        responsibilities: [
          'Design rail systems',
          'Plan maintenance schedules',
          'Troubleshoot system issues',
          'Ensure safety compliance',
          'Optimize system performance',
          'Supervise technical teams'
        ],
        benefits: [
          'Comprehensive benefits',
          'Professional development',
          'Health insurance',
          'Performance bonuses',
          'Travel benefits'
        ],
        aboutCompany: 'TransitSolutions develops modern rail systems that connect communities and drive economic growth. We build transportation for the future.',
        companySize: '280',
        founded: '2015',
        offices: '6'
      },
      
      30: {
        id: 30,
        title: 'Logistics Coordinator',
        company: 'CargoFlow',
        companyLogo: '/images/company-logos/rubaitul-azad-6-zLzaQd2uk-unsplash.jpg',
        location: 'Nairobi, Kenya',
        posted: '2 days ago',
        experience: '3+ years',
        salary: 'KES 250,000 - 350,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'Hybrid', 'Logistics', 'Coordination'],
        description: 'Optimize freight and passenger rail operations. Coordinate logistics to ensure efficient transportation.',
        requirements: [
          'Experience in logistics',
          'Knowledge of transportation systems',
          'Strong organizational skills',
          'Problem-solving abilities',
          'Communication skills'
        ],
        responsibilities: [
          'Coordinate shipments',
          'Plan transportation routes',
          'Monitor operations',
          'Resolve logistics issues',
          'Communicate with clients',
          'Maintain records'
        ],
        benefits: [
          'Flexible work arrangements',
          'Health benefits',
          'Performance bonuses',
          'Travel discounts',
          'Professional development'
        ],
        aboutCompany: 'CargoFlow optimizes logistics for efficient transportation of goods and people. We keep Africa moving forward.',
        companySize: '180',
        founded: '2016',
        offices: '5'
      },
      
      31: {
        id: 31,
        title: 'Broadcast Engineer',
        company: 'MediaWorks',
        companyLogo: '/images/company-logos/mediaworks.png',
        location: 'Nairobi, Kenya',
        posted: '4 days ago',
        experience: '4+ years',
        salary: 'KES 320,000 - 450,000/month',
        deadline: 'September 15, 2025',
        tags: ['Full-Time', 'On-site', 'Broadcasting', 'Engineering'],
        description: 'Maintain and operate broadcast equipment for live events. Ensure high-quality audio and video transmission.',
        requirements: [
          'Experience in broadcast engineering',
          'Knowledge of broadcast systems',
          'Understanding of signal flow',
          'Troubleshooting skills',
          'Technical certification'
        ],
        responsibilities: [
          'Maintain broadcast equipment',
          'Set up for live events',
          'Troubleshoot technical issues',
          'Ensure transmission quality',
          'Manage broadcast workflows',
          'Train technical staff'
        ],
        benefits: [
          'Event access',
          'Professional development',
          'Health benefits',
          'Performance bonuses',
          'Flexible schedule'
        ],
        aboutCompany: 'MediaWorks delivers high-quality broadcasting services for television and radio. We bring live events to audiences across Africa.',
        companySize: '150',
        founded: '2014',
        offices: '4'
      },
      
      32: {
        id: 32,
        title: 'Content Producer',
        company: 'NewsNetwork',
        companyLogo: '/images/company-logos/newsnetwork.png',
        location: 'Remote (Global)',
        posted: '1 week ago',
        experience: '3+ years',
        salary: 'KES 280,000 - 400,000/month',
        deadline: 'September 20, 2025',
        tags: ['Full-Time', 'Remote', 'Content', 'Media'],
        description: 'Create and manage digital content for news platforms. Develop engaging content that informs and educates audiences.',
        requirements: [
          'Experience in content production',
          'Strong writing skills',
          'Knowledge of digital media',
          'Creative storytelling ability',
          'Understanding of news cycles'
        ],
        responsibilities: [
          'Produce news content',
          'Manage content calendar',
          'Optimize content for platforms',
          'Analyze engagement metrics',
          'Collaborate with journalists',
          'Ensure content quality'
        ],
        benefits: [
          'Remote work flexibility',
          'Creative work environment',
          'Health benefits',
          'Performance bonuses',
          'Professional development'
        ],
        aboutCompany: 'NewsNetwork delivers timely, accurate news content to audiences across Africa. We believe in journalism that informs and empowers communities.',
        companySize: '200',
        founded: '2015',
        offices: '6'
      },
      
      33: {
        id: 33,
        title: 'Investment Analyst',
        company: 'CapitalGrowth',
        companyLogo: '/images/company-logos/capitalgrowth.png',
        location: 'Nairobi, Kenya',
        posted: '3 days ago',
        experience: '3+ years',
        salary: 'KES 380,000 - 500,000/month',
        deadline: 'September 12, 2025',
        tags: ['Full-Time', 'On-site', 'Finance', 'Analysis'],
        description: 'Analyze financial markets and investment opportunities. Provide insights that drive investment decisions.',
        requirements: [
          'Degree in finance or economics',
          'Analytical skills',
          'Knowledge of financial markets',
          'Experience with financial modeling',
          'Understanding of investment strategies'
        ],
        responsibilities: [
          'Analyze investment opportunities',
          'Develop financial models',
          'Prepare investment reports',
          'Monitor market trends',
          'Evaluate portfolio performance',
          'Present findings to stakeholders'
        ],
        benefits: [
          'Competitive compensation',
          'Performance bonuses',
          'Health and retirement benefits',
          'Professional development',
          'Networking opportunities'
        ],
        aboutCompany: 'CapitalGrowth helps clients achieve financial success through strategic investment advice. We identify opportunities that generate long-term value.',
        companySize: '120',
        founded: '2016',
        offices: '4'
      },
      
      34: {
        id: 34,
        title: 'Wealth Manager',
        company: 'EliteFinance',
        companyLogo: '/images/company-logos/elitefinance.png',
        location: 'Nairobi, Kenya',
        posted: '2 days ago',
        experience: '5+ years',
        salary: 'KES 500,000 - 700,000/month + Commission',
        deadline: 'September 18, 2025',
        tags: ['Full-Time', 'On-site', 'Finance', 'Wealth'],
        description: 'Provide financial planning services to high-net-worth clients. Develop customized wealth management strategies.',
        requirements: [
          'Experience in wealth management',
          'Financial planning certification',
          'Knowledge of investment products',
          'Client relationship skills',
          'Ethical standards'
        ],
        responsibilities: [
          'Develop financial plans',
          'Manage client portfolios',
          'Provide investment advice',
          'Monitor financial markets',
          'Build client relationships',
          'Ensure regulatory compliance'
        ],
        benefits: [
          'Commission structure',
          'Performance bonuses',
          'Comprehensive benefits',
          'Professional development',
          'Networking opportunities'
        ],
        aboutCompany: 'EliteFinance provides personalized wealth management services for high-net-worth individuals. We help clients preserve and grow their wealth.',
        companySize: '90',
        founded: '2017',
        offices: '3'
      },
      
      35: {
        id: 35,
        title: 'Corporate Lawyer',
        company: 'LegalEdge',
        companyLogo: '/images/company-logos/legaledge.png',
        location: 'Nairobi, Kenya',
        posted: '1 week ago',
        experience: '5+ years',
        salary: 'KES 550,000 - 750,000/month',
        deadline: 'September 25, 2025',
        tags: ['Full-Time', 'On-site', 'Legal', 'Corporate'],
        description: 'Advise businesses on legal compliance and contracts. Provide expert legal guidance for corporate transactions.',
        requirements: [
          'Law degree and license',
          'Experience in corporate law',
          'Knowledge of business regulations',
          'Strong negotiation skills',
          'Attention to detail'
        ],
        responsibilities: [
          'Draft and review contracts',
          'Advise on legal compliance',
          'Handle corporate transactions',
          'Manage legal disputes',
          'Develop corporate policies',
          'Provide legal training'
        ],
        benefits: [
          'Competitive salary package',
          'Performance bonuses',
          'Comprehensive benefits',
          'Professional development',
          'Networking opportunities'
        ],
        aboutCompany: 'LegalEdge provides expert legal services for businesses across Africa. We help companies navigate complex legal landscapes with confidence.',
        companySize: '150',
        founded: '2014',
        offices: '5'
      },
      
      36: {
        id: 36,
        title: 'IP Specialist',
        company: 'InnovateLegal',
        companyLogo: '/images/company-logos/innovatelegal.png',
        location: 'Remote (Global)',
        posted: '3 days ago',
        experience: '4+ years',
        salary: 'KES 400,000 - 550,000/month',
        deadline: 'September 15, 2025',
        tags: ['Full-Time', 'Remote', 'Intellectual Property', 'Legal'],
        description: 'Manage intellectual property portfolios for tech companies. Protect innovations through strategic IP management.',
        requirements: [
          'Experience in intellectual property law',
          'Knowledge of patent/trademark processes',
          'Understanding of tech innovations',
          'Attention to detail',
          'Communication skills'
        ],
        responsibilities: [
          'Manage IP portfolios',
          'File patent applications',
          'Conduct IP research',
          'Advise on IP strategy',
          'Monitor IP infringements',
          'Handle IP disputes'
        ],
        benefits: [
          'Remote work flexibility',
          'Competitive compensation',
          'Health benefits',
          'Performance bonuses',
          'Professional development'
        ],
        aboutCompany: 'InnovateLegal specializes in intellectual property protection for technology companies. We help innovators protect their ideas and creations.',
        companySize: '80',
        founded: '2018',
        offices: '3'
      },
      
      37: {
        id: 37,
        title: 'Theater Director',
        company: 'StageCraft',
        companyLogo: '/images/company-logos/stagecraft.png',
        location: 'Nairobi, Kenya',
        posted: '2 days ago',
        experience: '5+ years',
        salary: 'KES 300,000 - 420,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'On-site', 'Arts', 'Theater'],
        description: 'Direct and produce live theatrical performances. Bring creative visions to life on stage.',
        requirements: [
          'Experience in theater direction',
          'Creative vision',
          'Leadership skills',
          'Understanding of theatrical production',
          'Portfolio of work'
        ],
        responsibilities: [
          'Direct theatrical productions',
          'Cast actors',
          'Lead rehearsals',
          'Collaborate with designers',
          'Manage production budgets',
          'Ensure artistic quality'
        ],
        benefits: [
          'Creative work environment',
          'Performance royalties',
          'Flexible schedule',
          'Health benefits',
          'Networking opportunities'
        ],
        aboutCompany: 'StageCraft produces innovative theatrical experiences that entertain and inspire audiences. We believe in the power of live performance.',
        companySize: '60',
        founded: '2016',
        offices: '2'
      },
      
      38: {
        id: 38,
        title: 'Creative Producer',
        company: 'ArtVenture',
        companyLogo: '/images/company-logos/artventure.png',
        location: 'Remote (Global)',
        posted: '4 days ago',
        experience: '4+ years',
        salary: 'KES 320,000 - 450,000/month',
        deadline: 'September 15, 2025',
        tags: ['Contract', 'Remote', 'Arts', 'Production'],
        description: 'Develop and manage arts programs and events. Create cultural experiences that engage communities.',
        requirements: [
          'Experience in arts production',
          'Creative vision',
          'Project management skills',
          'Networking ability',
          'Passion for the arts'
        ],
        responsibilities: [
          'Develop arts programs',
          'Manage event production',
          'Coordinate artists',
          'Secure funding',
          'Promote events',
          'Evaluate program success'
        ],
        benefits: [
          'Flexible project-based work',
          'Creative freedom',
          'Networking opportunities',
          'Competitive compensation',
          'Portfolio development'
        ],
        aboutCompany: 'ArtVenture creates cultural experiences that connect artists with audiences. We believe in art that transforms communities.',
        companySize: '40',
        founded: '2019',
        offices: '2'
      },
      
      39: {
        id: 39,
        title: 'Network Administrator',
        company: 'NetSecure',
        companyLogo: '/images/company-logos/netsecure.png',
        location: 'Nairobi, Kenya',
        posted: '1 week ago',
        experience: '3+ years',
        salary: 'KES 280,000 - 400,000/month',
        deadline: 'September 20, 2025',
        tags: ['Full-Time', 'On-site', 'Networking', 'Security'],
        description: 'Manage and secure corporate network infrastructure. Ensure reliable and secure network operations.',
        requirements: [
          'Experience in network administration',
          'Knowledge of network security',
          'Cisco certification',
          'Troubleshooting skills',
          'Understanding of protocols'
        ],
        responsibilities: [
          'Manage network infrastructure',
          'Implement security measures',
          'Troubleshoot network issues',
          'Monitor network performance',
          'Maintain documentation',
          'Manage user access'
        ],
        benefits: [
          'Professional certification support',
          'Health benefits',
          'Flexible hours',
          'Performance bonuses',
          'Modern tech environment'
        ],
        aboutCompany: 'NetSecure provides secure network solutions for businesses across East Africa. We ensure reliable, secure connectivity for our clients.',
        companySize: '110',
        founded: '2015',
        offices: '4'
      },
      
      40: {
        id: 40,
        title: 'Systems Administrator',
        company: 'ITInfra',
        companyLogo: '/images/company-logos/itinfra.png',
        location: 'Remote (Global)',
        posted: '3 days ago',
        experience: '4+ years',
        salary: 'KES 320,000 - 450,000/month',
        deadline: 'September 12, 2025',
        tags: ['Full-Time', 'Remote', 'Systems', 'Cloud'],
        description: 'Maintain server infrastructure and cloud services. Ensure system reliability and performance.',
        requirements: [
          'Experience with server administration',
          'Knowledge of cloud platforms',
          'Understanding of virtualization',
          'Scripting skills',
          'Troubleshooting ability'
        ],
        responsibilities: [
          'Manage server infrastructure',
          'Administer cloud services',
          'Implement backups',
          'Monitor system performance',
          'Troubleshoot issues',
          'Ensure security compliance'
        ],
        benefits: [
          'Remote work options',
          'Professional development',
          'Health benefits',
          'Performance bonuses',
          'Flexible schedule'
        ],
        aboutCompany: 'ITInfra provides reliable IT infrastructure solutions for businesses of all sizes. We keep systems running smoothly and securely.',
        companySize: '95',
        founded: '2017',
        offices: '3'
      },
      
      41: {
        id: 41,
        title: 'Wind Energy Technician',
        company: 'CleanFuture',
        companyLogo: '/images/company-logos/cleanfuture.png',
        location: 'Remote (Field)',
        posted: '2 days ago',
        experience: '2+ years',
        salary: 'KES 250,000 - 350,000/month',
        deadline: 'September 10, 2025',
        tags: ['Full-Time', 'Field', 'Energy', 'Technical'],
        description: 'Maintain and monitor wind turbines for maximum efficiency. Ensure reliable operation of renewable energy systems.',
        requirements: [
          'Technical certification',
          'Experience with wind turbines',
          'Understanding of electrical systems',
          'Physical fitness',
          'Safety consciousness'
        ],
        responsibilities: [
          'Maintain wind turbines',
          'Perform inspections',
          'Troubleshoot issues',
          'Ensure safety standards',
          'Maintain records',
          'Collaborate with engineers'
        ],
        benefits: [
          'Field allowances',
          'Health and safety equipment',
          'Training opportunities',
          'Performance bonuses',
          'Impactful work'
        ],
        aboutCompany: 'CleanFuture builds and maintains renewable energy infrastructure across Africa. We\'re creating a sustainable energy future.',
        companySize: '180',
        founded: '2016',
        offices: '6'
      },

      42: {
        id: 42,
        title: 'Solar Project Manager',
        company: 'SunPower',
        companyLogo: '/images/company-logos/sunpower.png',
        location: 'Nairobi, Kenya',
        posted: '1 week ago',
        experience: '5+ years',
        salary: 'KES 450,000 - 600,000/month',
        deadline: 'September 25, 2025',
        tags: ['Full-Time', 'Hybrid', 'Solar', 'Management'],
        description: 'Oversee installation of commercial solar energy systems. Manage projects from planning to completion.',
        requirements: [
          'Experience in solar project management',
          'Knowledge of solar technologies',
          'Project management certification',
          'Leadership skills',
          'Understanding of regulations'
        ],
        responsibilities: [
          'Plan solar projects',
          'Manage installation teams',
          'Control project budgets',
          'Ensure timeline adherence',
          'Coordinate with stakeholders',
          'Ensure quality standards'
        ],
        benefits: [
          'Competitive salary package',
          'Performance bonuses',
          'Health and retirement benefits',
          'Company vehicle',
          'Professional development'
        ],
        aboutCompany: 'SunPower delivers solar energy solutions that power businesses sustainably. We\'re lighting up Africa with clean energy.',
        companySize: '220',
        founded: '2014',
        offices: '7'
      },
      
      43: {
        id: 43,
        title: 'Fashion Designer',
        company: 'StyleHouse',
        companyLogo: '/images/company-logos/stylehouse.png',
        location: 'Nairobi, Kenya',
        posted: '3 days ago',
        experience: '3+ years',
        salary: 'KES 280,000 - 400,000/month',
        deadline: 'September 8, 2025',
        tags: ['Full-Time', 'On-site', 'Fashion', 'Design'],
        description: 'Design stylish collections and define trends in modern fashion. Create innovative fashion pieces that resonate with contemporary audiences.',
        requirements: [
          'Degree in fashion design or related field',
          'Portfolio of design work',
          'Knowledge of fashion trends',
          'Sewing and pattern-making skills',
          'Creative vision and innovation'
        ],
        responsibilities: [
          'Design fashion collections',
          'Create technical specifications',
          'Select fabrics and materials',
          'Oversee garment production',
          'Collaborate with marketing teams',
          'Stay current with fashion trends'
        ],
        benefits: [
          'Creative work environment',
          'Employee discount',
          'Fashion show opportunities',
          'Health benefits',
          'Performance bonuses'
        ],
        aboutCompany: 'StyleHouse is a leading fashion brand that creates contemporary, stylish clothing for the modern African consumer. We blend traditional influences with modern design.',
        companySize: '120',
        founded: '2015',
        offices: '5'
      },
      
      44: {
        id: 44,
        title: 'Retail Merchandiser',
        company: 'FashionHub',
        companyLogo: '/images/company-logos/fashionhub.png',
        location: 'Nairobi, Kenya',
        posted: '2 days ago',
        experience: '2+ years',
        salary: 'KES 180,000 - 250,000/month',
        deadline: 'September 8, 2025',
        tags: ['Full-Time', 'On-site', 'Retail', 'Fashion'],
        description: 'Plan and execute product displays for fashion retailers. Create compelling visual merchandising that drives sales and enhances brand image.',
        requirements: [
          'Experience in retail merchandising',
          'Knowledge of visual merchandising principles',
          'Understanding of fashion trends',
          'Creative eye for display',
          'Strong organizational skills'
        ],
        responsibilities: [
          'Design product displays',
          'Plan store layouts',
          'Coordinate with buying teams',
          'Monitor inventory levels',
          'Analyze sales data',
          'Train store staff on merchandising'
        ],
        benefits: [
          'Employee discount',
          'Flexible schedule',
          'Health benefits',
          'Performance bonuses',
          'Creative work environment'
        ],
        aboutCompany: 'FashionHub is a leading fashion retailer with stores across East Africa. We bring the latest fashion trends to our customers with style and affordability.',
        companySize: '200',
        founded: '2015',
        offices: '15'
      }
    }

    // Get the job based on ID
    const job = computed(() => {
      return jobDB[jobId] || {
        title: 'Job Not Found',
        company: 'Unknown',
        description: 'The job you are looking for does not exist.',
        requirements: [],
        responsibilities: [],
        benefits: []
      }
    })

    return {
      job,
      benefitIcons
    }
  }
}
</script>

<style scoped>
.job-details {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.job-header {
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  align-items: flex-start;
}

.company-logo-container {
  flex-shrink: 0;
}

.company-logo {
  width: 120px;
  height: 120px;
  object-fit: contain;
  border-radius: 12px;
  background: #f5f5f5;
  padding: 1rem;
  border: 1px solid #e0e0e0;
}

.job-info {
  flex-grow: 1;
}

.job-info h1 {
  font-size: 2.5rem;
  color: #1a1a2e;
  margin-bottom: 1rem;
}

.company-info {
  margin-bottom: 1.5rem;
}

.company-name {
  font-size: 1.3rem;
  font-weight: 600;
  color: #4dd0e1;
  margin-bottom: 0.5rem;
}

.location, .posted-date {
  color: #666;
  margin-bottom: 0.3rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.tag {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.apply-btn {
  display: inline-block;
  background: #4dd0e1;
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: background 0.3s ease;
}

.apply-btn:hover {
  background: #26c6da;
}

.apply-btn.large {
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
}

.job-body {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  background: #f8fdff;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #e0f7fa;
}

.overview-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.label {
  font-weight: 600;
  color: #666;
}

.value {
  font-size: 1.1rem;
  color: #1a1a2e;
  font-weight: 500;
}

.description h2,
.requirements h2,
.responsibilities h2,
.benefits h2,
.about-company h2 {
  color: #1a1a2e;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.description p {
  line-height: 1.7;
  color: #444;
  font-size: 1.1rem;
}

.requirements ul,
.responsibilities ul {
  list-style: none;
  padding: 0;
}

.requirements li,
.responsibilities li {
  padding: 0.5rem 0;
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
}

.check-icon,
.bullet {
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.benefit-card {
  background: #f8fdff;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  border: 1px solid #e0f7fa;
  transition: transform 0.3s ease;
}

.benefit-card:hover {
  transform: translateY(-5px);
}

.benefit-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.benefit-card p {
  margin: 0;
  font-weight: 500;
  color: #1a1a2e;
}

.about-company p {
  line-height: 1.7;
  color: #444;
  margin-bottom: 2rem;
}

.company-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  text-align: center;
}

.stat {
  background: #f8fdff;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #e0f7fa;
}

.number {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: #4dd0e1;
  margin-bottom: 0.5rem;
}

.stat .label {
  color: #666;
  font-weight: 500;
}

.apply-footer {
  text-align: center;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e0e0e0;
}

/* Responsive Design */
@media (max-width: 768px) {
  .job-header {
    flex-direction: column;
    text-align: center;
  }

  .company-logo {
    width: 100px;
    height: 100px;
  }

  .job-info h1 {
    font-size: 2rem;
  }

  .overview {
    grid-template-columns: 1fr;
  }

  .benefits-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }

  .company-stats {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  }
}

@media (max-width: 480px) {
  .job-details {
    padding: 1rem;
  }

  .tags {
    justify-content: center;
  }

  .benefits-grid {
    grid-template-columns: 1fr;
  }
}
</style>