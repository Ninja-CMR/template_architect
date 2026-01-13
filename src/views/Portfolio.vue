<template>
  <div class="pt-24 pb-20 container mx-auto px-4 min-h-screen">
    <!-- Header -->
    <div class="text-center mb-16" data-aos="fade-up">
      <h1 class="text-4xl md:text-6xl font-serif font-bold text-anthracite mb-6">Nos Réalisations</h1>
      <p class="text-gray-600 max-w-2xl mx-auto">
        Explorez notre portfolio de projets où chaque détail compte. De la conception à la réalisation, nous créons des espaces qui inspirent.
      </p>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up" data-aos-delay="100">
      <button 
        v-for="filter in filters" 
        :key="filter"
        @click="activeFilter = filter"
        class="px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300"
        :class="activeFilter === filter ? 'bg-anthracite text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'"
      >
        {{ filter === 'All' ? 'Tous' : filter }}
      </button>
    </div>

    <!-- Masonry Grid -->
    <div v-if="filteredProjects.length > 0" class="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
      <div 
        v-for="(project, index) in filteredProjects" 
        :key="project.id" 
        class="break-inside-avoid"
        data-aos="fade-up"
        :data-aos-delay="(index % 3) * 100"
      >
        <ProjectCard v-bind="project" class="w-full mb-8" />
      </div>
    </div>
    
    <!-- Empty State -->
    <div v-else class="text-center py-20 text-gray-400">
      <p>Aucun projet trouvé pour cette catégorie.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProjectCard from '../components/ProjectCard.vue'

const filters = ['All', 'Architecture', 'Intérieur', 'Rénovation', 'Paysage']
const activeFilter = ref('All')

// Sample Data - in a real app this would come from an API or store
const allProjects = [
  {
    id: 1,
    title: 'Villa Riviera',
    category: 'Architecture',
    description: 'Une villa contemporaine surplombant la Méditerranée.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Loft Industriel',
    category: 'Rénovation',
    description: 'Transformation d\'une ancienne usine en loft de luxe.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Siège Horizon',
    category: 'Architecture',
    description: 'Bureaux écologiques à énergie positive.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'Appartement Haussmanien',
    category: 'Intérieur',
    description: 'Rénovation complète d\'un appartement parisien.',
    image: 'https://images.unsplash.com/photo-1502005229762-cf1dbf06ba72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    title: 'Chalet Alpin',
    category: 'Architecture',
    description: 'Chalet moderne respectant l\'architecture locale.',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    title: 'Jardin Zen',
    category: 'Paysage',
    description: 'Création d\'un espace extérieur apaisant.',
    image: 'https://images.unsplash.com/photo-1558905540-21290dd0d30d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7,
    title: 'Boutique Luxe',
    category: 'Intérieur',
    description: 'Design intérieur pour une marque de haute couture.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
]

const filteredProjects = computed(() => {
  if (activeFilter.value === 'All') {
    return allProjects
  }
  return allProjects.filter(project => project.category === activeFilter.value)
})
</script>
