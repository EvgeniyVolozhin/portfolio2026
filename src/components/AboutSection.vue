<script setup lang="ts">
import { about } from './data/site-data'
</script>

<template>
  <section id="about" class="section">
    <div class="about">
      <img :src="about.image" :alt="about.title" />
      <div>
        <h2>{{ about.title }}</h2>
        <p v-for="paragraph in about.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>
</template>
