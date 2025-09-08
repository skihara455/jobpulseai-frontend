<template>
  <div class="contact-us">
    <!-- HERO -->
    <v-parallax height="400" src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=1771&q=80">
      <div class="hero-overlay">
        <div class="hero-content">
          <h1 class="hero-title">Get in Touch</h1>
          <p class="hero-subtitle">We'd love to hear from you. Let's start a conversation.</p>
        </div>
      </div>
    </v-parallax>

    <!-- CONTACT OPTIONS -->
    <section class="py-12">
      <v-container>
        <v-row>
          <v-col v-for="c in contactCards" :key="c.title" cols="12" md="4" class="text-center">
            <v-card class="pa-6 contact-card" hover>
              <v-icon size="56" color="primary" class="mb-3">{{ c.icon }}</v-icon>
              <h3 class="method-title">{{ c.title }}</h3>
              <p v-if="c.info" class="contact-info">{{ c.info }}</p>
              <p v-if="c.sub" class="muted">{{ c.sub }}</p>
              <v-btn v-if="c.action" color="primary" class="mt-2" @click="openChat">Start Chat</v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- FORM + INFO -->
    <section class="py-12">
      <v-container>
        <v-row>
          <!-- FORM -->
          <v-col cols="12" md="8">
            <v-card class="pa-6 rounded-xl" elevation="2">
              <h2 class="section-title mb-6">Send us a Message</h2>
              <v-form ref="formRef" v-model="formValid" lazy-validation>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field v-model="form.name" :rules="rules.req" label="Full Name*" outlined prepend-inner-icon="mdi-account" required />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field v-model="form.email" :rules="rules.email" label="Email Address*" outlined prepend-inner-icon="mdi-email" required />
                  </v-col>
                  <v-col cols="12">
                    <v-text-field v-model="form.subject" :rules="rules.req" label="Subject*" outlined prepend-inner-icon="mdi-text" required />
                  </v-col>
                  <v-col cols="12">
                    <v-select v-model="form.inquiryType" :items="inquiryTypes" :rules="rules.req" label="Inquiry Type*" outlined prepend-inner-icon="mdi-help-circle" required />
                  </v-col>
                  <v-col cols="12">
                    <v-textarea v-model="form.message" :rules="rules.req" label="Message*" outlined rows="5" counter="1000" prepend-inner-icon="mdi-message" />
                  </v-col>
                  <v-col cols="12">
                    <v-btn color="primary" block :loading="loading" :disabled="!formValid" @click="submitForm">
                      <v-icon start>mdi-send</v-icon>Send Message
                    </v-btn>
                  </v-col>
                </v-row>
              </v-form>
            </v-card>
          </v-col>

          <!-- INFO -->
          <v-col cols="12" md="4">
            <v-card class="pa-6 rounded-xl" elevation="2">
              <h2 class="section-title mb-6">Contact Information</h2>

              <div v-for="i in infoList" :key="i.title" class="contact-detail mb-6">
                <v-icon color="primary" class="mr-3">{{ i.icon }}</v-icon>
                <div>
                  <h4 class="info-title">{{ i.title }}</h4>
                  <p class="info-text" v-html="i.text" />
                </div>
              </div>

              <v-divider class="my-6" />

              <h3 class="social-title mb-3">Follow Us</h3>
              <div class="d-flex">
                <v-btn v-for="s in socials" :key="s.icon" :href="s.link" target="_blank" icon class="mr-2" :color="s.color">
                  <v-icon>{{ s.icon }}</v-icon>
                </v-btn>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- FAQ -->
    <section class="faq py-12">
      <v-container>
        <div class="text-center mb-8">
          <h2 class="section-title">Frequently Asked Questions</h2>
          <p class="muted">Quick answers to common questions</p>
        </div>
        <v-row>
          <v-col cols="12" md="6">
            <v-expansion-panels flat>
              <v-expansion-panel v-for="(f,i) in faqsLeft" :key="'l'+i" class="faq-panel">
                <v-expansion-panel-header><h4 class="faq-q">{{ f.q }}</h4></v-expansion-panel-header>
                <v-expansion-panel-content><p class="faq-a">{{ f.a }}</p></v-expansion-panel-content>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-col>
          <v-col cols="12" md="6">
            <v-expansion-panels flat>
              <v-expansion-panel v-for="(f,i) in faqsRight" :key="'r'+i" class="faq-panel">
                <v-expansion-panel-header><h4 class="faq-q">{{ f.q }}</h4></v-expansion-panel-header>
                <v-expansion-panel-content><p class="faq-a">{{ f.a }}</p></v-expansion-panel-content>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- MAP -->
    <iframe
      class="map" loading="lazy" allowfullscreen style="border:0" width="100%" height="380"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63820.12927413203!2d36.755369!3d-1.2920659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1a6bf7445dc1%3A0x940b62a3c8efde4c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1633023226784!5m2!1sen!2sus">
    </iframe>

    <!-- SUCCESS -->
    <v-dialog v-model="successDialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="success white--text">
          <v-icon start>mdi-check-circle</v-icon>Message Sent Successfully!
        </v-card-title>
        <v-card-text class="pa-4 text-center">
          <v-icon color="success" size="64" class="mb-4">mdi-email-check</v-icon>
          <h3 class="text-h5 mb-2">Thank you for contacting us!</h3>
          <p>We've received your message and will get back to you within 24 hours.</p>
        </v-card-text>
        <v-card-actions class="pa-4 justify-center">
          <v-btn color="primary" @click="successDialog=false">Continue Browsing</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const formRef = ref(null)
const formValid = ref(false)
const loading = ref(false)
const successDialog = ref(false)
const form = ref({ name: '', email: '', subject: '', inquiryType: '', message: '' })

const rules = {
  req: [(v) => !!v || 'This field is required'],
  email: [(v) => !!v || 'Email is required', (v) => /.+@.+\..+/.test(v) || 'Email must be valid']
}

const inquiryTypes = ['General Inquiry','Technical Support','Partnership Opportunities','Job Posting Questions','Billing Inquiry','Feedback','Other']

const contactCards = [
  { icon:'mdi-email', title:'Email Us', info:'skihara479@gmail.com', sub:'Typically responds within 24 hours' },
  { icon:'mdi-phone', title:'Call Us',  info:'+1 (555) 123-4567',     sub:'Mon–Fri, 9AM–6PM EST' },
  { icon:'mdi-chat',  title:'Live Chat', sub:'Available 24/7', action:true }
]

const infoList = [
  { icon:'mdi-map-marker', title:'Address', text:'123 Career Street<br>Nairobi, Kenya 00100' },
  { icon:'mdi-phone',      title:'Phone',   text:'+1 (555) 123-4567' },
  { icon:'mdi-email',      title:'Email',   text:'support@careerconnect.com' },
  { icon:'mdi-clock',      title:'Business Hours', text:'Mon–Fri: 9AM–6PM<br>Sat: 10AM–4PM<br>Sun: Closed' }
]

const socials = [
  { icon:'mdi-facebook',  link:'#', color:'blue-darken-2' },
  { icon:'mdi-twitter',   link:'#', color:'light-blue' },
  { icon:'mdi-linkedin',  link:'#', color:'blue-darken-1' },
  { icon:'mdi-instagram', link:'#', color:'pink-darken-1' },
  { icon:'mdi-youtube',   link:'#', color:'red' }
]

const faqs = [
  { q:'How long does it take to get a response?', a:'We typically respond within 24 hours on business days. For urgent matters, call our support line.' },
  { q:'Do you offer career counseling services?', a:'Yes. Our certified coaches help with resumes, interviews, and planning.' },
  { q:'Can I post a job on your platform?', a:'Absolutely—visit “For Employers” to see options and pricing.' },
  { q:'Is my personal information secure?', a:'Yes. We encrypt and protect your data and never share without consent.' },
  { q:'Do you have a mobile app?', a:'Yes, for iOS and Android. Download from the App Store or Google Play.' },
  { q:'How can I delete my account?', a:'Use the settings page, or contact support and we’ll assist you.' }
]
const half = Math.ceil(faqs.length / 2)
const faqsLeft = computed(() => faqs.slice(0, half))
const faqsRight = computed(() => faqs.slice(half))

const submitForm = async () => {
  if (formRef.value?.validate()) {
    loading.value = true
    await new Promise(r => setTimeout(r, 1000)) // simulate API
    loading.value = false
    successDialog.value = true
    formRef.value?.reset()
    console.log('Form submitted:', form.value)
  }
}
const openChat = () => alert('Live chat would open here (e.g., Intercom/Drift).')
</script>

<style scoped>
:root{ --ink:#1a1a2e; --muted:#6b7280; --accent:#4dd0e1; }
.contact-us{ overflow-x:hidden }
.hero-overlay{ position:absolute; inset:0; background:rgba(0,0,0,.55); display:grid; place-items:center }
.hero-content{ text-align:center; padding:0 16px }
.hero-title{ font-size:2.6rem; font-weight:800; color:#fff; margin:0 0 .4rem; animation:fadeUp .6s ease }
.hero-subtitle{ color:#fff; opacity:.92; font-size:1.1rem; animation:fadeUp .75s ease }

.section-title{ font-size:1.9rem; font-weight:800; color:var(--ink) }
.muted{ color:var(--muted) }

.contact-card{ border-radius:16px; transition:.25s; height:100% }
.contact-card:hover{ transform:translateY(-6px); box-shadow:0 15px 35px rgba(0,0,0,.08)!important }
.method-title{ font-size:1.15rem; font-weight:700; color:var(--ink) }
.contact-info{ font-size:1.05rem; color:var(--accent); font-weight:600 }

.contact-detail{ display:flex; align-items:flex-start }
.info-title{ font-weight:700; color:var(--ink); margin-bottom:.2rem }
.info-text{ color:#666; margin:0; line-height:1.5 }

.faq{ background:linear-gradient(135deg,#f5f7fa 0%,#c3cfe2 100%) }
.faq-panel{ background:transparent!important; margin-bottom:8px }
.faq-q{ margin:0; color:var(--ink); font-weight:700 }
.faq-a{ margin:0; color:#555; line-height:1.6 }

.map{ filter:grayscale(20%) }

/* Focus polish */
:deep(.v-input--focused .v-field){ box-shadow:0 0 0 2px rgba(77,208,225,.18) }
:deep(.v-btn .v-btn__content){ font-weight:600 }

/* Animations & Responsive */
@keyframes fadeUp{ from{opacity:0; transform:translateY(18px)} to{opacity:1; transform:translateY(0)} }
@media (max-width:960px){ .hero-title{ font-size:2.2rem } .section-title{ font-size:1.7rem } }
@media (max-width:600px){
  .hero-title{ font-size:1.9rem }
  .contact-detail{ flex-direction:column; text-align:center }
  .contact-detail .v-icon{ margin:0 0 .5rem 0 }
}
</style>
