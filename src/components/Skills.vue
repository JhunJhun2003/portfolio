<script setup>
const skills = {
  frontend: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Vue.js 3', 'Tailwind CSS', 'Bootstrap'],
  backend: ['PHP', 'Laravel', 'MySQL', 'Firebase'],
  mobile: ['Dart', 'Flutter (Basics)'],
  tools: ['Git', 'GitHub', 'RESTful APIs'],
}
</script>

<template>
  <section class="mb-16 lg:mb-24">
    <h2 class="flex items-center gap-2 text-lg font-semibold text-primary-400 uppercase tracking-wider mb-6">
      <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-500/20 text-primary-400">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </span>
      Technical Skills
    </h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <div v-for="(items, category) in skills" :key="category" class="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-5 shadow-card border border-slate-700/50 hover:border-slate-600 hover:shadow-card-hover transition-all">
        <h3 class="font-semibold text-slate-100 mb-3 capitalize">{{ category }}</h3>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="skill in items"
            :key="skill"
            class="px-3 py-1.5 bg-primary-500/20 text-primary-300 rounded-lg text-sm font-medium border border-primary-500/30"
          >
            {{ skill }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
