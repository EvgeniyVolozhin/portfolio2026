<script setup lang="ts">
import { contact, socialLinks } from './data/site-data'
</script>

<template>
  <section id="contact" class="section">
    <div class="contact">
      <form class="contact__form">
        <input placeholder="Your name" />
        <input placeholder="Email" />
        <input placeholder="Your website (if exists)" />
        <textarea placeholder="How can I help?" rows="4" />
        <div class="contact__actions">
          <button type="button">Get In Touch</button>
          <a v-for="link in socialLinks" :key="link.label" :href="link.href" :aria-label="link.label">
            <img :src="link.icon" :alt="link.label" />
          </a>
        </div>
      </form>
      <div class="contact__info">
        <h2>{{ contact.title }}</h2>
        <p>{{ contact.description }}</p>
        <p>{{ contact.email }}</p>
        <p>{{ contact.phone }}</p>
      </div>
    </div>
  </section>
</template>
