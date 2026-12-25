<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.status === 404)
</script>

<template>
  <section class="hero is-fullheight">
    <div class="hero-body">
      <div class="container has-text-centered">
        <h1 class="title">{{ isNotFound ? 'Page not found' : 'Something went wrong' }}</h1>
        <p class="subtitle">Error {{ error.status }}</p>
        <b-button type="is-primary" @click="clearError({ redirect: '/' })">Back to home</b-button>
      </div>
    </div>
  </section>
</template>
