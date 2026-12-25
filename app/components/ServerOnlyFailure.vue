<script setup lang="ts">
// Fails during server rendering on purpose, to demonstrate <NuxtErrorBoundary retry-on-client>.
if (import.meta.server) throw new Error('Demo: not available on the server')
</script>

<template>
  <p>Recovered in the browser.</p>
</template>
