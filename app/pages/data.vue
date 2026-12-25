<script setup lang="ts">
useHead({ title: 'Data' })

const people = [
  { id: 1, name: 'Ada', role: 'Engineer', projects: 12 },
  { id: 2, name: 'Grace', role: 'Admiral', projects: 9 },
  { id: 3, name: 'Alan', role: 'Researcher', projects: 7 },
  { id: 4, name: 'Katherine', role: 'Mathematician', projects: 15 }
]
const page = ref(3)
const selected = ref<string | null>(null)
const tree = [
  { id: 'app', label: 'app', children: [{ id: 'pages', label: 'pages' }, { id: 'layouts', label: 'layouts' }] },
  { id: 'server', label: 'server', children: [{ id: 'api', label: 'api' }] }
]
</script>

<template>
  <div>
    <h1 class="title">Data</h1>

    <DemoSection title="Table">
      <b-table :data="people" paginated :per-page="3" striped hoverable>
        <b-table-column v-slot="{ row }" field="name" label="Name" sortable searchable>{{ row.name }}</b-table-column>
        <b-table-column v-slot="{ row }" field="role" label="Role" sortable>{{ row.role }}</b-table-column>
        <b-table-column v-slot="{ row }" field="projects" label="Projects" numeric sortable>{{ row.projects }}</b-table-column>
      </b-table>
    </DemoSection>

    <DemoSection title="Pagination">
      <b-pagination v-model="page" :total="100" :per-page="10">
        <template #default="{ page: item }">
          <b-pagination-button :page="item" tag="button" type="button">{{ item.number }}</b-pagination-button>
        </template>
      </b-pagination>
    </DemoSection>

    <DemoSection title="Tree">
      <b-tree v-model:selected="selected" :data="tree" selection-mode="single" default-expand-all aria-label="Project files" />
      <p>Selected: {{ selected ?? 'none' }}</p>
    </DemoSection>

    <DemoSection title="Tags and badges">
      <b-taglist>
        <b-tag type="is-primary">Buefy</b-tag>
        <b-tag type="is-success" rounded>Nuxt</b-tag>
      </b-taglist>
      <b-badge :value="120" :max="99" type="is-danger"><b-button icon-left="bell">Alerts</b-button></b-badge>
    </DemoSection>

    <DemoSection title="Progress">
      <b-progress :value="60" type="is-info" show-value format="percent" />
      <b-progress>
        <template #bar>
          <b-progress-bar :value="30" type="is-success" show-value />
          <b-progress-bar :value="20" type="is-warning" show-value />
        </template>
      </b-progress>
    </DemoSection>

    <DemoSection title="Skeleton">
      <b-skeleton width="40%" animated />
      <b-skeleton width="80%" animated />
    </DemoSection>
  </div>
</template>
