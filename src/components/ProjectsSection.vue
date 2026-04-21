<script setup lang="ts">
import { projects } from './data/site-data'
</script>

<template>
  <section id="projects" class="section section--dark">
    <h2>My <strong>Projects</strong></h2>
    <div class="stack">
      <article v-for="project in projects" :key="project.index" class="project-row">
        <img :src="project.image" :alt="project.title" />
        <div>
          <p class="project-row__index">{{ project.index }}</p>
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
