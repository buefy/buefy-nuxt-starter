<script setup lang="ts">
import { useToast } from 'buefy'

useHead({ title: 'Forms' })

const toast = useToast()
const { $csrfFetch } = useNuxtApp()

const contact = reactive({ name: '', email: '', message: '' })
const sending = ref(false)

async function send() {
  sending.value = true
  try {
    await $csrfFetch('/api/contact', { method: 'POST', body: contact })
    toast.open({ message: 'Message accepted', type: 'is-success' })
    Object.assign(contact, { name: '', email: '', message: '' })
  } catch {
    // Fixed text only: Buefy renders toast messages as HTML.
    toast.open({ message: 'The message was rejected', type: 'is-danger' })
  } finally {
    sending.value = false
  }
}

const frameworks = ['Angular', 'Nuxt', 'React', 'Svelte', 'Vue']
const search = ref('')
const matches = computed(() =>
  frameworks.filter((name) => name.toLowerCase().includes(search.value.toLowerCase()))
)

const framework = ref('Vue')
const quantity = ref(3)
const agreed = ref(true)
const days = ref(['Mon'])
const size = ref('Medium')
const plan = ref('Free')
const enabled = ref(true)
const volume = ref(50)
const rating = ref(4)
const tags = ref(['buefy', 'nuxt'])
const files = ref<File[]>([])
</script>

<template>
  <div>
    <h1 class="title">Forms</h1>

    <DemoSection title="Protected form">
      <form @submit.prevent="send">
        <b-field label="Name" label-for="name">
          <b-input id="name" v-model="contact.name" maxlength="100" required />
        </b-field>
        <b-field label="Email" label-for="email">
          <b-input id="email" v-model="contact.email" type="email" maxlength="254" icon="email" required />
        </b-field>
        <b-field label="Message" label-for="message">
          <b-input id="message" v-model="contact.message" type="textarea" maxlength="2000" required />
        </b-field>
        <b-button type="is-primary" native-type="submit" :loading="sending">Send</b-button>
      </form>
    </DemoSection>

    <DemoSection title="Text and numbers">
      <b-field label="Autocomplete" label-for="framework-search">
        <b-autocomplete id="framework-search" v-model="search" :data="matches" open-on-focus clearable placeholder="Search a framework">
          <template #empty>No results</template>
        </b-autocomplete>
      </b-field>
      <b-field label="Tag input" label-for="tags">
        <b-taginput id="tags" v-model="tags" :maxtags="5" aria-close-label="Remove tag" />
      </b-field>
      <b-field label="Number input" label-for="quantity">
        <b-numberinput id="quantity" v-model="quantity" :min="0" :max="10" />
      </b-field>
    </DemoSection>

    <DemoSection title="Choices">
      <b-field label="Select" label-for="framework">
        <b-select id="framework" v-model="framework">
          <option v-for="name in frameworks" :key="name" :value="name">{{ name }}</option>
        </b-select>
      </b-field>
      <b-field><b-checkbox v-model="agreed">Checkbox</b-checkbox></b-field>
      <b-field label="Checkbox buttons">
        <b-checkbox-button v-for="day in ['Mon', 'Tue', 'Wed']" :key="day" v-model="days" :native-value="day">
          {{ day }}
        </b-checkbox-button>
      </b-field>
      <div class="block">
        <b-radio v-for="name in ['Small', 'Medium', 'Large']" :key="name" v-model="size" name="size" :native-value="name">
          {{ name }}
        </b-radio>
      </div>
      <b-field label="Radio buttons">
        <b-radio-button v-for="name in ['Free', 'Pro']" :key="name" v-model="plan" name="plan" :native-value="name">
          {{ name }}
        </b-radio-button>
      </b-field>
      <b-field><b-switch v-model="enabled">{{ enabled ? 'On' : 'Off' }}</b-switch></b-field>
    </DemoSection>

    <DemoSection title="Slider and rating">
      <b-field label="Slider">
        <b-slider v-model="volume" :min="0" :max="100" aria-label="Volume">
          <b-slider-tick v-for="value in [25, 50, 75]" :key="value" :value="value">{{ value }}</b-slider-tick>
        </b-slider>
      </b-field>
      <b-rate v-model="rating" show-score />
    </DemoSection>

    <DemoSection title="Upload">
      <b-upload v-model="files" multiple drag-drop expanded>
        <div class="section has-text-centered">
          <b-icon icon="upload" size="is-large" />
          <p>Drop files here or click to choose. Nothing is sent.</p>
        </div>
      </b-upload>
      <ul>
        <li v-for="file in files" :key="file.name">{{ file.name }}</li>
      </ul>
    </DemoSection>
  </div>
</template>
