<script setup lang="ts">
import { experiences } from './data/site-data'
</script>

<template>
  <section class="section section--dark">
    <h2>My <strong>Experience</strong></h2>
    <div class="stack">
      <article v-for="experience in experiences" :key="experience.role" class="experience-card">
        <div class="experience-card__head">
          <div class="experience-card__title">
            <img :src="experience.logo" :alt="experience.role" />
            <h3>{{ experience.role }}</h3>
          </div>
          <span>{{ experience.period }}</span>
        </div>
        <p>{{ experience.description }}</p>
      </article>
    </div>
  </section>
</template>
