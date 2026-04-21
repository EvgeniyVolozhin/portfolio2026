<script setup lang="ts">
interface Props {
  href: string
  icon: string
}

defineProps<Props>()
</script>

<template>
  <a :href="href" :aria-label="icon">{{ icon }}</a>
</template>
