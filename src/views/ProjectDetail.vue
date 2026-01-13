<template>
  <div v-if="project" class="bg-white min-h-screen">
    <!-- Hero Section -->
    <div class="relative h-[60vh] overflow-hidden">
      <img :src="project.image" :alt="project.title" class="w-full h-full object-cover">
      <div class="absolute inset-0 bg-anthracite/50 flex items-center justify-center">
        <div class="text-center text-white p-4" data-aos="fade-up">
          <span class="block text-gold text-sm font-bold uppercase tracking-widest mb-2">{{ project.category }}</span>
          <h1 class="text-4xl md:text-6xl font-serif font-bold">{{ project.title }}</h1>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <!-- Details Sidebar -->
        <div class="md:col-span-1 space-y-8" data-aos="fade-right">
          <div class="bg-gray-50 p-6 shadow-sm border-l-4 border-gold">
            <h3 class="text-anthracite font-serif font-bold text-xl mb-4">Détails du Projet</h3>
            <ul class="space-y-4">
              <li>
                <span class="block text-xs uppercase tracking-wider text-gray-500">Catégorie</span>
                <span class="font-medium text-anthracite">{{ project.category }}</span>
              </li>
              <li>
                <span class="block text-xs uppercase tracking-wider text-gray-500">Budget</span>
                <span class="font-medium text-anthracite">{{ project.budget }}</span>
              </li>
              <li>
                <span class="block text-xs uppercase tracking-wider text-gray-500">Année</span>
                <span class="font-medium text-anthracite">2024</span>
              </li>
            </ul>
          </div>
          
           <!-- Call to Action -->
          <div class="text-center md:text-left">
            <router-link to="/contact" class="inline-block w-full py-4 bg-anthracite text-white font-bold uppercase tracking-widest hover:bg-gold transition-colors duration-300 text-center text-sm">
              Demander un devis
            </router-link>
          </div>
        </div>

        <!-- Main Content -->
        <div class="md:col-span-2" data-aos="fade-left">
          <h2 class="text-3xl font-serif font-bold text-anthracite mb-6">À propos du projet</h2>
          <p class="text-gray-600 leading-relaxed text-lg mb-8">
            {{ project.fullDescription }}
          </p>
          
          <!-- Gallery -->
          <h3 class="text-2xl font-serif font-bold text-anthracite mb-6">Galerie</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="(img, idx) in project.gallery" :key="idx" class="relative group overflow-hidden h-64">
              <img :src="img" :alt="project.title + ' ' + (idx + 1)" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <div v-else class="min-h-screen flex items-center justify-center">
    <div class="text-center">
      <h2 class="text-2xl font-bold text-anthracite mb-4">Projet introuvable</h2>
      <router-link to="/" class="text-gold hover:underline">Retour à l'accueil</router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'

const route = useRoute()
const projectId = parseInt(route.params.id)

const project = computed(() => {
  return projects.find(p => p.id === projectId)
})
</script>
