<script setup lang="ts">
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import FooterSection from './components/FooterSection.vue'
import HeaderSection from './components/HeaderSection.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import TestimonialSection from './components/TestimonialSection.vue'
</script>

<template>
  <div class="page">
    <HeaderSection />
    <HeroSection />
    <SkillsSection />
    <!-- <ExperienceSection /> -->
    <AboutSection />
    <ProjectsSection />
    <TestimonialSection />
    <ContactSection />
    <FooterSection />
  </div>
</template>
