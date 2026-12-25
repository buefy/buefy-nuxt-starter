<script setup lang="ts">
useHead({ title: 'Layout' })

const slides = [1, 2, 3, 4].map((n) => ({ image: `/images/slide-${n}.png`, alt: `Gradient ${n}` }))
const slide = ref(0)
const open = ref(true)
</script>

<template>
  <div>
    <h1 class="title">Layout</h1>

    <DemoSection title="Buttons and icons">
      <div class="buttons">
        <b-button type="is-primary">Primary</b-button>
        <b-button type="is-info" outlined>Outlined</b-button>
        <b-button type="is-success" icon-left="check">With icon</b-button>
      </div>
      <b-icon icon="heart" type="is-danger" size="is-medium" />
    </DemoSection>

    <DemoSection title="Image">
      <b-image src="/images/slide-1.png" alt="Purple to green gradient" ratio="16by9" />
    </DemoSection>

    <DemoSection title="Carousel with thumbnails">
      <b-carousel v-model="slide" :autoplay="false" with-carousel-list :indicator="false">
        <b-carousel-item v-for="(item, i) in slides" :key="item.image" :order="i">
          <b-image :src="item.image" :alt="item.alt" ratio="16by9" />
        </b-carousel-item>
        <template #list="props">
          <b-carousel-list v-model="props.active" :data="slides" :items-to-show="4" as-indicator @switch="props.switch($event, false)" />
        </template>
      </b-carousel>
    </DemoSection>

    <DemoSection title="Collapse">
      <b-collapse v-model="open" aria-id="collapse-demo">
        <template #trigger><b-button aria-controls="collapse-demo">Toggle</b-button></template>
        <p class="p-3">Collapsible content</p>
      </b-collapse>
    </DemoSection>

    <DemoSection title="Theme switcher">
      <b-theme-switcher variant="buttons" />
    </DemoSection>
  </div>
</template>
