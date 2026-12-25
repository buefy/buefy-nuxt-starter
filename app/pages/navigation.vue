<script setup lang="ts">
import { NuxtLink } from '#components'

useHead({ title: 'Navigation' })

// Named values also give tabs and steps the same element ids on server and client.
const tab = ref('pictures')
const step = ref('account')
const sidebarOpen = ref(false)
const action = ref('none')
</script>

<template>
  <div>
    <b-breadcrumb align="is-left">
      <b-breadcrumb-item :tag="NuxtLink" to="/">Home</b-breadcrumb-item>
      <b-breadcrumb-item :tag="NuxtLink" to="/navigation" active>Navigation</b-breadcrumb-item>
    </b-breadcrumb>
    <h1 class="title">Navigation</h1>

    <DemoSection title="Tabs">
      <b-tabs v-model="tab">
        <b-tab-item value="pictures" label="Pictures" icon="image" :order="0">Pictures tab</b-tab-item>
        <b-tab-item value="music" label="Music" icon="music" :order="1">Music tab</b-tab-item>
      </b-tabs>
    </DemoSection>

    <DemoSection title="Steps">
      <b-steps v-model="step">
        <b-step-item value="account" label="Account" icon="account" :order="0">Create an account</b-step-item>
        <b-step-item value="profile" label="Profile" icon="card-account-details" :order="1">Fill in the profile</b-step-item>
        <b-step-item value="done" label="Done" icon="check" :order="2">All set</b-step-item>
      </b-steps>
    </DemoSection>

    <DemoSection title="Menu">
      <b-menu>
        <b-menu-list label="Project">
          <b-menu-item icon="information" label="Overview" />
          <b-menu-item icon="cog" label="Settings" expanded>
            <b-menu-item icon="account" label="Members" />
          </b-menu-item>
        </b-menu-list>
      </b-menu>
    </DemoSection>

    <DemoSection title="Dropdown">
      <b-dropdown aria-role="list" @change="action = $event">
        <template #trigger><b-button icon-right="menu-down">Actions</b-button></template>
        <b-dropdown-item value="copy" aria-role="listitem">Copy</b-dropdown-item>
        <b-dropdown-item value="share" aria-role="listitem">Share</b-dropdown-item>
      </b-dropdown>
      <p>Last action: {{ action }}</p>
    </DemoSection>

    <DemoSection title="Sidebar">
      <b-button @click="sidebarOpen = true">Open sidebar</b-button>
      <b-sidebar v-model="sidebarOpen" type="is-light" fullheight overlay>
        <div class="p-4">Sidebar content</div>
      </b-sidebar>
    </DemoSection>
  </div>
</template>
