<script setup lang="ts">
import { BSnackbar, BToast, useDialog, useLoading, useModal, useNotification, useSnackbar, useToast } from 'buefy'

useHead({ title: 'Feedback' })

// Buefy renders `message` and modal `content` strings as HTML.
// Pass fixed text only; show user input through component slots instead.
const dialog = useDialog()
const loading = useLoading()
const modal = useModal()
const notification = useNotification()
const snackbar = useSnackbar()
const toast = useToast()

const modalOpen = ref(false)
const dialogOpen = ref(false)
const toastOpen = ref(false)
const snackbarOpen = ref(false)
const loadingOpen = ref(false)
const userText = ref('<b>shown as plain text</b>')

function showLoading() {
  const instance = loading.open({})
  setTimeout(() => instance.close(), 1000)
}
function showSectionLoading() {
  loadingOpen.value = true
  setTimeout(() => (loadingOpen.value = false), 1000)
}
</script>

<template>
  <div>
    <h1 class="title">Feedback</h1>

    <DemoSection title="From code">
      <div class="buttons">
        <b-button @click="dialog.confirm({ title: 'Confirm', message: 'Continue?', onConfirm: () => toast.open('Confirmed') })">Dialog</b-button>
        <b-button @click="modal.open({ content: 'A modal opened from code', customContentClass: 'box' })">Modal</b-button>
        <b-button @click="toast.open('A toast')">Toast</b-button>
        <b-button @click="snackbar.open('A snackbar')">Snackbar</b-button>
        <b-button @click="notification.open({ message: 'A notification', type: 'is-info' })">Notification</b-button>
        <b-button @click="showLoading">Loading</b-button>
      </div>
    </DemoSection>

    <DemoSection title="User input in slots">
      <b-field label="Your text" label-for="user-text">
        <b-input id="user-text" v-model="userText" />
      </b-field>
      <div class="buttons">
        <b-button @click="modalOpen = true">Modal</b-button>
        <b-button @click="dialogOpen = true">Dialog</b-button>
        <b-button @click="toastOpen = true">Toast</b-button>
        <b-button @click="snackbarOpen = true">Snackbar</b-button>
      </div>
      <b-modal v-model="modalOpen" aria-role="dialog" aria-label="Your text" aria-modal>
        <div class="box">{{ userText }}</div>
      </b-modal>
      <!--
        These three open as soon as they are mounted, so v-if controls them.
        Toast and snackbar move their own element when they open, so v-if goes on a wrapper.
      -->
      <ClientOnly>
        <b-dialog v-if="dialogOpen" title="Your text" @close="dialogOpen = false">{{ userText }}</b-dialog>
        <div v-if="toastOpen"><BToast @close="toastOpen = false">{{ userText }}</BToast></div>
        <div v-if="snackbarOpen"><BSnackbar @close="snackbarOpen = false">{{ userText }}</BSnackbar></div>
      </ClientOnly>
    </DemoSection>

    <DemoSection title="On the page">
      <b-message title="Message" type="is-info">{{ userText }}</b-message>
      <b-notification type="is-warning" aria-close-label="Close notification">{{ userText }}</b-notification>
      <b-tooltip label="A tooltip"><b-button>Hover me</b-button></b-tooltip>
    </DemoSection>

    <DemoSection title="Loading a section">
      <div class="is-relative p-5">
        <b-button @click="showSectionLoading">Load this section</b-button>
        <b-loading v-model="loadingOpen" :is-full-page="false" />
      </div>
    </DemoSection>
  </div>
</template>
