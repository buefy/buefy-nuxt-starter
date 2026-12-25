<script setup lang="ts">
import { NuxtLink } from '#components'
</script>

<template>
  <div>
    <b-navbar shadow wrapper-class="container">
      <template #brand>
        <b-navbar-item :tag="NuxtLink" to="/"><strong>Buefy + Nuxt</strong></b-navbar-item>
      </template>
      <template #start>
        <b-navbar-item v-for="page in showcasePages" :key="page.to" :tag="NuxtLink" :to="page.to">
          {{ page.label }}
        </b-navbar-item>
      </template>
      <template #end>
        <b-navbar-dropdown label="Links" hoverable right>
          <b-navbar-item href="https://buefy.org" target="_blank" rel="noopener">Buefy docs</b-navbar-item>
          <b-navbar-item href="https://nuxt.com" target="_blank" rel="noopener">Nuxt docs</b-navbar-item>
        </b-navbar-dropdown>
        <b-navbar-item tag="div">
          <b-theme-switcher />
        </b-navbar-item>
      </template>
    </b-navbar>
    <main class="section">
      <div class="container">
        <slot />
      </div>
    </main>
    <footer class="footer has-text-centered">Built with Nuxt, Buefy and Bulma.</footer>
  </div>
</template>
