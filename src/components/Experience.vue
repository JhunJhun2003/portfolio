<script setup>
const projects = [
  {
    title: 'E-commerce Platform & Restaurant Management',
    tech: 'Laravel/MySQL',
    description: 'Developed full-stack web applications featuring product catalogs, cart logic, and administrative dashboards.',
  },
  {
    title: 'Real-time Chat Application',
    tech: 'Vue.js & Firebase',
    description: 'Implemented instant messaging features using Firebase\'s NoSQL real-time database.',
  },
  {
    title: 'Library Management API',
    tech: 'Laravel',
    description: 'Built a robust backend API for book tracking, user authentication, and inventory management.',
  },
  {
    title: 'Project Planner & Task Tracker',
    tech: 'Vue.js',
    description: 'Designed a productivity tool to manage deadlines and project milestones.',
  },
  {
    title: 'Mobile Shop & Car Racing Game',
    tech: 'Vanilla JS/CSS3',
    description: 'Created interactive UI/UX components and game logic using core JavaScript.',
  },
  {
    title: 'ToDoList',
    tech: 'Laravel',
    description: 'Full-featured task management application. Check it at todolist.asia',
    link: 'https://todolist.asia',
  },
]
</script>

<template>
  <section class="mb-16 lg:mb-24">
    <h2 class="flex items-center gap-2 text-lg font-semibold text-primary-400 uppercase tracking-wider mb-6">
      <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-500/20 text-primary-400">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </span>
      Experience & Projects
    </h2>
    <div class="space-y-4">
      <article
        v-for="(project, index) in projects"
        :key="index"
        class="group bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-slate-700/50 hover:border-slate-600 hover:shadow-card-hover transition-all"
      >
        <h3 class="font-semibold text-slate-100 group-hover:text-primary-400 transition-colors">{{ project.title }}</h3>
        <span class="inline-block mt-2 px-2.5 py-0.5 text-xs font-medium bg-primary-500/20 text-primary-400 rounded-md">{{ project.tech }}</span>
        <p class="mt-2 text-slate-400 text-sm leading-relaxed">{{ project.description }}</p>
        <a
          v-if="project.link"
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 mt-3 text-primary-400 hover:text-primary-300 font-medium text-sm"
        >
          View project
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </article>
    </div>
  </section>
</template>
