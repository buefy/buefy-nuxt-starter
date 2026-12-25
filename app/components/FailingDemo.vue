<script setup lang="ts">
// Throws when asked to, to demonstrate NuxtErrorBoundary.
const props = defineProps<{ fail: boolean }>()

const text = computed(() => {
  if (props.fail) throw new Error('Demo error')
  return 'Everything is fine.'
})
</script>

<template>
  <p>{{ text }}</p>
</template>
