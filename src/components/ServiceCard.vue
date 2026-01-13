<template>
  <div class="group relative overflow-hidden bg-white shadow-lg border-l-4 border-transparent hover:border-gold transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up">
    <div class="p-8">
      <div class="mb-4 text-gold group-hover:scale-110 transition-transform duration-300">
        <component :is="icon" class="w-12 h-12" />
      </div>
      <h3 class="text-xl font-bold font-serif text-anthracite mb-3 group-hover:text-gold transition-colors">{{ title }}</h3>
      <p class="text-gray-600 text-sm leading-relaxed mb-6">{{ description }}</p>
      <router-link :to="{ name: 'ServiceDetail', params: { id: id } }" class="inline-flex items-center text-xs font-bold uppercase tracking-widest text-anthracite group-hover:text-gold transition-colors">
        En savoir plus
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  id: String,
  title: String,
  description: String,
  icon: Object // Can be passed as a component or SVG string if needed, or simplified.
})
</script>
