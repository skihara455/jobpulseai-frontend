<template>
  <v-container class="apply-job-page py-10">
    <v-row justify="center">
      <v-col cols="12" md="10" lg="8">
        <!-- Header -->
        <div class="text-center mb-8">
          <v-icon size="64" color="primary" class="mb-4">mdi-clipboard-text</v-icon>
          <h1 class="text-h3 font-weight-bold">Apply for {{ job.title }}</h1>
          <p class="text-h6 text-medium-emphasis">Join <span class="font-weight-bold">{{ job.company }}</span> and make an impact</p>
        </div>

        <!-- Job Summary -->
        <v-card class="mb-8" elevation="1" outlined>
          <v-card-text class="pa-6">
            <div class="d-flex flex-column flex-md-row align-center">
              <v-avatar size="80" class="mb-4 mb-md-0 mr-md-6">
                <v-img :src="job.companyLogo" :alt="job.company + ' logo'" />
              </v-avatar>
              <div>
                <h2 class="text-h5 mb-2">{{ job.title }}</h2>
                <p class="mb-1"><strong>Company:</strong> {{ job.company }}</p>
                <p class="mb-1"><strong>Location:</strong> {{ job.location }}</p>
                <p class="mb-0"><strong>Deadline:</strong> {{ job.deadline }}</p>
              </div>
            </div>
          </v-card-text>
        </v-card>

        <!-- Application Form -->
        <v-card elevation="2" class="pa-6">
          <h2 class="text-h5 mb-6">Application Form</h2>

          <v-form ref="applyForm" v-model="formValid">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.name"
                  :rules="[v => !!v || 'Name is required']"
                  label="Full Name*"
                  outlined
                  prepend-inner-icon="mdi-account"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.email"
                  :rules="emailRules"
                  label="Email Address*"
                  outlined
                  prepend-inner-icon="mdi-email"
                  required
                />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.phone"
                  :rules="[v => !!v || 'Phone number required']"
                  label="Phone Number*"
                  outlined
                  prepend-inner-icon="mdi-phone"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-file-input
                  v-model="formData.resume"
                  :rules="[v => !!v || 'Resume is required']"
                  label="Upload Resume (PDF/DOC)*"
                  accept=".pdf,.doc,.docx"
                  outlined
                  show-size
                  prepend-inner-icon="mdi-file-upload"
                  required
                />
              </v-col>
            </v-row>

            <v-textarea
              v-model="formData.coverLetter"
              :rules="[v => !!v || 'Cover letter required']"
              label="Cover Letter*"
              outlined
              rows="5"
              auto-grow
              prepend-inner-icon="mdi-text"
            />

            <v-checkbox
              v-model="formData.agree"
              :rules="[v => !!v || 'You must agree to terms']"
              color="primary"
              label="I confirm that the information provided is accurate and complete"
              class="mt-4"
            />

            <div class="d-flex justify-end mt-6">
              <v-btn color="primary" large :loading="loading" @click="submitApplication" :disabled="!formValid">
                <v-icon left>mdi-send</v-icon>
                Submit Application
              </v-btn>
            </div>
          </v-form>
        </v-card>
      </v-col>
    </v-row>

    <!-- Success Dialog -->
    <v-dialog v-model="successDialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="success white--text">
          <v-icon left>mdi-check-circle</v-icon>
          Application Submitted
        </v-card-title>
        <v-card-text class="pa-4 text-center">
          <v-icon color="success" size="64" class="mb-4">mdi-briefcase-check</v-icon>
          <h3 class="text-h5 mb-2">Thank you for applying!</h3>
          <p class="text-body-1">Your application for <strong>{{ job.title }}</strong> at <strong>{{ job.company }}</strong> has been submitted successfully.</p>
        </v-card-text>
        <v-card-actions class="pa-4 justify-center">
          <v-btn color="primary" large @click="goBackToJobs">Back to Jobs</v-btn>
          <v-btn text large @click="successDialog = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export default {
  name: 'ApplyJob',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const jobId = parseInt(route.params.id)

    // Same jobDB (cut for brevity, but include all 44 from JobDetails.vue)
    const jobDB = {
      1: {
        id: 1,
        title: 'Frontend Developer',
        company: 'TechCorp',
        companyLogo: '/images/company-logos/techcorp.png',
        location: 'Nairobi, Kenya (Remote)',
        deadline: 'August 30, 2025'
      },
      2: {
        id: 2,
        title: 'Backend Engineer',
        company: 'ServerStack',
        companyLogo: '/images/company-logos/serverstack.png',
        location: 'Remote (Global)',
        deadline: 'September 5, 2025'
      },
      // ... Continue adding the remaining 44 jobs (same data from JobDetails.vue)
    }

    const job = computed(() => jobDB[jobId] || { title: 'Unknown', company: 'Unknown' })

    const formData = ref({
      name: '',
      email: '',
      phone: '',
      resume: null,
      coverLetter: '',
      agree: false
    })

    const formValid = ref(false)
    const loading = ref(false)
    const successDialog = ref(false)

    const emailRules = [
      v => !!v || 'Email is required',
      v => /.+@.+\..+/.test(v) || 'E-mail must be valid'
    ]

    const submitApplication = async () => {
      const form = formData.value
      if (!form.name || !form.email || !form.phone || !form.resume || !form.coverLetter || !form.agree) return
      loading.value = true
      await new Promise(resolve => setTimeout(resolve, 2000)) // simulate API
      loading.value = false
      successDialog.value = true
      console.log('Application Submitted:', { ...form, job: job.value })
    }

    const goBackToJobs = () => {
      router.push('/jobs')
    }

    return {
      job,
      formData,
      formValid,
      emailRules,
      loading,
      successDialog,
      submitApplication,
      goBackToJobs
    }
  }
}
</script>

<style scoped>
.apply-job-page {
  max-width: 1200px;
  margin: 0 auto;
}

.v-text-field,
.v-textarea,
.v-select,
.v-file-input {
  border-radius: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .text-h3 {
    font-size: 1.8rem !important;
  }
}
</style>
