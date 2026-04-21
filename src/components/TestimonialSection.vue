<script setup lang="ts">
import { testimonials } from './data/site-data'
</script>

<template>
  <section class="section">
    <h2>My <strong>Testimonial</strong></h2>
    <div class="grid grid--three">
      <article v-for="item in testimonials" :key="item.name + item.avatar" class="testimonial-card">
        <img :src="item.avatar" :alt="item.name" />
        <p>{{ item.text }}</p>
        <h3>{{ item.name }}</h3>
        <span>{{ item.role }}</span>
      </article>
    </div>
  </section>
</template>
