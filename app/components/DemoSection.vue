<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section class="block box">
    <h2 class="title is-4">{{ title }}</h2>
    <slot />
  </section>
</template>
