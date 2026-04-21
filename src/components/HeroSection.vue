<script setup lang="ts">
import { hero, socialLinks } from './data/site-data'
</script>

<template>
  <section class="hero">
    <div class="hero__content">
      <p class="hero__line">{{ hero.greeting }} <strong>{{ hero.name }}</strong></p>
      <h1 class="hero__title">
        {{ hero.roleFirst }} <span>{{ hero.roleSecond }}</span>
      </h1>
      <p class="hero__line">{{ hero.locationLine }}</p>
      <p class="hero__description">{{ hero.description }}</p>
      <div class="hero__socials">
        <a v-for="link in socialLinks" :key="link.label" :href="link.href" :aria-label="link.label">
          <img :src="link.icon" :alt="link.label" />
        </a>
      </div>
    </div>
    <img class="hero__image" :src="hero.image" alt="Hero illustration" />
  </section>
</template>
