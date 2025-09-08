<template>
  <v-container class="cv-builder">
    <!-- Header Section -->
    <section class="header-section text-center py-8">
      <v-container>
        <v-icon size="64" color="primary" class="mb-4">mdi-file-document-edit</v-icon>
        <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">Professional CV Builder</h1>
        <p class="text-h6 text-medium-emphasis mb-6">Create a standout resume that gets you noticed by employers</p>
        
        <!-- Progress Indicator -->
        <v-stepper alt-labels v-model="currentStep" class="elevation-2 rounded-lg mb-6">
          <v-stepper-header>
            <v-stepper-item
              v-for="(step, index) in steps"
              :key="index"
              :value="index + 1"
              :title="step.title"
              :complete="currentStep > index + 1"
            ></v-stepper-item>
          </v-stepper-header>
        </v-stepper>
      </v-container>
    </section>

    <!-- Main Content -->
    <section class="builder-section py-6">
      <v-container>
        <v-row>
          <!-- Left Panel - Form -->
          <v-col cols="12" lg="7" class="form-col">
            <v-card class="form-card" elevation="2" rounded="lg">
              <v-card-title class="text-h5 font-weight-bold">
                {{ steps[currentStep - 1]?.title }}
              </v-card-title>
              
              <v-card-text>
                <!-- Step 1: Personal Information -->
                <div v-if="currentStep === 1" class="step-content">
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="cvData.personalInfo.firstName"
                        label="First Name"
                        variant="outlined"
                        required
                      />
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="cvData.personalInfo.lastName"
                        label="Last Name"
                        variant="outlined"
                        required
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-text-field
                        v-model="cvData.personalInfo.email"
                        label="Email"
                        type="email"
                        variant="outlined"
                        required
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-text-field
                        v-model="cvData.personalInfo.phone"
                        label="Phone"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-text-field
                        v-model="cvData.personalInfo.location"
                        label="Location"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-text-field
                        v-model="cvData.personalInfo.linkedin"
                        label="LinkedIn URL"
                        variant="outlined"
                        prepend-inner-icon="mdi-linkedin"
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-textarea
                        v-model="cvData.personalInfo.summary"
                        label="Professional Summary"
                        variant="outlined"
                        rows="3"
                        counter="200"
                        hint="Brief overview of your professional background"
                      />
                    </v-col>
                  </v-row>
                </div>

                <!-- Step 2: Work Experience -->
                <div v-if="currentStep === 2" class="step-content">
                  <div v-for="(experience, index) in cvData.experience" :key="index" class="experience-item mb-6">
                    <div class="d-flex justify-space-between align-center mb-4">
                      <h4 class="text-h6">Experience {{ index + 1 }}</h4>
                      <v-btn
                        v-if="cvData.experience.length > 1"
                        icon
                        color="error"
                        size="small"
                        @click="removeExperience(index)"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </div>
                    
                    <v-row>
                      <v-col cols="12">
                        <v-text-field
                          v-model="experience.company"
                          label="Company"
                          variant="outlined"
                          required
                        />
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="experience.position"
                          label="Position"
                          variant="outlined"
                          required
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="experience.startDate"
                          label="Start Date"
                          type="month"
                          variant="outlined"
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="experience.endDate"
                          label="End Date"
                          type="month"
                          variant="outlined"
                          placeholder="Present"
                        />
                      </v-col>
                      <v-col cols="12">
                        <v-textarea
                          v-model="experience.description"
                          label="Description"
                          variant="outlined"
                          rows="3"
                          counter="250"
                          hint="Describe your responsibilities and achievements"
                        />
                      </v-col>
                    </v-row>
                    <v-divider v-if="index < cvData.experience.length - 1" class="my-4" />
                  </div>
                  
                  <v-btn
                    color="primary"
                    variant="outlined"
                    @click="addExperience"
                    class="mt-4"
                  >
                    <v-icon start>mdi-plus</v-icon>
                    Add Another Experience
                  </v-btn>
                </div>

                <!-- Step 3: Education -->
                <div v-if="currentStep === 3" class="step-content">
                  <div v-for="(education, index) in cvData.education" :key="index" class="education-item mb-6">
                    <div class="d-flex justify-space-between align-center mb-4">
                      <h4 class="text-h6">Education {{ index + 1 }}</h4>
                      <v-btn
                        v-if="cvData.education.length > 1"
                        icon
                        color="error"
                        size="small"
                        @click="removeEducation(index)"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </div>
                    
                    <v-row>
                      <v-col cols="12">
                        <v-text-field
                          v-model="education.institution"
                          label="Institution"
                          variant="outlined"
                          required
                        />
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="education.degree"
                          label="Degree"
                          variant="outlined"
                          required
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="education.startDate"
                          label="Start Date"
                          type="month"
                          variant="outlined"
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="education.endDate"
                          label="End Date"
                          type="month"
                          variant="outlined"
                        />
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="education.gpa"
                          label="GPA"
                          variant="outlined"
                          type="number"
                          step="0.1"
                          min="0"
                          max="4.0"
                        />
                      </v-col>
                    </v-row>
                    <v-divider v-if="index < cvData.education.length - 1" class="my-4" />
                  </div>
                  
                  <v-btn
                    color="primary"
                    variant="outlined"
                    @click="addEducation"
                    class="mt-4"
                  >
                    <v-icon start>mdi-plus</v-icon>
                    Add Another Education
                  </v-btn>
                </div>

                <!-- Step 4: Skills -->
                <div v-if="currentStep === 4" class="step-content">
                  <v-row>
                    <v-col cols="12">
                      <v-combobox
                        v-model="cvData.skills.technical"
                        label="Technical Skills"
                        variant="outlined"
                        multiple
                        chips
                        hint="e.g., JavaScript, Python, React, etc."
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-combobox
                        v-model="cvData.skills.soft"
                        label="Soft Skills"
                        variant="outlined"
                        multiple
                        chips
                        hint="e.g., Leadership, Communication, Teamwork, etc."
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-combobox
                        v-model="cvData.skills.languages"
                        label="Languages"
                        variant="outlined"
                        multiple
                        chips
                        hint="e.g., English (Fluent), Spanish (Intermediate), etc."
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-combobox
                        v-model="cvData.skills.certifications"
                        label="Certifications"
                        variant="outlined"
                        multiple
                        chips
                        hint="e.g., AWS Certified, PMP, etc."
                      />
                    </v-col>
                  </v-row>
                </div>

                <!-- Step 5: Customization -->
                <div v-if="currentStep === 5" class="step-content">
                  <v-row>
                    <v-col cols="12">
                      <v-select
                        v-model="cvData.template"
                        :items="templates"
                        label="CV Template"
                        variant="outlined"
                        required
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-select
                        v-model="cvData.colorScheme"
                        :items="colorSchemes"
                        label="Color Scheme"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-select
                        v-model="cvData.font"
                        :items="fonts"
                        label="Font Style"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-switch
                        v-model="cvData.atsOptimized"
                        label="ATS Optimized"
                        color="primary"
                        hint="Optimize for Applicant Tracking Systems"
                        persistent-hint
                      />
                    </v-col>
                    <v-col cols="12">
                      <v-switch
                        v-model="cvData.includePhoto"
                        label="Include Profile Photo"
                        color="primary"
                      />
                    </v-col>
                  </v-row>
                </div>
              </v-card-text>

              <!-- Navigation Buttons -->
              <v-card-actions class="px-6 pb-6">
                <v-btn
                  v-if="currentStep > 1"
                  variant="text"
                  color="primary"
                  @click="previousStep"
                >
                  <v-icon start>mdi-arrow-left</v-icon>
                  Previous
                </v-btn>
                
                <v-spacer />
                
                <v-btn
                  v-if="currentStep < steps.length"
                  color="primary"
                  @click="nextStep"
                >
                  Next
                  <v-icon end>mdi-arrow-right</v-icon>
                </v-btn>
                
                <v-btn
                  v-if="currentStep === steps.length"
                  color="success"
                  @click="generateCV"
                  :loading="generating"
                >
                  <v-icon start>mdi-file-download</v-icon>
                  Generate CV
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

          <!-- Right Panel - Preview -->
          <v-col cols="12" lg="5" class="preview-col">
            <v-card class="preview-card" elevation="2" rounded="lg">
              <v-card-title class="text-h5 font-weight-bold">
                Live Preview
                <v-spacer />
                <v-btn
                  icon
                  variant="text"
                  @click="refreshPreview"
                  size="small"
                >
                  <v-icon>mdi-refresh</v-icon>
                </v-btn>
              </v-card-title>
              
              <v-card-text class="preview-content">
                <div class="cv-preview">
                  <!-- CV Preview Content -->
                  <div class="cv-header text-center mb-6">
                    <h2 class="text-h4 font-weight-bold primary--text">
                      {{ cvData.personalInfo.firstName }} {{ cvData.personalInfo.lastName }}
                    </h2>
                    <p class="text-body-1">
                      {{ cvData.personalInfo.email }} • {{ cvData.personalInfo.phone }} • {{ cvData.personalInfo.location }}
                    </p>
                    <p v-if="cvData.personalInfo.linkedin" class="text-body-2">
                      LinkedIn: {{ cvData.personalInfo.linkedin }}
                    </p>
                  </div>

                  <div v-if="cvData.personalInfo.summary" class="cv-section mb-4">
                    <h3 class="text-h6 font-weight-bold section-title">Professional Summary</h3>
                    <p class="text-body-2">{{ cvData.personalInfo.summary }}</p>
                  </div>

                  <div v-if="cvData.experience.length > 0 && cvData.experience[0].company" class="cv-section mb-4">
                    <h3 class="text-h6 font-weight-bold section-title">Work Experience</h3>
                    <div v-for="(exp, index) in cvData.experience" :key="index" class="experience-item mb-3">
                      <div class="d-flex justify-space-between">
                        <h4 class="text-body-1 font-weight-medium">{{ exp.position }}</h4>
                        <span class="text-caption">
                          {{ exp.startDate }} - {{ exp.endDate || 'Present' }}
                        </span>
                      </div>
                      <p class="text-body-2 font-weight-medium">{{ exp.company }}</p>
                      <p class="text-caption">{{ exp.description }}</p>
                    </div>
                  </div>

                  <div v-if="cvData.education.length > 0 && cvData.education[0].institution" class="cv-section mb-4">
                    <h3 class="text-h6 font-weight-bold section-title">Education</h3>
                    <div v-for="(edu, index) in cvData.education" :key="index" class="education-item mb-3">
                      <div class="d-flex justify-space-between">
                        <h4 class="text-body-1 font-weight-medium">{{ edu.degree }}</h4>
                        <span class="text-caption">
                          {{ edu.startDate }} - {{ edu.endDate }}
                        </span>
                      </div>
                      <p class="text-body-2 font-weight-medium">{{ edu.institution }}</p>
                      <p v-if="edu.gpa" class="text-caption">GPA: {{ edu.gpa }}</p>
                    </div>
                  </div>

                  <div v-if="cvData.skills.technical.length > 0" class="cv-section">
                    <h3 class="text-h6 font-weight-bold section-title">Skills</h3>
                    <div class="skills-grid">
                      <div v-if="cvData.skills.technical.length > 0" class="skill-category mb-2">
                        <strong>Technical:</strong> {{ cvData.skills.technical.join(', ') }}
                      </div>
                      <div v-if="cvData.skills.soft.length > 0" class="skill-category mb-2">
                        <strong>Soft Skills:</strong> {{ cvData.skills.soft.join(', ') }}
                      </div>
                      <div v-if="cvData.skills.languages.length > 0" class="skill-category mb-2">
                        <strong>Languages:</strong> {{ cvData.skills.languages.join(', ') }}
                      </div>
                      <div v-if="cvData.skills.certifications.length > 0" class="skill-category">
                        <strong>Certifications:</strong> {{ cvData.skills.certifications.join(', ') }}
                      </div>
                    </div>
                  </div>
                </div>
              </v-card-text>

              <v-card-actions class="px-6 pb-6">
                <v-btn
                  color="primary"
                  variant="outlined"
                  block
                  :disabled="!isFormValid"
                  @click="saveProgress"
                >
                  <v-icon start>mdi-content-save</v-icon>
                  Save Progress
                </v-btn>
              </v-card-actions>
            </v-card>

            <!-- Tips Card -->
            <v-card class="tips-card mt-6" elevation="1" rounded="lg">
              <v-card-title class="text-h6 font-weight-bold">
                <v-icon color="primary" class="mr-2">mdi-lightbulb</v-icon>
                Pro Tips
              </v-card-title>
              <v-card-text>
                <ul class="tips-list">
                  <li v-for="(tip, index) in tips[currentStep - 1]" :key="index" class="text-caption mb-2">
                    {{ tip }}
                  </li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Success Dialog -->
    <v-dialog v-model="successDialog" max-width="500">
      <v-card rounded="lg">
        <v-card-title class="text-h5 font-weight-bold text-center">
          <v-icon color="success" size="48" class="mb-4">mdi-check-circle</v-icon>
          <div>CV Generated Successfully!</div>
        </v-card-title>
        <v-card-text class="text-center">
          <p class="text-body-1 mb-4">Your professional CV is ready to download.</p>
          <p class="text-caption text-medium-emphasis">Formats available: PDF, Word, and Plain Text</p>
        </v-card-text>
        <v-card-actions class="justify-center pb-6">
          <v-btn color="primary" variant="flat" @click="downloadCV('pdf')">
            <v-icon start>mdi-file-pdf</v-icon>
            Download PDF
          </v-btn>
          <v-btn variant="outlined" color="primary" @click="downloadCV('word')">
            <v-icon start>mdi-file-word</v-icon>
            Download Word
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: 'CVBuilder',
  data() {
    return {
      currentStep: 1,
      generating: false,
      successDialog: false,
      steps: [
        { title: 'Personal Information' },
        { title: 'Work Experience' },
        { title: 'Education' },
        { title: 'Skills' },
        { title: 'Customization' }
      ],
      cvData: {
        personalInfo: {
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          location: '',
          linkedin: '',
          summary: ''
        },
        experience: [
          {
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            description: ''
          }
        ],
        education: [
          {
            institution: '',
            degree: '',
            startDate: '',
            endDate: '',
            gpa: ''
          }
        ],
        skills: {
          technical: [],
          soft: [],
          languages: [],
          certifications: []
        },
        template: 'Modern',
        colorScheme: 'Blue',
        font: 'Roboto',
        atsOptimized: true,
        includePhoto: false
      },
      templates: ['Modern', 'Professional', 'Creative', 'Minimalist', 'Executive'],
      colorSchemes: ['Blue', 'Green', 'Purple', 'Gray', 'Orange'],
      fonts: ['Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Merriweather'],
      tips: [
        [
          'Use a professional email address',
          'Keep your summary concise and impactful',
          'Include relevant links like LinkedIn'
        ],
        [
          'Use action verbs to describe achievements',
          'Quantify results when possible (e.g., "Increased sales by 20%")',
          'Focus on recent and relevant experience'
        ],
        [
          'List your highest degree first',
          'Include relevant coursework if you\'re a recent graduate',
          'Mention academic achievements and honors'
        ],
        [
          'Tailor skills to the job you\'re applying for',
          'Include both technical and soft skills',
          'Be honest about your proficiency levels'
        ],
        [
          'Choose a template that matches your industry',
          'ATS-friendly formats avoid graphics and columns',
          'Keep it to 1-2 pages maximum'
        ]
      ]
    }
  },
  computed: {
    isFormValid() {
      // Basic validation - check if required fields are filled
      if (this.currentStep === 1) {
        return this.cvData.personalInfo.firstName && 
               this.cvData.personalInfo.lastName && 
               this.cvData.personalInfo.email
      }
      return true
    }
  },
  methods: {
    nextStep() {
      if (this.currentStep < this.steps.length) {
        this.currentStep++
      }
    },
    previousStep() {
      if (this.currentStep > 1) {
        this.currentStep--
      }
    },
    addExperience() {
      this.cvData.experience.push({
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      })
    },
    removeExperience(index) {
      if (this.cvData.experience.length > 1) {
        this.cvData.experience.splice(index, 1)
      }
    },
    addEducation() {
      this.cvData.education.push({
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
        gpa: ''
      })
    },
    removeEducation(index) {
      if (this.cvData.education.length > 1) {
        this.cvData.education.splice(index, 1)
      }
    },
    generateCV() {
      this.generating = true
      // Simulate CV generation process
      setTimeout(() => {
        this.generating = false
        this.successDialog = true
      }, 2000)
    },
    downloadCV(format) {
      this.$toast.success(`Downloading CV in ${format.toUpperCase()} format`)
      this.successDialog = false
      // In a real app, this would trigger actual file download
    },
    saveProgress() {
      this.$toast.success('Your CV progress has been saved!')
      // In a real app, this would save to local storage or backend
    },
    refreshPreview() {
      this.$toast.info('Preview refreshed')
    }
  },
  mounted() {
    // Load saved progress if available
    const savedData = localStorage.getItem('cvBuilderData')
    if (savedData) {
      this.cvData = JSON.parse(savedData)
    }
  },
  watch: {
    cvData: {
      handler(newData) {
        // Auto-save progress
        localStorage.setItem('cvBuilderData', JSON.stringify(newData))
      },
      deep: true
    }
  }
}
</script>

<style scoped>
.cv-builder {
  padding-top: 24px;
  padding-bottom: 48px;
}

.header-section {
  background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.05) 0%, rgba(var(--v-theme-secondary), 0.05) 100%);
  border-radius: 16px;
  margin-bottom: 24px;
}

.form-card, .preview-card {
  height: 100%;
}

.step-content {
  padding: 8px 0;
}

.experience-item, .education-item {
  padding: 16px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.02);
}

.preview-content {
  min-height: 600px;
  max-height: 700px;
  overflow-y: auto;
}

.cv-preview {
  padding: 24px;
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.cv-header {
  border-bottom: 2px solid rgb(var(--v-theme-primary));
  padding-bottom: 16px;
}

.section-title {
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  padding-bottom: 8px;
  margin-bottom: 12px;
}

.skills-grid {
  display: grid;
  gap: 8px;
}

.skill-category {
  padding: 8px;
  background: rgba(var(--v-theme-primary), 0.05);
  border-radius: 4px;
}

.tips-list {
  list-style-type: none;
  padding-left: 0;
}

.tips-list li::before {
  content: '💡';
  margin-right: 8px;
  color: rgb(var(--v-theme-primary));
}

/* Smooth transitions */
:deep(.v-stepper__step) {
  transition: all 0.3s ease;
}

:deep(.v-stepper__step--complete) {
  background-color: rgba(var(--v-theme-primary), 0.1);
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .header-section h1 {
    font-size: 2.2rem !important;
  }
  
  .preview-col {
    margin-top: 24px;
  }
}

@media (max-width: 600px) {
  .header-section h1 {
    font-size: 1.8rem !important;
  }
  
  :deep(.v-stepper__header) {
    flex-direction: column;
    gap: 8px;
  }
  
  .cv-preview {
    padding: 16px;
  }
}

/* Custom scrollbar for preview */
.preview-content::-webkit-scrollbar {
  width: 6px;
}

.preview-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.preview-content::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.preview-content::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style> 