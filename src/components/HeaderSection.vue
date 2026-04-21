<script setup lang="ts">
import { brand, navItems } from './data/site-data'
</script>

<template>
  <header class="header">
    <div class="header__brand">
      <img :src="brand.logo" :alt="brand.name" />
      <span>{{ brand.name }}</span>
    </div>
    <nav class="header__nav">
      <a v-for="item in navItems" :key="item.href" :href="item.href">{{ item.label }}</a>
    </nav>
    <button class="header__resume" type="button">Resume</button>
  </header>
</template>
