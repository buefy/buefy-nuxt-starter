<script setup lang="ts">
useHead({ title: 'Buefy + Nuxt starter' })

const slides = [
  { text: 'Slide 1', color: 'primary' },
  { text: 'Slide 2', color: 'info' },
  { text: 'Slide 3', color: 'success' },
  { text: 'Slide 4', color: 'warning' },
  { text: 'Slide 5', color: 'danger' }
]
</script>

<template>
  <div>
    <b-carousel class="block">
      <b-carousel-item v-for="(slide, i) in slides" :key="slide.text" :order="i">
        <section :class="`hero is-medium is-${slide.color}`">
          <div class="hero-body has-text-centered">
            <h1 class="title">{{ slide.text }}</h1>
          </div>
        </section>
      </b-carousel-item>
    </b-carousel>

    <div class="columns is-multiline">
      <div v-for="page in showcasePages" :key="page.to" class="column is-one-third">
        <NuxtLink :to="page.to" class="box">
          <b-icon :icon="page.icon" type="is-primary" />
          <h2 class="title is-5">{{ page.label }}</h2>
          <p>{{ page.text }}</p>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
