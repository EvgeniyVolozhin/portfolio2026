<script setup lang="ts">
import { skills } from './data/site-data'
</script>

<template>
  <section id="skills" class="section">
    <h2>My <strong>Skills</strong></h2>
    <div class="grid">
      <article v-for="(skill, index) in skills" :key="index" :class="['card', { 'card--dark': skill.highlighted }]">
        <img :src="skill.icon" :alt="skill.name" />
        <span>{{ skill.name }}</span>
      </article>
    </div>
  </section>
</template>
