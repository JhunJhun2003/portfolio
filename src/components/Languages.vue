<script setup>
const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Myanmar', level: 'Native' },
  { name: 'Japanese', level: 'Basic' },
]
</script>

<template>
  <section class="mb-16 lg:mb-24">
    <h2 class="flex items-center gap-2 text-lg font-semibold text-primary-400 uppercase tracking-wider mb-6">
      <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-500/20 text-primary-400">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
      </span>
      Languages
    </h2>
    <div class="flex flex-wrap gap-3">
      <div
        v-for="lang in languages"
        :key="lang.name"
        class="px-4 py-3 rounded-2xl bg-slate-800/60 backdrop-blur-sm shadow-card border border-slate-700/50 hover:border-slate-600 hover:shadow-card-hover transition-all"
      >
        <span class="font-medium text-slate-100">{{ lang.name }}</span>
        <span class="text-slate-500 text-sm ml-2">— {{ lang.level }}</span>
      </div>
    </div>
  </section>
</template>
