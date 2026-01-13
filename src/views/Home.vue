<template>
  <div class="overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <!-- Background (Video Placeholder) -->
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-anthracite/40 z-10"></div>
        <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Luxury Architecture" class="w-full h-full object-cover" />
      </div>
      
      <!-- Content -->
      <div class="relative z-20 text-center px-4 max-w-4xl mx-auto" data-aos="fade-up" data-aos-duration="1200">
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          De l'esquisse à la réalité, <span class="text-gold italic">bâtissons votre héritage</span>
        </h1>
        <p class="text-gray-200 text-lg md:text-xl mb-10 font-light tracking-wide">
          Une approche holistique de l'architecture, du design et de la construction pour des projets d'exception.
        </p>
        <div class="flex flex-col md:flex-row gap-4 justify-center">
          <router-link to="/portfolio" class="px-8 py-4 bg-gold text-white font-bold uppercase tracking-widest hover:bg-white hover:text-anthracite transition-all duration-300">
            Découvrir nos projets
          </router-link>
          <router-link to="/contact" class="px-8 py-4 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-anthracite transition-all duration-300">
            Commencer un projet
          </router-link>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <span class="text-gold text-sm font-bold uppercase tracking-widest">Nos Expertises</span>
          <h2 class="text-3xl md:text-5xl font-serif font-bold text-anthracite mt-2">Services Sur-Mesure</h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            v-for="(service, index) in services" 
            :key="index"
            :title="service.title"
            :description="service.description"
            :icon="service.icon"
            :data-aos-delay="index * 100"
          />
        </div>
      </div>
    </section>

    <!-- Credibility Section -->
    <section class="py-16 bg-anthracite text-white">
      <div class="container mx-auto px-4">
         <div class="flex flex-wrap justify-around items-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
           <!-- Placeholder Logos using Text/Icons for demo -->
           <div class="flex items-center space-x-2" v-for="cert in certifications" :key="cert">
             <div class="border-2 border-gold p-2 rounded-full">
               <span class="text-2xl font-serif text-gold font-bold">✓</span>
             </div>
             <span class="text-xl font-bold tracking-widest">{{ cert }}</span>
           </div>
         </div>
      </div>
    </section>

    <!-- Featured Projects -->
    <section class="py-20">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-end mb-16" data-aos="fade-up">
          <div>
            <span class="text-gold text-sm font-bold uppercase tracking-widest">Portfolio</span>
            <h2 class="text-3xl md:text-5xl font-serif font-bold text-anthracite mt-2">Réalisations Phares</h2>
          </div>
          <router-link to="/portfolio" class="hidden md:inline-flex items-center text-anthracite font-bold hover:text-gold transition-colors">
            Tout voir
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </router-link>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProjectCard 
            v-for="(project, index) in featuredProjects"
            :key="index"
            v-bind="project"
            :data-aos-delay="index * 200"
          />
        </div>
        
        <div class="mt-8 text-center md:hidden">
          <router-link to="/portfolio" class="inline-block px-8 py-3 border border-anthracite text-anthracite font-bold hover:bg-anthracite hover:text-white transition-colors">
            Voir tout l'univers
          </router-link>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section id="team" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <span class="text-gold text-sm font-bold uppercase tracking-widest">L'Équipe</span>
          <h2 class="text-3xl md:text-5xl font-serif font-bold text-anthracite mt-2">Les Architectes du Rêve</h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(member, index) in team" :key="index" class="group text-center" data-aos="fade-up" :data-aos-delay="index * 100">
            <div class="relative overflow-hidden mb-6 mx-auto w-64 h-80 bg-gray-200">
              <img :src="member.image" :alt="member.name" class="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105">
            </div>
            <h3 class="text-xl font-bold font-serif text-anthracite">{{ member.name }}</h3>
            <p class="text-gold text-sm font-medium uppercase tracking-wider mt-1">{{ member.role }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import ServiceCard from '../components/ServiceCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { 
  HomeIcon, 
  BuildingOffice2Icon, 
  WrenchScrewdriverIcon, 
  PaintBrushIcon, 
  ClipboardDocumentCheckIcon 
} from '@heroicons/vue/24/outline'

const services = [
  {
    title: 'Architecture',
    description: 'Conception de plans innovants alliant esthétique et fonctionnalité pour des espaces de vie uniques.',
    icon: HomeIcon
  },
  {
    title: 'Construction',
    description: 'Gestion complète de chantiers avec une exigence de qualité supérieure et respect des délais.',
    icon: BuildingOffice2Icon
  },
  {
    title: 'Réhabilitation',
    description: 'Rénovation de bâtiments anciens pour préserver leur âme tout en intégrant le confort moderne.',
    icon: WrenchScrewdriverIcon
  },
  {
    title: 'Décoration d\'Intérieur',
    description: 'Création d\'ambiances raffinées et sélection de matériaux nobles pour sublimer vos espaces.',
    icon: PaintBrushIcon
  },
  {
    title: 'Expertise Structurelle',
    description: 'Audit technique complet et diagnostics de structures pour garantir sécurité et pérennité.',
    icon: ClipboardDocumentCheckIcon
  },
  {
    title: 'Design Paysager',
    description: 'Amenagement d\'extérieurs harmonieux en symbiose avec l\'architecture du bâtiment.',
    icon: HomeIcon // Reusing icon for simplification
  }
]

const certifications = ['ORDRE DES ARCHITECTES', 'QUALIBAT', 'ISO 9001', 'HQE']

import { projects as featuredProjects } from '../data/projects'

const team = [
  {
    name: 'Jean Renaud',
    role: 'Architecte Principal',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Sarah Connor',
    role: 'Chef de Projet',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Marc Dupuis',
    role: 'Ingénieur Structure',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Elise Faure',
    role: 'Architecte d\'Intérieur',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
]
</script>
