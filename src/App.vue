<script setup>
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Languages from './components/Languages.vue'
import Experience from './components/Experience.vue'
import Education from './components/Education.vue'
import Contact from './components/Contact.vue'
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
    <!-- Decorative shapes -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary-500/15 rounded-full blur-3xl" />
      <div class="absolute top-1/2 -left-40 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl" />
      <div class="absolute -bottom-32 right-1/4 w-96 h-96 bg-primary-500/12 rounded-full blur-3xl" />
      <div class="absolute top-20 left-1/2 w-64 h-64 bg-primary-400/8 rounded-full blur-2xl" />
    </div>

    <div class="relative max-w-6xl mx-auto px-6 py-12 lg:py-20">
      <Hero />
      <About />
      <Skills />
      <Languages />
      <Experience />
      <Education />
      <Contact />
    </div>
  </div>
</template>
