<script setup lang="ts">
const fail = ref(false)
const announcement = useAnnouncer()
const releaseDate = '2026-12-24T12:00:00Z'

function recover(clearError: () => void) {
  fail.value = false
  clearError()
}
</script>

<template>
  <div>
    <Head>
      <Title>Nuxt</Title>
      <Meta name="description" content="Components built into Nuxt" />
      <Link rel="icon" href="/favicon.ico" />
    </Head>
    <h1 class="title">Nuxt</h1>
    <p class="block">
      The app shell also uses NuxtPage, NuxtLayout, NuxtLoadingIndicator, NuxtRouteAnnouncer and NuxtAnnouncer.
    </p>

    <DemoSection title="NuxtLink and NuxtTime">
      <p><NuxtLink to="/">Back to home</NuxtLink></p>
      <p><NuxtTime :datetime="releaseDate" date-style="long" locale="en-US" time-zone="UTC" /></p>
    </DemoSection>

    <DemoSection title="NuxtImg and NuxtPicture">
      <div class="columns">
        <div class="column"><NuxtImg src="/images/slide-2.png" alt="Blue gradient" width="480" height="270" format="webp" /></div>
        <div class="column"><NuxtPicture src="/images/slide-3.png" alt="Red gradient" width="480" height="270" format="avif,webp" /></div>
      </div>
    </DemoSection>

    <DemoSection title="NuxtErrorBoundary">
      <NuxtErrorBoundary>
        <FailingDemo :fail="fail" />
        <b-button @click="fail = true">Trigger an error</b-button>
        <template #error="{ clearError }">
          <p>The error was contained.</p>
          <b-button @click="recover(clearError)">Recover</b-button>
        </template>
      </NuxtErrorBoundary>
    </DemoSection>

    <DemoSection title="Server and client rendering">
      <ClientOnly>
        <p>Rendered in the browser only.</p>
        <template #fallback><p>Loading…</p></template>
      </ClientOnly>
      <ServerInfo />
      <NuxtIsland name="ServerInfo" />
      <NuxtErrorBoundary retry-on-client>
        <ServerOnlyFailure />
        <template #error><p>Waiting for the browser…</p></template>
      </NuxtErrorBoundary>
    </DemoSection>

    <DemoSection title="NuxtAnnouncer">
      <b-button @click="announcement.polite('Announced to screen readers')">Announce</b-button>
    </DemoSection>

    <DevOnly>
      <DemoSection title="NuxtWelcome (development only)">
        <NuxtWelcome />
      </DemoSection>
    </DevOnly>
  </div>
</template>
