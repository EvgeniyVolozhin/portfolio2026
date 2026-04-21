<script setup lang="ts">
import { brand } from './data/site-data'
</script>

<template>
  <footer class="footer">
    <div class="footer__brand">
      <img :src="brand.logo" :alt="brand.name" />
      <span>{{ brand.name }}</span>
    </div>
    <p>@2021-2026 Evgeniy Volozhin</p>
  </footer>
</template>
