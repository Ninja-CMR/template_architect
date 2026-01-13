<template>
  <header class="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm transition-all duration-300" :class="{ 'py-2': isScrolled, 'py-4': !isScrolled }">
    <div class="container mx-auto px-4 flex justify-between items-center">
      <router-link to="/" class="text-2xl font-serif font-bold text-anthracite tracking-wider">
        ARCHI<span class="text-gold">TECT</span>
      </router-link>

      <!-- Desktop Menu -->
      <nav class="hidden md:flex space-x-8 items-center">
        <router-link v-for="item in navItems" :key="item.path" :to="item.path" 
          class="text-anthracite hover:text-gold transition-colors font-medium text-sm tracking-widest uppercase">
          {{ item.name }}
        </router-link>
        <router-link to="/contact" class="px-6 py-2 border-2 border-anthracite text-anthracite hover:bg-anthracite hover:text-white transition-all duration-300 text-sm font-bold uppercase tracking-widest">
          Demander un Devis
        </router-link>
      </nav>

      <!-- Mobile Button -->
      <button class="md:hidden text-anthracite" @click="mobileMenuOpen = !mobileMenuOpen">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-show="mobileMenuOpen" class="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col space-y-4">
      <router-link v-for="item in navItems" :key="item.path" :to="item.path" 
        class="text-anthracite hover:text-gold transition-colors font-medium text-lg"
        @click="mobileMenuOpen = false">
        {{ item.name }}
      </router-link>
       <router-link to="/contact" class="text-center px-6 py-3 bg-anthracite text-white uppercase tracking-widest text-sm" @click="mobileMenuOpen = false">
          Demander un Devis
        </router-link>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const navItems = [
  { name: 'Services', path: '/#services' },
  { name: 'Réalisations', path: '/portfolio' },
  { name: 'L\'Agence', path: '/#team' },
]

const mobileMenuOpen = ref(false)
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
