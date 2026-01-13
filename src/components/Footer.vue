<template>
  <footer class="bg-anthracite text-white pt-16 pb-8">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <!-- Brand -->
        <div class="col-span-1 md:col-span-1">
          <h2 class="text-2xl font-serif font-bold tracking-wider mb-4">ARCHI<span class="text-gold">TECT</span></h2>
          <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
            Architectes de votre héritage. Nous transformons vos visions en structures intemporelles avec une attention méticuleuse aux détails.
          </p>
        </div>

        <!-- Contact -->
        <div class="col-span-1">
          <h3 class="text-gold font-bold uppercase tracking-widest text-sm mb-6">Contact</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li>12 Rue de la Paix, 75002 Paris</li>
            <li>contact@architect-luxe.com</li>
            <li>+33 1 23 45 67 89</li>
          </ul>
        </div>

        <!-- Links -->
        <div class="col-span-1">
          <h3 class="text-gold font-bold uppercase tracking-widest text-sm mb-6">Navigation</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li><router-link to="/" class="hover:text-gold transition-colors">Accueil</router-link></li>
            <li><router-link to="/portfolio" class="hover:text-gold transition-colors">Portfolio</router-link></li>
            <li><router-link to="/contact" class="hover:text-gold transition-colors">Contact</router-link></li>
            <li><a href="#" class="hover:text-gold transition-colors">Mentions Légales</a></li>
          </ul>
        </div>

        <!-- Social -->
        <div class="col-span-1">
           <h3 class="text-gold font-bold uppercase tracking-widest text-sm mb-6">Suivez-nous</h3>
           <div class="flex space-x-4">
             <a href="#" class="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-colors">FB</a>
             <a href="#" class="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-colors">IG</a>
             <a href="#" class="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-colors">LN</a>
           </div>
        </div>
      </div>
      
      <div class="border-t border-gray-700 pt-8 text-center text-xs text-gray-500">
        &copy; {{ new Date().getFullYear() }} Architect Luxury. Tous droits réservés.
      </div>
    </div>
  </footer>
</template>
