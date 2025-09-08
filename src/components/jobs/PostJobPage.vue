<template>
  <v-container class="post-job-page">
    <v-row justify="center">
      <v-col cols="12" md="10" lg="8">
        <!-- Header Section -->
        <div class="text-center mb-8">
          <v-icon color="primary" size="64" class="mb-4">mdi-briefcase-plus</v-icon>
          <h1 class="text-h3 font-weight-bold primary--text">Post a New Job</h1>
          <p class="text-h6 font-weight-regular">Reach thousands of qualified candidates with your job listing</p>
        </div>

        <!-- Progress Stepper -->
        <v-stepper v-model="currentStep" class="elevation-2 mb-8">
          <v-stepper-header class="elevation-0">
            <v-stepper-step :complete="currentStep > 1" step="1" color="primary">
              Job Details
            </v-stepper-step>
            <v-divider></v-divider>
            <v-stepper-step :complete="currentStep > 2" step="2" color="primary">
              Requirements
            </v-stepper-step>
            <v-divider></v-divider>
            <v-stepper-step step="3" color="primary">
              Company Info
            </v-stepper-step>
          </v-stepper-header>

          <v-stepper-items>
            <!-- Step 1: Job Details -->
            <v-stepper-content step="1">
              <v-card class="pa-6" elevation="0">
                <h2 class="text-h5 mb-6">Job Information</h2>
                
                <v-form ref="step1Form" v-model="step1Valid">
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.title"
                        :rules="requiredRules"
                        label="Job Title*"
                        outlined
                        placeholder="e.g., Senior Frontend Developer"
                        prepend-inner-icon="mdi-briefcase"
                        required
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="jobData.category"
                        :items="jobCategories"
                        :rules="requiredRules"
                        label="Job Category*"
                        outlined
                        prepend-inner-icon="mdi-folder"
                        required
                      ></v-select>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="jobData.type"
                        :items="jobTypes"
                        :rules="requiredRules"
                        label="Job Type*"
                        outlined
                        prepend-inner-icon="mdi-clock"
                        required
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="jobData.experience"
                        :items="experienceLevels"
                        :rules="requiredRules"
                        label="Experience Level*"
                        outlined
                        prepend-inner-icon="mdi-account-star"
                        required
                      ></v-select>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.salary.min"
                        label="Minimum Salary"
                        outlined
                        placeholder="e.g., 50000"
                        prefix="$"
                        type="number"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.salary.max"
                        label="Maximum Salary"
                        outlined
                        placeholder="e.g., 80000"
                        prefix="$"
                        type="number"
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="jobData.locationType"
                        :items="locationTypes"
                        :rules="requiredRules"
                        label="Work Location*"
                        outlined
                        prepend-inner-icon="mdi-map-marker"
                        required
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-if="jobData.locationType === 'On-site' || jobData.locationType === 'Hybrid'"
                        v-model="jobData.location"
                        :rules="jobData.locationType !== 'Remote' ? requiredRules : []"
                        label="Location*"
                        outlined
                        placeholder="e.g., Nairobi, Kenya"
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <v-textarea
                    v-model="jobData.description"
                    :rules="requiredRules"
                    label="Job Description*"
                    outlined
                    placeholder="Describe the role, responsibilities, and what makes this position unique..."
                    rows="4"
                    counter="1000"
                    prepend-inner-icon="mdi-text"
                  ></v-textarea>

                  <div class="d-flex justify-space-between mt-6">
                    <v-btn text disabled>Back</v-btn>
                    <v-btn color="primary" @click="nextStep" :disabled="!step1Valid">
                      Continue
                      <v-icon right>mdi-arrow-right</v-icon>
                    </v-btn>
                  </div>
                </v-form>
              </v-card>
            </v-stepper-content>

            <!-- Step 2: Requirements -->
            <v-stepper-content step="2">
              <v-card class="pa-6" elevation="0">
                <h2 class="text-h5 mb-6">Job Requirements</h2>
                
                <v-form ref="step2Form" v-model="step2Valid">
                  <v-row>
                    <v-col cols="12">
                      <v-combobox
                        v-model="jobData.skills"
                        :items="commonSkills"
                        label="Required Skills*"
                        multiple
                        outlined
                        chips
                        :rules="requiredRules"
                        placeholder="Add skills required for this position"
                        prepend-inner-icon="mdi-tools"
                      ></v-combobox>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.education"
                        label="Education Requirements"
                        outlined
                        placeholder="e.g., Bachelor's Degree in Computer Science"
                        prepend-inner-icon="mdi-school"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.experienceYears"
                        label="Years of Experience"
                        outlined
                        type="number"
                        placeholder="e.g., 3"
                        suffix="years"
                        prepend-inner-icon="mdi-calendar"
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <div class="mb-4">
                    <h3 class="text-h6 mb-2">Key Responsibilities</h3>
                    <v-textarea
                      v-for="(responsibility, index) in jobData.responsibilities"
                      :key="index"
                      v-model="jobData.responsibilities[index]"
                      outlined
                      :placeholder="`Responsibility ${index + 1}`"
                      class="mb-2"
                    >
                      <template v-slot:append>
                        <v-btn icon small @click="removeResponsibility(index)" v-if="jobData.responsibilities.length > 1">
                          <v-icon color="error">mdi-close</v-icon>
                        </v-btn>
                      </template>
                    </v-textarea>
                    <v-btn text color="primary" @click="addResponsibility">
                      <v-icon left>mdi-plus</v-icon>
                      Add Another Responsibility
                    </v-btn>
                  </div>

                  <div class="mb-4">
                    <h3 class="text-h6 mb-2">Benefits & Perks</h3>
                    <v-chip-group
                      v-model="jobData.benefits"
                      multiple
                      column
                    >
                      <v-chip
                        v-for="benefit in benefitsOptions"
                        :key="benefit"
                        filter
                        color="primary"
                        outlined
                      >
                        {{ benefit }}
                      </v-chip>
                    </v-chip-group>
                  </div>

                  <div class="d-flex justify-space-between mt-6">
                    <v-btn text @click="currentStep--">
                      <v-icon left>mdi-arrow-left</v-icon>
                      Back
                    </v-btn>
                    <v-btn color="primary" @click="nextStep">
                      Continue
                      <v-icon right>mdi-arrow-right</v-icon>
                    </v-btn>
                  </div>
                </v-form>
              </v-card>
            </v-stepper-content>

            <!-- Step 3: Company Info -->
            <v-stepper-content step="3">
              <v-card class="pa-6" elevation="0">
                <h2 class="text-h5 mb-6">Company Information</h2>
                
                <v-form ref="step3Form" v-model="step3Valid">
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.company.name"
                        :rules="requiredRules"
                        label="Company Name*"
                        outlined
                        prepend-inner-icon="mdi-office-building"
                        required
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.company.website"
                        label="Company Website"
                        outlined
                        placeholder="https://example.com"
                        prepend-inner-icon="mdi-web"
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12">
                      <v-textarea
                        v-model="jobData.company.description"
                        :rules="requiredRules"
                        label="Company Description*"
                        outlined
                        rows="3"
                        placeholder="Tell candidates about your company culture, mission, and values..."
                        counter="500"
                      ></v-textarea>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12" md="6">
                      <v-file-input
                        v-model="companyLogo"
                        label="Company Logo"
                        outlined
                        prepend-inner-icon="mdi-image"
                        accept="image/*"
                        show-size
                        truncate-length="15"
                      ></v-file-input>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="jobData.applicationDeadline"
                        label="Application Deadline"
                        outlined
                        type="date"
                        prepend-inner-icon="mdi-calendar"
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12">
                      <v-text-field
                        v-model="jobData.applicationInstructions"
                        label="Application Instructions"
                        outlined
                        placeholder="e.g., Apply through our website or email your resume to..."
                        prepend-inner-icon="mdi-email"
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <v-checkbox
                    v-model="jobData.termsAgreed"
                    :rules="[v => !!v || 'You must agree to terms']"
                    color="primary"
                  >
                    <template v-slot:label>
                      <div>
                        I confirm that this job posting complies with all applicable laws and regulations
                      </div>
                    </template>
                  </v-checkbox>

                  <div class="d-flex justify-space-between mt-6">
                    <v-btn text @click="currentStep--">
                      <v-icon left>mdi-arrow-left</v-icon>
                      Back
                    </v-btn>
                    <v-btn 
                      color="primary" 
                      :loading="loading" 
                      @click="submitJob" 
                      :disabled="!step3Valid || !jobData.termsAgreed"
                    >
                      <v-icon left>mdi-check</v-icon>
                      Post Job
                    </v-btn>
                  </div>
                </v-form>
              </v-card>
            </v-stepper-content>
          </v-stepper-items>
        </v-stepper>

        <!-- Preview Card -->
        <v-expand-transition>
          <v-card v-if="showPreview" class="mb-6" elevation="2">
            <v-card-title class="primary white--text">
              <v-icon left>mdi-eye</v-icon>
              Job Preview
            </v-card-title>
            <v-card-text class="pa-6">
              <h3 class="text-h6 primary--text">{{ jobData.title }}</h3>
              <p class="text-body-1">{{ jobData.company.name }}</p>
              <v-chip small class="mr-2 mb-2" color="primary">
                {{ jobData.type }}
              </v-chip>
              <v-chip small class="mr-2 mb-2" color="secondary">
                {{ jobData.locationType }}
              </v-chip>
              <v-chip small class="mr-2 mb-2">
                {{ jobData.experience }}
              </v-chip>
              
              <p class="text-body-1 mt-4">{{ jobData.description }}</p>
              
              <h4 class="text-subtitle-1 mt-4">Key Responsibilities:</h4>
              <ul>
                <li v-for="(resp, index) in jobData.responsibilities" :key="index">{{ resp }}</li>
              </ul>
            </v-card-text>
          </v-card>
        </v-expand-transition>
      </v-col>
    </v-row>

    <!-- Success Dialog -->
    <v-dialog v-model="successDialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="success white--text">
          <v-icon left>mdi-check-circle</v-icon>
          Job Posted Successfully!
        </v-card-title>
        <v-card-text class="pa-4 text-center">
          <v-icon color="success" size="64" class="mb-4">mdi-check-decagram</v-icon>
          <h3 class="text-h5 mb-2">Your job listing is now live</h3>
          <p class="text-body-1">Your job posting has been successfully submitted and is now visible to candidates.</p>
        </v-card-text>
        <v-card-actions class="pa-4 justify-center">
          <v-btn color="primary" @click="resetForm" large>
            Post Another Job
          </v-btn>
          <v-btn text @click="successDialog = false" large>
            View Job
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: 'PostJobPage',
  data() {
    return {
      currentStep: 1,
      loading: false,
      successDialog: false,
      step1Valid: false,
      step2Valid: false,
      step3Valid: false,
      showPreview: false,
      companyLogo: null,
      requiredRules: [
        v => !!v || 'This field is required',
      ],
      jobCategories: [
        'Software Development',
        'Artificial Intelligence & Machine Learning',
        'Cybersecurity',
        'Data Science',
        'Cloud Computing',
        'Game Development',
        'Blockchain & Web3',
        'Systems & Hardware',
        'UI/UX & Product',
        'Education',
        'Health Care',
        'Agriculture',
        'Utilities',
        'Construction',
        'Transportation',
        'Information',
        'Financial Services',
        'Professional Services',
        'Arts',
        'ICT',
        'Clean Energy',
        'Fashion Design & Retail'
      ],
      jobTypes: [
        'Full-time',
        'Part-time',
        'Contract',
        'Freelance',
        'Internship',
        'Temporary'
      ],
      experienceLevels: [
        'Internship',
        'Entry Level',
        'Mid Level',
        'Senior Level',
        'Executive'
      ],
      locationTypes: [
        'Remote',
        'On-site',
        'Hybrid'
      ],
      commonSkills: [
        'JavaScript',
        'Python',
        'Java',
        'React',
        'Vue.js',
        'Angular',
        'Node.js',
        'SQL',
        'AWS',
        'Docker',
        'Kubernetes',
        'Machine Learning',
        'Data Analysis',
        'UI/UX Design',
        'Project Management',
        'Agile Methodology',
        'DevOps',
        'CI/CD',
        'TensorFlow',
        'PyTorch'
      ],
      benefitsOptions: [
        'Health Insurance',
        'Dental Insurance',
        'Vision Insurance',
        'Retirement Plan',
        'Paid Time Off',
        'Flexible Hours',
        'Remote Work',
        'Professional Development',
        'Wellness Program',
        'Gym Membership',
        'Stock Options',
        'Bonus Program',
        'Childcare Assistance',
        'Tuition Reimbursement',
        'Company Events',
        'Free Lunch',
        'Commuter Benefits'
      ],
      jobData: {
        title: '',
        category: '',
        type: '',
        experience: '',
        locationType: 'Remote',
        location: '',
        description: '',
        salary: {
          min: '',
          max: ''
        },
        skills: [],
        education: '',
        experienceYears: '',
        responsibilities: [''],
        benefits: [],
        company: {
          name: '',
          website: '',
          description: ''
        },
        applicationDeadline: '',
        applicationInstructions: '',
        termsAgreed: false
      }
    }
  },
  computed: {
    salaryRange() {
      if (this.jobData.salary.min && this.jobData.salary.max) {
        return `$${this.jobData.salary.min} - $${this.jobData.salary.max}`
      } else if (this.jobData.salary.min) {
        return `From $${this.jobData.salary.min}`
      } else if (this.jobData.salary.max) {
        return `Up to $${this.jobData.salary.max}`
      }
      return 'Negotiable'
    }
  },
  methods: {
    nextStep() {
      if (this.currentStep === 1 && this.$refs.step1Form.validate()) {
        this.currentStep++
        this.showPreview = true
      } else if (this.currentStep === 2) {
        this.currentStep++
      }
    },
    addResponsibility() {
      this.jobData.responsibilities.push('')
    },
    removeResponsibility(index) {
      this.jobData.responsibilities.splice(index, 1)
    },
    async submitJob() {
      if (this.$refs.step3Form.validate()) {
        this.loading = true
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        this.loading = false
        this.successDialog = true
        
        // In a real application, you would submit to your backend here
        console.log('Job data submitted:', this.jobData)
      }
    },
    resetForm() {
      this.currentStep = 1
      this.successDialog = false
      this.showPreview = false
      this.companyLogo = null
      this.jobData = {
        title: '',
        category: '',
        type: '',
        experience: '',
        locationType: 'Remote',
        location: '',
        description: '',
        salary: {
          min: '',
          max: ''
        },
        skills: [],
        education: '',
        experienceYears: '',
        responsibilities: [''],
        benefits: [],
        company: {
          name: '',
          website: '',
          description: ''
        },
        applicationDeadline: '',
        applicationInstructions: '',
        termsAgreed: false
      }
      
      // Reset form validation
      if (this.$refs.step1Form) this.$refs.step1Form.resetValidation()
      if (this.$refs.step2Form) this.$refs.step2Form.resetValidation()
      if (this.$refs.step3Form) this.$refs.step3Form.resetValidation()
    }
  }
}
</script>

<style scoped>
.post-job-page {
  max-width: 1200px;
  margin: 0 auto;
}

.v-stepper {
  border-radius: 8px;
  overflow: hidden;
}

.v-text-field, .v-textarea, .v-select {
  border-radius: 8px;
}

.v-chip-group {
  margin-top: 8px;
}

/* Smooth transitions */
.v-stepper-content {
  transition: all 0.3s ease;
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .post-job-page {
    padding: 16px;
  }
  
  .v-stepper-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .v-stepper__step {
    padding: 16px 8px;
  }
}

@media (max-width: 600px) {
  .text-h3 {
    font-size: 1.75rem !important;
  }
  
  .text-h6 {
    font-size: 1.1rem !important;
  }
}

/* Custom animations */
.v-enter-active {
  transition: opacity 0.5s, transform 0.5s;
}

.v-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

/* Enhanced focus states */
.v-input:deep(.v-input__control) .v-input__slot:focus-within {
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.2);
  border-color: #1976d2;
}
</style>