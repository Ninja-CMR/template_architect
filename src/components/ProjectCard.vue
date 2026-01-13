<template>
  <div class="group relative overflow-hidden h-[400px] cursor-pointer" data-aos="fade-up">
    <!-- Image -->
    <img :src="image" :alt="title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
    
    <!-- Overlay -->
    <div class="absolute inset-0 bg-anthracite/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
      <span class="text-gold text-xs font-bold uppercase tracking-widest mb-2 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{{ category }}</span>
      <h3 class="text-white text-2xl font-serif font-bold mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">{{ title }}</h3>
      <p class="text-gray-300 text-sm max-w-xs mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">{{ description }}</p>
      
      <router-link :to="'/project/' + id" class="inline-block px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-anthracite transition-all duration-300 text-xs font-bold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-400">
        Voir le projet
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  category: String,
  image: String,
  description: String,
  id: Number
})
</script>
