<template>
  <div v-if="service" class="bg-white min-h-screen">
    <!-- Hero Section -->
    <div class="relative h-[50vh] overflow-hidden">
      <!-- Fallback image if service has no distinct image, or use specific one -->
      <img :src="service.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'" :alt="service.title" class="w-full h-full object-cover">
      <div class="absolute inset-0 bg-anthracite/60 flex items-center justify-center">
        <div class="text-center text-white p-4" data-aos="fade-up">
          <span class="block text-gold text-sm font-bold uppercase tracking-widest mb-2">Nos Services</span>
          <h1 class="text-4xl md:text-6xl font-serif font-bold">{{ service.title }}</h1>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <!-- Details Sidebar -->
        <div class="md:col-span-1 space-y-8" data-aos="fade-right">
          <div class="bg-gray-50 p-6 shadow-sm border-l-4 border-gold">
            <h3 class="text-anthracite font-serif font-bold text-xl mb-4">Inclus dans ce service</h3>
            <ul class="space-y-3">
              <li v-for="(detail, index) in service.details" :key="index" class="flex items-start">
                <span class="text-gold mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span class="font-medium text-anthracite text-sm">{{ detail }}</span>
              </li>
            </ul>
          </div>
          
           <!-- Call to Action -->
          <div class="text-center md:text-left">
            <router-link to="/contact" class="inline-block w-full py-4 bg-anthracite text-white font-bold uppercase tracking-widest hover:bg-gold transition-colors duration-300 text-center text-sm">
              Demander une consultation
            </router-link>
          </div>
        </div>

        <!-- Main Content -->
        <div class="md:col-span-2" data-aos="fade-left">
          <div class="flex items-center mb-6">
            <component :is="service.icon" class="w-10 h-10 text-gold mr-4" />
            <h2 class="text-3xl font-serif font-bold text-anthracite">{{ service.title }}</h2>
          </div>
          
          <div class="prose prose-lg text-gray-600 leading-relaxed max-w-none">
            <p class="whitespace-pre-line">{{ service.longDescription }}</p>
          </div>
          
          <div class="mt-12 p-8 bg-gray-50 border border-gray-100 rounded-sm">
            <h3 class="text-xl font-serif font-bold text-anthracite mb-4">Pourquoi nous choisir ?</h3>
            <p class="text-gray-600">
              Notre expertise en {{ service.title.toLowerCase() }} nous permet de vous accompagner à chaque étape. 
              Nous nous engageons à transformer vos attentes en réalité tangible avec un souci du détail inégalé.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <div v-else class="min-h-screen flex items-center justify-center">
    <div class="text-center">
      <h2 class="text-2xl font-bold text-anthracite mb-4">Service introuvable</h2>
      <router-link to="/" class="text-gold hover:underline">Retour à l'accueil</router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { services } from '../data/services'

const route = useRoute()
const serviceId = route.params.id

const service = computed(() => {
  return services.find(s => s.id === serviceId)
})
</script>
