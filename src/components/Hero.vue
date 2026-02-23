<script setup>
import { ref } from 'vue'

// Add your photo: place 'photo.jpg' or 'photo.png' in the public/ folder
const photoSrc = '/Picsart_25-12-01_13-28-10-699.jpg'
const imageError = ref(false)
</script>

<template>
  <header class="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16 mb-16 lg:mb-20">
    <!-- Photo -->
    <div class="flex-shrink-0">
      <div class="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 mx-auto lg:mx-0">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl transform rotate-3 scale-105 opacity-30" />
        <div class="relative w-full h-full rounded-2xl overflow-hidden bg-slate-800 shadow-photo ring-4 ring-slate-700/50">
          <img
            v-if="photoSrc && !imageError"
            :src="photoSrc"
            alt="Kyaw Zayar Min"
            class="w-full h-full object-cover"
            @error="imageError = true"
          />
          <div
            v-else
            class="w-full h-full flex flex-col items-center justify-center text-slate-500 p-4 text-center"
          >
            <svg class="w-16 h-16 mb-2 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span class="text-xs font-medium">Add photo.jpg to public/</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Name & Title -->
    <div class="text-center lg:text-left">
      <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary-300 via-primary-400 to-primary-500 bg-clip-text text-transparent tracking-tight">
        Kyaw Zayar Min
      </h1>
      <p class="mt-3 text-xl text-slate-400 font-medium">
        Software Engineering
      </p>
      
    </div>
  </header>
</template>
