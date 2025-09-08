<template>
  <v-container class="settings">
    <!-- Header -->
    <section class="mb-6">
      <v-row align="center">
        <v-col cols="12" md="8">
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-2">Settings</h1>
          <p class="text-h6 text-medium-emphasis">Manage your account preferences and configuration</p>
        </v-col>
        <v-col cols="12" md="4" class="text-md-end">
          <v-btn variant="outlined" color="primary" @click="saveAll" :loading="saving">
            <v-icon start>mdi-content-save</v-icon> Save All Changes
          </v-btn>
        </v-col>
      </v-row>
    </section>

    <!-- Tabs -->
    <section class="mb-6">
      <v-card elevation="1" rounded="lg">
        <v-tabs v-model="activeTab" color="primary" align-tabs="center">
          <v-tab v-for="t in tabs" :key="t.v" :value="t.v"><v-icon start>{{ t.ic }}</v-icon>{{ t.txt }}</v-tab>
        </v-tabs>
      </v-card>
    </section>

    <!-- Content -->
    <section>
      <v-window v-model="activeTab">
        <!-- Account -->
        <v-window-item value="account">
          <v-row>
            <v-col cols="12" lg="8">
              <v-card class="mb-6" elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-account-details</v-icon>Personal Information</v-card-title>
                <v-card-text>
                  <v-form ref="accountForm" v-model="accountFormValid">
                    <v-row>
                      <v-col cols="12" md="6"><v-text-field v-model="account.firstName" label="First Name" variant="outlined" :rules="[required]"/></v-col>
                      <v-col cols="12" md="6"><v-text-field v-model="account.lastName"  label="Last Name"  variant="outlined" :rules="[required]"/></v-col>
                      <v-col cols="12"><v-text-field v-model="account.email" label="Email" type="email" variant="outlined" :rules="[required,email]"/></v-col>
                      <v-col cols="12"><v-text-field v-model="account.phone" label="Phone" variant="outlined" :rules="[phone]"/></v-col>
                      <v-col cols="12"><v-text-field v-model="account.location" label="Location" variant="outlined" prepend-inner-icon="mdi-map-marker"/></v-col>
                    </v-row>
                  </v-form>
                </v-card-text>
              </v-card>

              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-lock</v-icon>Password & Security</v-card-title>
                <v-card-text>
                  <v-form ref="securityForm" v-model="securityFormValid">
                    <v-row>
                      <v-col cols="12"><v-text-field v-model="security.current" label="Current Password" type="password" variant="outlined" :rules="[required]"/></v-col>
                      <v-col cols="12" md="6"><v-text-field v-model="security.new" label="New Password" type="password" variant="outlined" :rules="[required, min8]"/></v-col>
                      <v-col cols="12" md="6"><v-text-field v-model="security.confirm" label="Confirm New Password" type="password" variant="outlined" :rules="[required, matchesNew]"/></v-col>
                    </v-row>
                  </v-form>
                  <v-btn color="primary" variant="flat" @click="updatePassword" :disabled="!securityFormValid">Update Password</v-btn>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12" lg="4">
              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-account-box</v-icon>Profile Photo</v-card-title>
                <v-card-text class="text-center">
                  <div class="avatar-wrap">
                    <v-avatar size="120" class="profile-avatar"><v-img :src="account.avatar"/></v-avatar>
                    <v-btn icon variant="flat" color="primary" size="small" class="avatar-edit-btn" @click="pickAvatar"><v-icon>mdi-camera</v-icon></v-btn>
                  </div>
                  <v-btn variant="outlined" color="primary" @click="pickAvatar">Change Photo</v-btn>
                  <input ref="avatarInput" type="file" accept="image/*" hidden @change="onAvatar"/>
                </v-card-text>
              </v-card>

              <v-card class="mt-6" elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-account-remove</v-icon>Account Actions</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item prepend-icon="mdi-download" title="Export Data" subtitle="Download all your data" @click="toast('Data export started. You will receive an email when ready.','info')"/>
                    <v-list-item prepend-icon="mdi-delete" title="Delete Account" subtitle="Permanently remove your account" @click="openDelete"/>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-window-item>

        <!-- Privacy -->
        <v-window-item value="privacy">
          <v-row>
            <v-col cols="12" lg="8">
              <v-card class="mb-6" elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-eye</v-icon>Profile Visibility</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item>
                      <template #prepend><v-icon>mdi-account</v-icon></template>
                      <v-list-item-title>Profile Visibility</v-list-item-title>
                      <v-list-item-subtitle>Who can see your profile</v-list-item-subtitle>
                      <template #append><v-switch v-model="privacy.profileVisible" color="primary" :label="privacy.profileVisible?'Public':'Private'"/></template>
                    </v-list-item>
                    <v-list-item>
                      <template #prepend><v-icon>mdi-briefcase</v-icon></template>
                      <v-list-item-title>Job Search Status</v-list-item-title>
                      <v-list-item-subtitle>Show recruiters you're open</v-list-item-subtitle>
                      <template #append><v-switch v-model="privacy.openToWork" color="primary"/></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>

              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-shield-key</v-icon>Data Privacy</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item v-for="(s,i) in privacy.data" :key="i">
                      <template #prepend><v-icon>{{ s.icon }}</v-icon></template>
                      <v-list-item-title>{{ s.title }}</v-list-item-title>
                      <v-list-item-subtitle>{{ s.desc }}</v-list-item-subtitle>
                      <template #append><v-switch v-model="s.enabled" color="primary"/></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12" lg="4">
              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-account-group</v-icon>Connection Settings</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item>
                      <v-list-item-title>Who can connect</v-list-item-title>
                      <template #append><v-select v-model="privacy.connectionPolicy" :items="['Anyone','Connections only','No one']" variant="outlined" density="compact" hide-details/></template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Message requests</v-list-item-title>
                      <template #append><v-select v-model="privacy.messagePolicy" :items="['Anyone','Connections only']" variant="outlined" density="compact" hide-details/></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>

              <v-card class="mt-6" elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-database</v-icon>Data Usage</v-card-title>
                <v-card-text>
                  <v-progress-linear :model-value="46" color="primary" height="20" rounded class="mb-2">
                    <template #default> <strong>46% Used</strong> </template>
                  </v-progress-linear>
                  <p class="text-caption text-center">2.3 GB of 5 GB used</p>
                  <v-btn variant="outlined" color="primary" block class="mt-2">Manage Storage</v-btn>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-window-item>

        <!-- Notifications -->
        <v-window-item value="notifications">
          <v-row>
            <v-col cols="12" lg="8">
              <v-card class="mb-6" elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-email</v-icon>Email Notifications</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item v-for="(e,i) in notif.email" :key="i">
                      <template #prepend><v-icon>{{ e.ic }}</v-icon></template>
                      <v-list-item-title>{{ e.t }}</v-list-item-title>
                      <v-list-item-subtitle>{{ e.d }}</v-list-item-subtitle>
                      <template #append><v-switch v-model="e.on" color="primary"/></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>

              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-bell</v-icon>Push Notifications</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item v-for="(p,i) in notif.push" :key="i">
                      <template #prepend><v-icon>{{ p.ic }}</v-icon></template>
                      <v-list-item-title>{{ p.t }}</v-list-item-title>
                      <v-list-item-subtitle>{{ p.d }}</v-list-item-subtitle>
                      <template #append><v-switch v-model="p.on" color="primary"/></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12" lg="4">
              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-cog</v-icon>Notification Preferences</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item>
                      <v-list-item-title>Frequency</v-list-item-title>
                      <template #append><v-select v-model="notif.freq" :items="['Instant','Hourly','Daily','Weekly']" variant="outlined" density="compact" hide-details/></template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Quiet Hours</v-list-item-title>
                      <template #append><v-switch v-model="notif.quiet.enabled" color="primary" hide-details/></template>
                    </v-list-item>
                    <v-list-item v-if="notif.quiet.enabled">
                      <v-list-item-title>Quiet Time</v-list-item-title>
                      <template #append><v-select v-model="notif.quiet.time" :items="['9pm-7am','10pm-6am','11pm-5am','Custom']" variant="outlined" density="compact" hide-details/></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>

              <v-card class="mt-6" elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-bell-off</v-icon>Do Not Disturb</v-card-title>
                <v-card-text>
                  <v-switch v-model="notif.dnd" label="Enable Do Not Disturb" color="primary" class="mb-2"/>
                  <p class="text-caption text-medium-emphasis">When enabled, you won't receive any notifications.</p>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-window-item>

        <!-- Appearance -->
        <v-window-item value="appearance">
          <v-row>
            <v-col cols="12" lg="8">
              <v-card class="mb-6" elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-palette</v-icon>Theme & Colors</v-card-title>
                <v-card-text>
                  <v-row>
                    <v-col cols="12" md="6"><v-select v-model="appearance.theme" label="Theme" :items="['system','light','dark']" variant="outlined"/></v-col>
                    <v-col cols="12" md="6"><v-select v-model="appearance.scheme" label="Color Scheme" :items="['default','blue','green','purple','orange']" variant="outlined"/></v-col>
                    <v-col cols="12"><v-select v-model="appearance.fontSize" label="Font Size" :items="['Small','Medium','Large','X-Large']" variant="outlined"/></v-col>
                  </v-row>
                </v-card-text>
              </v-card>

              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-text</v-icon>Typography</v-card-title>
                <v-card-text>
                  <v-row>
                    <v-col cols="12" md="6"><v-select v-model="appearance.family" label="Font Family" :items="['system-ui','Roboto','Inter','Open Sans','Montserrat']" variant="outlined"/></v-col>
                    <v-col cols="12" md="6"><v-select v-model="appearance.weight" label="Font Weight" :items="['normal','500','700']" variant="outlined"/></v-col>
                  </v-row>
                  <div class="preview mt-4" :style="previewStyle">
                    <p>The quick brown fox jumps over the lazy dog</p>
                    <p class="text-caption">This is how your text will appear</p>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12" lg="4">
              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-monitor</v-icon>Layout Preferences</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item>
                      <v-list-item-title>Navigation Layout</v-list-item-title>
                      <template #append><v-select v-model="appearance.nav" :items="['sidebar','topbar','compact']" variant="outlined" density="compact" hide-details/></template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Density</v-list-item-title>
                      <template #append><v-select v-model="appearance.density" :items="['compact','comfortable','spacious']" variant="outlined" density="compact" hide-details/></template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Animation Effects</v-list-item-title>
                      <template #append><v-switch v-model="appearance.anim" color="primary" hide-details/></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>

              <v-card class="mt-6" elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-restore</v-icon>Reset Preferences</v-card-title>
                <v-card-text>
                  <p class="text-body-2 mb-3">Reset all appearance settings to defaults</p>
                  <v-btn color="error" variant="outlined" block @click="resetAppearance">Reset to Defaults</v-btn>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-window-item>

        <!-- Billing -->
        <v-window-item value="billing">
          <v-row>
            <v-col cols="12" lg="8">
              <v-card class="mb-6" elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-credit-card</v-icon>Subscription Plan</v-card-title>
                <v-card-text>
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-card variant="outlined" rounded="lg" class="text-center">
                        <v-card-text>
                          <v-icon size="48" color="primary" class="mb-3">mdi-account</v-icon>
                          <h3 class="text-h6 font-weight-bold">Free Plan</h3>
                          <p class="text-h4 font-weight-bold mb-1">$0</p>
                          <p class="text-body-2 text-medium-emphasis">Forever free</p>
                          <v-btn color="primary" variant="outlined" class="mt-3">Current Plan</v-btn>
                        </v-card-text>
                      </v-card>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-card variant="outlined" rounded="lg" class="text-center premium">
                        <v-card-text>
                          <v-icon size="48" color="amber" class="mb-3">mdi-crown</v-icon>
                          <h3 class="text-h6 font-weight-bold">Premium Plan</h3>
                          <p class="text-h4 font-weight-bold mb-1">$12</p>
                          <p class="text-body-2 text-medium-emphasis">per month</p>
                          <v-btn color="amber" variant="flat" class="mt-3">Upgrade Now</v-btn>
                        </v-card-text>
                      </v-card>
                    </v-col>
                  </v-row>
                </v-card-text>
              </v-card>

              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h5 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-history</v-icon>Billing History</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item v-for="(i,idx) in invoices" :key="idx" :prepend-icon="i.ic" :title="i.desc" :subtitle="`${i.date} • ${i.amt}`">
                      <template #append><v-btn variant="text" color="primary" size="small">Download</v-btn></template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12" lg="4">
              <v-card elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-currency-usd</v-icon>Payment Methods</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item v-for="(m,i) in methods" :key="i" :prepend-icon="m.ic" :title="m.t" :subtitle="m.sub">
                      <template #append><v-btn icon variant="text" color="grey" size="small"><v-icon>mdi-delete</v-icon></v-btn></template>
                    </v-list-item>
                  </v-list>
                  <v-btn color="primary" variant="outlined" block class="mt-3"><v-icon start>mdi-plus</v-icon>Add Payment Method</v-btn>
                </v-card-text>
              </v-card>

              <v-card class="mt-6" elevation="1" rounded="lg">
                <v-card-title class="text-h6 font-weight-bold"><v-icon color="primary" class="mr-2">mdi-receipt</v-icon>Invoice Settings</v-card-title>
                <v-card-text>
                  <v-list lines="two">
                    <v-list-item><v-list-item-title>Billing Address</v-list-item-title><template #append><v-btn variant="text" color="primary" size="small">Edit</v-btn></template></v-list-item>
                    <v-list-item><v-list-item-title>Tax Information</v-list-item-title><template #append><v-btn variant="text" color="primary" size="small">Edit</v-btn></template></v-list-item>
                    <v-list-item><v-list-item-title>Auto-renewal</v-list-item-title><template #append><v-switch v-model="billing.autoRenew" color="primary" hide-details/></template></v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-window-item>
      </v-window>
    </section>

    <!-- Snackbar -->
    <v-snackbar v-model="snack.show" :color="snack.color" :timeout="3000">
      {{ snack.msg }}
      <template #actions><v-btn variant="text" @click="snack.show=false">Close</v-btn></template>
    </v-snackbar>

    <!-- Delete Dialog -->
    <v-dialog v-model="del.open" max-width="500">
      <v-card rounded="lg">
        <v-card-title class="text-h5 font-weight-bold"><v-icon color="error" class="mr-2">mdi-alert</v-icon>Confirm Account Deletion</v-card-title>
        <v-card-text>
          <p class="text-body-1 mb-4">Are you sure you want to delete your account? This action cannot be undone.</p>
          <v-text-field v-model="del.text" label="Type 'DELETE' to confirm" variant="outlined" :rules="[v=>v==='DELETE' || 'Please type DELETE to confirm']"/>
        </v-card-text>
        <v-card-actions>
          <v-spacer/><v-btn variant="text" @click="del.open=false">Cancel</v-btn>
          <v-btn color="error" :disabled="del.text!=='DELETE'" @click="doDelete">Delete Account</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

/* Tabs */
const tabs = [
  { v:'account', ic:'mdi-account', txt:'Account' },
  { v:'privacy', ic:'mdi-shield', txt:'Privacy' },
  { v:'notifications', ic:'mdi-bell', txt:'Notifications' },
  { v:'appearance', ic:'mdi-palette', txt:'Appearance' },
  { v:'billing', ic:'mdi-credit-card', txt:'Billing' },
]
const activeTab = ref('account')

/* Forms & validators */
const accountForm = ref(null)
const securityForm = ref(null)
const accountFormValid = ref(false)
const securityFormValid = ref(false)
const required = v => !!v || 'This field is required'
const email    = v => /.+@.+\..+/.test(v) || 'Enter a valid email'
const phone    = v => !v || /^[+]?[\d]{7,16}$/.test(v) || 'Enter a valid phone'
const min8     = v => !v || v.length >= 8 || 'Min 8 characters'

/* State: account/security */
const account = reactive({
  firstName:'Alex', lastName:'Johnson', email:'alex.johnson@email.com',
  phone:'+15551234567', location:'San Francisco, CA',
  avatar:'https://randomuser.me/api/portraits/men/1.jpg'
})
const security = reactive({ current:'', new:'', confirm:'' })
const matchesNew = v => v === security.new || 'Passwords do not match'

/* Privacy */
const privacy = reactive({
  profileVisible:true, openToWork:true,
  connectionPolicy:'Anyone', messagePolicy:'Connections only',
  data:[
    { icon:'mdi-google',     title:'Data Sharing',  desc:'Allow data sharing for improved services', enabled:true },
    { icon:'mdi-chart-bar',  title:'Analytics',     desc:'Help us improve by sharing usage data',     enabled:true },
    { icon:'mdi-email',      title:'Marketing',     desc:'Receive promotional offers and updates',    enabled:false },
  ],
})

/* Notifications */
const notif = reactive({
  email:[
    { ic:'mdi-briefcase', t:'Job Alerts', d:'New job matches and opportunities', on:true },
    { ic:'mdi-email',     t:'Messages',   d:'New messages and connection requests', on:true },
    { ic:'mdi-school',    t:'Learning',   d:'Course updates and skill recommendations', on:true },
    { ic:'mdi-bell',      t:'Reminders',  d:'Event reminders and follow-ups', on:false },
  ],
  push:[
    { ic:'mdi-briefcase', t:'Job Matches', d:'Instant notifications for new matches', on:true },
    { ic:'mdi-email',     t:'Messages',    d:'Push notifications for new messages',   on:true },
    { ic:'mdi-calendar',  t:'Events',      d:'Upcoming event reminders',              on:false },
    { ic:'mdi-update',    t:'Updates',     d:'App updates and news',                  on:false },
  ],
  freq:'Instant',
  quiet:{ enabled:false, time:'10pm-6am' },
  dnd:false,
})

/* Appearance */
const appearance = reactive({
  theme:'system', scheme:'default', fontSize:'Medium',
  family:'system-ui', weight:'normal', nav:'sidebar',
  density:'comfortable', anim:true
})
const previewStyle = computed(() => ({
  fontSize: ({Small:'0.875rem', Medium:'1rem', Large:'1.125rem', 'X-Large':'1.25rem'})[appearance.fontSize] || '1rem',
  fontFamily: appearance.family,
  fontWeight: appearance.weight
}))

/* Billing */
const billing = reactive({ autoRenew:true })
const methods = ref([
  { ic:'mdi-credit-card', t:'Visa ending in 4321', sub:'Expires 12/2024' },
  { ic:'mdi-paypal',      t:'PayPal',              sub:'alex.johnson@email.com' },
])
const invoices = ref([
  { ic:'mdi-receipt', desc:'Premium Subscription', date:'Jan 15, 2024', amt:'$12.00' },
  { ic:'mdi-receipt', desc:'Premium Subscription', date:'Dec 15, 2023', amt:'$12.00' },
  { ic:'mdi-receipt', desc:'Premium Subscription', date:'Nov 15, 2023', amt:'$12.00' },
])

/* Avatar */
const avatarInput = ref(null)
const pickAvatar = () => avatarInput.value?.click()
const onAvatar = e => {
  const f = e.target.files?.[0]; if (!f) return
  const rd = new FileReader()
  rd.onload = ev => { account.avatar = ev.target.result; toast('Profile picture updated!','success') }
  rd.readAsDataURL(f)
}

/* Save / password / delete */
const saving = ref(false)
const snack = reactive({ show:false, msg:'', color:'success' })
const toast = (m,c='success') => { Object.assign(snack,{ show:true, msg:m, color:c }) }

const saveAll = async () => {
  saving.value = true
  await new Promise(r=>setTimeout(r,800))
  saving.value = false
  toast('All settings saved successfully!','success')
}

const updatePassword = async () => {
  if (!securityFormValid.value) return
  await new Promise(r=>setTimeout(r,700))
  Object.assign(security,{ current:'', new:'', confirm:'' })
  toast('Password updated successfully!','success')
}

const del = reactive({ open:false, text:'' })
const openDelete = () => { del.open = true; del.text = '' }
const doDelete = () => { del.open=false; toast('Account deletion requested. This action cannot be undone.','error') }

/* Refs for DOM */
const matches = () => true
</script>

<style scoped>
.settings{padding:24px 0 48px}
.avatar-wrap{position:relative;display:inline-block;margin-bottom:12px}
.avatar-edit-btn{position:absolute;bottom:8px;right:8px;transform:translate(50%,50%)}
.profile-avatar{border:4px solid rgb(var(--v-theme-primary));box-shadow:0 4px 16px rgba(0,0,0,.15)}
.preview{border:1px solid rgba(0,0,0,.12);border-radius:8px;padding:16px;background:rgba(0,0,0,.02)}
.premium{border:2px solid rgb(var(--v-theme-amber))!important;background:linear-gradient(135deg,rgba(var(--v-theme-amber),.1),transparent)}
@media (max-width:600px){.text-md-end{text-align:left!important;margin-top:16px}}
</style>

