<script setup lang="ts">
import { Color } from 'buefy'

useHead({ title: 'Pickers' })

const date = ref<Date | null>(null)
const time = ref<Date | null>(null)
const dateTime = ref<Date | null>(null)
const clock = ref<Date | null>(null)
const color = ref(Color.parse('#7957d5'))
</script>

<template>
  <div>
    <h1 class="title">Pickers</h1>
    <!-- The calendars start at the current time, which differs between server and browser. -->
    <ClientOnly>
      <DemoSection title="Date and time">
        <b-field label="Date" label-for="date">
          <b-datepicker id="date" v-model="date" placeholder="Pick a date" icon="calendar-today" />
        </b-field>
        <b-field label="Time" label-for="time">
          <b-timepicker id="time" v-model="time" placeholder="Pick a time" icon="clock" />
        </b-field>
        <b-field label="Date and time" label-for="date-time">
          <b-datetimepicker id="date-time" v-model="dateTime" placeholder="Pick both" icon="calendar-clock" />
        </b-field>
        <b-field label="Clock" label-for="clock">
          <b-clockpicker id="clock" v-model="clock" placeholder="Pick on a clock" icon="clock" />
        </b-field>
      </DemoSection>
      <DemoSection title="Color">
        <b-field label="Color">
          <b-colorpicker v-model="color" />
        </b-field>
      </DemoSection>
      <template #fallback><b-skeleton :count="5" height="40" /></template>
    </ClientOnly>
  </div>
</template>
