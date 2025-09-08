<template>
  <v-container class="profile-page">
    <!-- Header -->
    <section class="mb-6">
      <v-row align="center">
        <v-col cols="12" md="8">
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-2">
            {{ isNewUser ? 'Create Your Profile' : 'My Profile' }}
          </h1>
          <p class="text-h6 text-medium-emphasis">
            {{ isNewUser ? 'Build your professional identity' : 'Manage your professional identity and career preferences' }}
          </p>
        </v-col>
        <v-col cols="12" md="4" class="text-md-end" v-if="!isNewUser">
          <v-btn color="primary" variant="outlined" @click="downloadProfile">
            <v-icon start>mdi-download</v-icon> Download Profile
          </v-btn>
        </v-col>
      </v-row>
    </section>

    <v-row>
      <!-- Left -->
      <v-col cols="12" lg="4">
        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-text class="text-center">
            <div class="avatar-wrap mb-4">
              <v-avatar size="120" class="profile-avatar">
                <v-img :src="user.avatar || fallbackAvatar" alt="Profile picture" />
              </v-avatar>
              <v-btn icon color="primary" size="small" class="avatar-edit" @click="openAvatar">
                <v-icon>mdi-camera</v-icon>
              </v-btn>
            </div>

            <template v-if="!isNewUser">
              <h2 class="text-h5 font-weight-bold mb-2">{{ user.name }}</h2>
              <p class="text-body-1 text-primary mb-2">{{ user.title }}</p>
              <p class="text-body-2 text-medium-emphasis mb-4">{{ user.location }}</p>

              <v-progress-linear :model-value="profileCompletion" color="primary" height="8" rounded class="mb-4">
                <template #default><strong>{{ profileCompletion }}%</strong></template>
              </v-progress-linear>
            </template>
            <template v-else>
              <p class="text-body-1 text-medium-emphasis mb-4">Start by adding your basic info and a photo.</p>
            </template>

            <v-btn color="primary" variant="flat" block @click="isNewUser ? createProfile() : openEditor('basic')">
              <v-icon start>{{ isNewUser ? 'mdi-account-plus' : 'mdi-account-edit' }}</v-icon>
              {{ isNewUser ? 'Create Profile' : 'Edit Profile' }}
            </v-btn>
          </v-card-text>
        </v-card>

        <v-card class="mb-6" elevation="2" rounded="lg" v-if="!isNewUser">
          <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-email</v-icon>Contact</v-card-title>
          <v-card-text>
            <v-list lines="two">
              <v-list-item v-for="c in contactInfo" :key="c.label" :prepend-icon="c.icon" :title="c.value || 'Not set'" :subtitle="c.label">
                <template #append><v-btn icon variant="text" size="small" color="primary" @click="openEditor('contact', c)"><v-icon>mdi-pencil</v-icon></v-btn></template>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>

        <v-card elevation="2" rounded="lg" v-if="!isNewUser">
          <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-tools</v-icon>Skills</v-card-title>
          <v-card-text>
            <div class="chips">
              <v-chip v-for="(s,i) in user.skills" :key="i" variant="outlined" color="primary" class="mr-2 mb-2">{{ s }}</v-chip>
            </div>
            <v-btn color="primary" variant="text" block @click="openEditor('skills')"><v-icon start>mdi-plus</v-icon>Add Skills</v-btn>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Right -->
      <v-col cols="12" lg="8" v-if="!isNewUser">
        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-title class="text-h5 font-weight-bold">
            <v-icon color="primary" class="mr-2">mdi-information</v-icon>About
            <v-spacer/><v-btn icon variant="text" color="primary" @click="openEditor('about')"><v-icon>mdi-pencil</v-icon></v-btn>
          </v-card-title>
          <v-card-text><p class="text-body-1">{{ user.about || 'Add a short professional summary.' }}</p></v-card-text>
        </v-card>

        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-title class="text-h5 font-weight-bold">
            <v-icon color="primary" class="mr-2">mdi-briefcase</v-icon>Experience
            <v-spacer/><v-btn icon variant="text" color="primary" @click="openEditor('experience')"><v-icon>mdi-plus</v-icon></v-btn>
          </v-card-title>
          <v-card-text>
            <div v-if="user.experience.length">
              <div v-for="(e,i) in user.experience" :key="i" class="item mb-4">
                <div class="d-flex align-start">
                  <v-avatar size="48" color="grey-lighten-4" class="mr-4"><v-icon color="primary">mdi-briefcase</v-icon></v-avatar>
                  <div class="flex-grow-1">
                    <h3 class="text-h6 font-weight-medium">{{ e.position }}</h3>
                    <p class="text-body-1 font-weight-medium">{{ e.company }}</p>
                    <p class="text-caption text-medium-emphasis mb-2">{{ fmt(e.startDate) }} - {{ e.current ? 'Present' : fmt(e.endDate) }}</p>
                    <p class="text-body-2">{{ e.description }}</p>
                  </div>
                  <v-btn icon variant="text" color="grey" @click="openEditor('experience', e, i)"><v-icon>mdi-pencil</v-icon></v-btn>
                </div>
                <v-divider v-if="i<user.experience.length-1" class="my-4"/>
              </div>
            </div>
            <div v-else class="text-center py-4"><v-icon color="grey-lighten-1" size="48">mdi-briefcase-off</v-icon><p class="mt-2 text-medium-emphasis">No experience yet</p></div>
          </v-card-text>
        </v-card>

        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-title class="text-h5 font-weight-bold">
            <v-icon color="primary" class="mr-2">mdi-school</v-icon>Education
            <v-spacer/><v-btn icon variant="text" color="primary" @click="openEditor('education')"><v-icon>mdi-plus</v-icon></v-btn>
          </v-card-title>
          <v-card-text>
            <div v-if="user.education.length">
              <div v-for="(e,i) in user.education" :key="i" class="item mb-4">
                <div class="d-flex align-start">
                  <v-avatar size="48" color="grey-lighten-4" class="mr-4"><v-icon color="primary">mdi-school</v-icon></v-avatar>
                  <div class="flex-grow-1">
                    <h3 class="text-h6 font-weight-medium">{{ e.degree }}</h3>
                    <p class="text-body-1 font-weight-medium">{{ e.institution }}</p>
                    <p class="text-caption text-medium-emphasis mb-2">{{ fmt(e.startDate) }} - {{ fmt(e.endDate) }}</p>
                    <p v-if="e.gpa" class="text-body-2">GPA: {{ e.gpa }}</p>
                  </div>
                  <v-btn icon variant="text" color="grey" @click="openEditor('education', e, i)"><v-icon>mdi-pencil</v-icon></v-btn>
                </div>
                <v-divider v-if="i<user.education.length-1" class="my-4"/>
              </div>
            </div>
            <div v-else class="text-center py-4"><v-icon color="grey-lighten-1" size="48">mdi-school-off</v-icon><p class="mt-2 text-medium-emphasis">No education yet</p></div>
          </v-card-text>
        </v-card>

        <v-card class="mb-6" elevation="2" rounded="lg">
          <v-card-title class="text-h5 font-weight-bold">
            <v-icon color="primary" class="mr-2">mdi-certificate</v-icon>Certifications
            <v-spacer/><v-btn icon variant="text" color="primary" @click="openEditor('certification')"><v-icon>mdi-plus</v-icon></v-btn>
          </v-card-title>
          <v-card-text>
            <v-list v-if="user.certifications.length" lines="two">
              <v-list-item v-for="(c,i) in user.certifications" :key="i" :prepend-icon="'mdi-certificate'" :title="c.name" :subtitle="`Issued by ${c.issuer} • ${fmt(c.issueDate)}`">
                <template #append><v-btn icon variant="text" color="grey" @click="openEditor('certification', c, i)"><v-icon>mdi-pencil</v-icon></v-btn></template>
              </v-list-item>
            </v-list>
            <div v-else class="text-center py-4"><v-icon color="grey-lighten-1" size="48">mdi-certificate-off</v-icon><p class="mt-2 text-medium-emphasis">No certifications yet</p></div>
          </v-card-text>
        </v-card>

        <v-card elevation="2" rounded="lg">
          <v-card-title class="text-h5 font-weight-bold">
            <v-icon color="primary" class="mr-2">mdi-cog</v-icon>Job Preferences
            <v-spacer/><v-btn icon variant="text" color="primary" @click="openEditor('preferences')"><v-icon>mdi-pencil</v-icon></v-btn>
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" md="6">
                <v-list lines="two">
                  <v-list-item prepend-icon="mdi-map-marker" title="Preferred Location" :subtitle="user.preferences.location || 'Not specified'"/>
                  <v-list-item prepend-icon="mdi-currency-usd" title="Desired Salary" :subtitle="user.preferences.salary || 'Not specified'"/>
                </v-list>
              </v-col>
              <v-col cols="12" md="6">
                <v-list lines="two">
                  <v-list-item prepend-icon="mdi-briefcase" title="Job Type" :subtitle="user.preferences.jobType || 'Not specified'"/>
                  <v-list-item prepend-icon="mdi-account-clock" title="Work Arrangement" :subtitle="user.preferences.workArrangement || 'Not specified'"/>
                </v-list>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- New User Form -->
      <v-col cols="12" lg="8" v-if="isNewUser">
        <v-card elevation="2" rounded="lg">
          <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-account-plus</v-icon>Create Your Profile</v-card-title>
          <v-card-text>
            <v-form ref="form">
              <v-row>
                <v-col cols="12" md="6"><v-text-field v-model="draftBasic.name" label="Full Name" :rules="[r]" variant="outlined" required/></v-col>
                <v-col cols="12" md="6"><v-text-field v-model="draftBasic.title" label="Professional Title" variant="outlined"/></v-col>
                <v-col cols="12"><v-text-field v-model="draftBasic.location" label="Location" variant="outlined"/></v-col>
                <v-col cols="12"><v-textarea v-model="draftBasic.about" label="About Me" rows="3" variant="outlined"/></v-col>
                <v-col cols="12"><v-select v-model="draftSkills" :items="commonSkills" label="Skills" multiple chips variant="outlined"/></v-col>
              </v-row>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Editor Dialog -->
    <v-dialog v-model="editDialog" max-width="640">
      <v-card rounded="lg">
        <v-card-title class="text-h5 font-weight-bold">Edit {{ sectionLabel }}</v-card-title>
        <v-card-text>
          <v-form ref="editForm">
            <!-- BASIC -->
            <div v-if="section==='basic'">
              <v-text-field v-model="draftBasic.name" label="Full Name" :rules="[r]" variant="outlined"/>
              <v-text-field v-model="draftBasic.title" label="Professional Title" variant="outlined"/>
              <v-text-field v-model="draftBasic.location" label="Location" variant="outlined"/>
              <v-textarea v-model="draftBasic.about" label="About" rows="3" variant="outlined"/>
            </div>
            <!-- ABOUT -->
            <div v-else-if="section==='about'">
              <v-textarea v-model="draftBasic.about" label="About" rows="5" variant="outlined"/>
            </div>
            <!-- CONTACT -->
            <div v-else-if="section==='contact'">
              <v-text-field v-for="c in contactInfo" :key="c.label" v-model="c.value" :label="c.label" variant="outlined"/>
            </div>
            <!-- SKILLS -->
            <div v-else-if="section==='skills'">
              <v-combobox v-model="draftSkills" :items="commonSkills" label="Skills" multiple chips variant="outlined" />
            </div>
            <!-- EXPERIENCE -->
            <div v-else-if="section==='experience'">
              <v-text-field v-model="draftExp.company" label="Company" variant="outlined"/>
              <v-text-field v-model="draftExp.position" label="Position" variant="outlined"/>
              <v-text-field v-model="draftExp.startDate" label="Start (YYYY-MM)" type="month" variant="outlined"/>
              <v-text-field v-model="draftExp.endDate" label="End (YYYY-MM)" type="month" variant="outlined" :disabled="draftExp.current"/>
              <v-switch v-model="draftExp.current" color="primary" label="Current role"/>
              <v-textarea v-model="draftExp.description" label="Description" rows="3" variant="outlined"/>
            </div>
            <!-- EDUCATION -->
            <div v-else-if="section==='education'">
              <v-text-field v-model="draftEdu.institution" label="Institution" variant="outlined"/>
              <v-text-field v-model="draftEdu.degree" label="Degree" variant="outlined"/>
              <v-text-field v-model="draftEdu.startDate" label="Start (YYYY-MM)" type="month" variant="outlined"/>
              <v-text-field v-model="draftEdu.endDate" label="End (YYYY-MM)" type="month" variant="outlined"/>
              <v-text-field v-model="draftEdu.gpa" label="GPA" type="number" step="0.1" variant="outlined"/>
            </div>
            <!-- CERTIFICATION -->
            <div v-else-if="section==='certification'">
              <v-text-field v-model="draftCert.name" label="Certification" variant="outlined"/>
              <v-text-field v-model="draftCert.issuer" label="Issuer" variant="outlined"/>
              <v-text-field v-model="draftCert.issueDate" label="Issue Date" type="month" variant="outlined"/>
            </div>
            <!-- PREFERENCES -->
            <div v-else-if="section==='preferences'">
              <v-text-field v-model="user.preferences.location" label="Preferred Location" variant="outlined"/>
              <v-text-field v-model="user.preferences.salary" label="Desired Salary" variant="outlined"/>
              <v-text-field v-model="user.preferences.jobType" label="Job Type" variant="outlined"/>
              <v-text-field v-model="user.preferences.workArrangement" label="Work Arrangement" variant="outlined"/>
            </div>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer/><v-btn variant="text" @click="editDialog=false">Cancel</v-btn>
          <v-btn color="primary" @click="saveEdit">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Avatar Dialog -->
    <v-dialog v-model="avatarDialog" max-width="480">
      <v-card rounded="lg">
        <v-card-title class="text-h5 font-weight-bold">Edit Profile Picture</v-card-title>
        <v-card-text>
          <div class="text-center mb-4">
            <v-avatar size="120" class="profile-avatar mb-4"><v-img :src="avatarPreview || user.avatar || fallbackAvatar"/></v-avatar>
          </div>
          <v-file-input v-model="avatarFile" label="Upload image" accept="image/*" prepend-icon="mdi-camera" @change="onFile" variant="outlined"/>
          <v-text-field v-model="avatarUrl" label="Or paste image URL" @input="avatarPreview=avatarUrl" variant="outlined" class="mt-4"/>
        </v-card-text>
        <v-card-actions>
          <v-spacer/><v-btn variant="text" @click="avatarDialog=false">Cancel</v-btn>
          <v-btn color="primary" @click="saveAvatar">Save Avatar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

/* --- State --- */
const isNewUser = ref(true)
const user = reactive({
  name:'', title:'', location:'', avatar:'', about:'',
  skills:[], experience:[], education:[], certifications:[],
  preferences:{ location:'', salary:'', jobType:'', workArrangement:'' }
})
const contactInfo = reactive([
  { label:'Email', value:'', icon:'mdi-email' },
  { label:'Phone', value:'', icon:'mdi-phone' },
  { label:'LinkedIn', value:'', icon:'mdi-linkedin' },
  { label:'Portfolio', value:'', icon:'mdi-web' }
])

/* --- Editors/Dialogs --- */
const editDialog = ref(false)
const section = ref('')               // which section is open
const sectionLabel = computed(() => section.value.charAt(0).toUpperCase()+section.value.slice(1))
const editForm = ref()
const form = ref()

// Draft models (shared across sections to keep code small)
const draftBasic = reactive({ name:'', title:'', location:'', about:'' })
const draftSkills = ref([])
const draftExp = reactive({ company:'', position:'', startDate:'', endDate:'', current:false, description:'' })
const draftEdu = reactive({ institution:'', degree:'', startDate:'', endDate:'', gpa:'' })
const draftCert = reactive({ name:'', issuer:'', issueDate:'' })
const editingIndex = ref(-1)

/* --- Avatar --- */
const avatarDialog = ref(false)
const avatarFile = ref(null)
const avatarUrl = ref('')
const avatarPreview = ref('')

/* --- Options --- */
const commonSkills = ['JavaScript','Vue','React','Node.js','TypeScript','Python','SQL','AWS','Docker','Kubernetes','UI/UX','Data Analysis','Project Management']
const r = (v) => !!v || 'Required'

/* --- Lifecycle --- */
onMounted(() => loadProfile())

/* --- Computed --- */
const profileCompletion = computed(() => {
  const checks = [
    !!user.about, user.skills.length>0, user.experience.length>0,
    user.education.length>0, contactInfo.every(c=>!!c.value),
    !!user.preferences.location, !!user.preferences.jobType
  ]
  return Math.round((checks.filter(Boolean).length / checks.length) * 100) || 0
})
const fallbackAvatar = computed(() => `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name||'User')}&background=0D8ABC&color=fff`)

/* --- Methods --- */
const fmt = (d)=> d ? new Date(d).toLocaleDateString('en-US',{year:'numeric',month:'short'}) : '—'
const saveProfile = () => localStorage.setItem('userProfile', JSON.stringify({ user, contactInfo }))
const loadProfile = () => {
  const saved = localStorage.getItem('userProfile')
  if (!saved) return
  try {
    const { user:U, contactInfo:C } = JSON.parse(saved)
    Object.assign(user, U); C?.forEach((c,i)=> contactInfo[i].value = c.value)
    isNewUser.value = false
  } catch {}
}

const createProfile = async () => {
  const res = await form.value?.validate?.(); if (res && res.valid===false) return
  Object.assign(user, { ...user, ...draftBasic, skills:[...draftSkills.value] })
  // prefill email from signup (optional)
  try { contactInfo[0].value = JSON.parse(localStorage.getItem('userData')||'{}').email || '' } catch {}
  isNewUser.value = false; saveProfile()
}

const openEditor = (sec, payload=null, idx=-1) => {
  section.value = sec; editingIndex.value = idx
  // seed drafts
  Object.assign(draftBasic, { name:user.name, title:user.title, location:user.location, about:user.about })
  draftSkills.value = [...user.skills]
  Object.assign(draftExp, payload?.company ? payload : { company:'', position:'', startDate:'', endDate:'', current:false, description:'' })
  Object.assign(draftEdu, payload?.institution ? payload : { institution:'', degree:'', startDate:'', endDate:'', gpa:'' })
  Object.assign(draftCert, payload?.name ? payload : { name:'', issuer:'', issueDate:'' })
  editDialog.value = true
}

const saveEdit = async () => {
  const res = await editForm.value?.validate?.(); if (res && res.valid===false) return
  switch(section.value){
    case 'basic':
      Object.assign(user, draftBasic); break
    case 'about':
      user.about = draftBasic.about; break
    case 'contact':
      // contactInfo already bound
      break
    case 'skills':
      user.skills = [...draftSkills.value]; break
    case 'experience':
      if (editingIndex.value>-1) user.experience[editingIndex.value] = { ...draftExp }
      else user.experience.unshift({ ...draftExp })
      break
    case 'education':
      if (editingIndex.value>-1) user.education[editingIndex.value] = { ...draftEdu }
      else user.education.unshift({ ...draftEdu })
      break
    case 'certification':
      if (editingIndex.value>-1) user.certifications[editingIndex.value] = { ...draftCert }
      else user.certifications.unshift({ ...draftCert })
      break
    case 'preferences':
      // bound directly
      break
  }
  saveProfile(); editDialog.value = false
}

/* Avatar */
const openAvatar = () => { avatarPreview.value = user.avatar; avatarUrl.value=''; avatarFile.value=null; avatarDialog.value=true }
const onFile = (f) => {
  if (!f) return; const file = Array.isArray(f)?f[0]:f
  const reader = new FileReader(); reader.onload = e => avatarPreview.value = e.target.result; reader.readAsDataURL(file)
}
const saveAvatar = () => { user.avatar = avatarPreview.value || avatarUrl.value || user.avatar; saveProfile(); avatarDialog.value=false }

/* Misc */
const downloadProfile = () => {
  // Placeholder: integrate real export later
  const blob = new Blob([JSON.stringify(user,null,2)], { type:'application/json' })
  const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='profile.json'; a.click(); URL.revokeObjectURL(url)
}
</script>

<style scoped>
.profile-page{padding:24px 0 48px}
.avatar-wrap{position:relative;display:inline-block}
.avatar-edit{position:absolute;bottom:6px;right:6px}
.profile-avatar{border:4px solid rgb(var(--v-theme-primary));box-shadow:0 4px 18px rgba(0,0,0,.15)}
.item:hover{background:rgba(0,0,0,.02);border-radius:8px}
.chips{display:flex;flex-wrap:wrap;margin:-4px}
.chips .v-chip{margin:4px}
@media (max-width:960px){.text-md-end{text-align:left!important}}
</style>
