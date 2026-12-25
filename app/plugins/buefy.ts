import Buefy from 'buefy'

// Registers every Buefy component, plus useToast(), useDialog() and friends.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(Buefy, { defaultIconPack: 'mdi' })
})
