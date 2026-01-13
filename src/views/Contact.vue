<template>
  <div class="pt-24 pb-20 container mx-auto px-4 min-h-screen">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-16" data-aos="fade-up">
        <h1 class="text-4xl md:text-6xl font-serif font-bold text-anthracite mb-6">Contactez-nous</h1>
        <p class="text-gray-600 text-lg">
          Transformez votre vision en plan d'action. Discutons de votre projet d'exception.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <!-- Contact Info -->
        <div class="md:col-span-1 space-y-8" data-aos="fade-right">
          <div>
            <h3 class="text-gold font-bold uppercase tracking-widest text-sm mb-2">Adresse</h3>
            <p class="text-anthracite">12 Rue de la Paix,<br>75002 Paris, France</p>
          </div>
          <div>
            <h3 class="text-gold font-bold uppercase tracking-widest text-sm mb-2">Email</h3>
            <p class="text-anthracite">contact@architect-luxe.com</p>
          </div>
          <div>
            <h3 class="text-gold font-bold uppercase tracking-widest text-sm mb-2">Téléphone</h3>
            <p class="text-anthracite">+33 1 23 45 67 89</p>
          </div>
          <div class="pt-8 border-t border-gray-200">
             <p class="text-sm text-gray-500 italic">"L'architecture est le jeu savant, correct et magnifique des volumes assemblés sous la lumière." - Le Corbusier</p>
          </div>
        </div>

        <!-- Form -->
        <div class="md:col-span-2 bg-white shadow-xl p-8 md:p-10" data-aos="fade-left">
          <Form @submit="onSubmit" :validation-schema="schema" v-slot="{ errors, isSubmitting }">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <!-- Nom -->
              <div>
                <label class="block text-anthracite font-bold mb-2 text-sm uppercase tracking-wider" for="name">Nom Complet</label>
                <div class="relative">
                  <Field 
                    name="name" 
                    type="text" 
                    class="w-full border-b-2 border-gray-300 py-2 focus:outline-none focus:border-gold transition-colors bg-transparent"
                    :class="{ 'border-red-500': errors.name }" 
                    placeholder="Votre nom" 
                  />
                  <ErrorMessage name="name" class="text-red-500 text-xs mt-1 absolute" />
                </div>
              </div>

              <!-- Email -->
              <div>
                <label class="block text-anthracite font-bold mb-2 text-sm uppercase tracking-wider" for="email">Email</label>
                <div class="relative">
                  <Field 
                    name="email" 
                    type="email" 
                    class="w-full border-b-2 border-gray-300 py-2 focus:outline-none focus:border-gold transition-colors bg-transparent"
                    :class="{ 'border-red-500': errors.email }" 
                    placeholder="votre@email.com" 
                  />
                  <ErrorMessage name="email" class="text-red-500 text-xs mt-1 absolute" />
                </div>
              </div>
            </div>

            <!-- Projet & Budget -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label class="block text-anthracite font-bold mb-2 text-sm uppercase tracking-wider" for="projectType">Type de Projet</label>
                <div class="relative">
                  <Field as="select" name="projectType" class="w-full border-b-2 border-gray-300 py-2 focus:outline-none focus:border-gold transition-colors bg-transparent" :class="{ 'border-red-500': errors.projectType }">
                    <option value="" disabled>Sélectionnez un type</option>
                    <option value="architecture">Architecture</option>
                    <option value="interior">Décoration d'Intérieur</option>
                    <option value="renovation">Rénovation</option>
                    <option value="consulting">Expertise / Audit</option>
                  </Field>
                  <ErrorMessage name="projectType" class="text-red-500 text-xs mt-1 absolute" />
                </div>
              </div>

              <div>
                <label class="block text-anthracite font-bold mb-2 text-sm uppercase tracking-wider" for="budget">Budget Estimé (€)</label>
                <div class="relative">
                  <Field 
                    name="budget" 
                    type="number" 
                    class="w-full border-b-2 border-gray-300 py-2 focus:outline-none focus:border-gold transition-colors bg-transparent"
                    placeholder="Ex: 500000" 
                  />
                  <ErrorMessage name="budget" class="text-red-500 text-xs mt-1 absolute" />
                </div>
              </div>
            </div>

            <!-- Description -->
            <div class="mb-8">
              <label class="block text-anthracite font-bold mb-2 text-sm uppercase tracking-wider" for="message">Description du Projet</label>
              <div class="relative">
                <Field 
                  as="textarea" 
                  name="message" 
                  rows="4" 
                  class="w-full border-b-2 border-gray-300 py-2 focus:outline-none focus:border-gold transition-colors bg-transparent resize-none"
                  :class="{ 'border-red-500': errors.message }" 
                  placeholder="Décrivez vos besoins et votre vision..." 
                />
                <ErrorMessage name="message" class="text-red-500 text-xs mt-1 absolute" />
              </div>
            </div>

            <div class="text-right">
              <button 
                type="submit" 
                :disabled="isSubmitting"
                class="px-10 py-4 bg-anthracite text-white font-bold uppercase tracking-widest hover:bg-gold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="isSubmitting">Envoi...</span>
                <span v-else>Envoyer la demande</span>
              </button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Form, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import { useWhatsApp } from '../composables/useWhatsApp'

const { redirectToWhatsApp } = useWhatsApp()

const schema = yup.object({
  name: yup.string().required('Le nom est requis').min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: yup.string().required('L\'email est requis').email('Email invalide'),
  projectType: yup.string().required('Veuillez sélectionner un type de projet'),
  budget: yup.number().typeError('Le budget doit être un nombre').positive('Le budget doit être positif').nullable(),
  message: yup.string().required('La description est requise').min(10, 'La description doit être plus détaillée')
})

const onSubmit = (values, { resetForm }) => {
  console.log('Form Submitted:', values)
  
  // Open WhatsApp with form data
  redirectToWhatsApp(values)
  
  // Simulate API call and feedback
  setTimeout(() => {
    // alert('Merci de nous avoir contacté. Nous reviendrons vers vous sous 24h.')
    // resetForm()
    // Optional: Keep the form filled or reset it. 
    // Usually with WhatsApp redirection, the user might want to see what they sent or come back.
    // Let's just reset for now as per original behavior but maybe after a longer delay or just keep it simple.
    // Actually, simply resetting after redirection might be confusing if they come back immediately.
    // Let's keep the alert to confirm action, then reset.
    resetForm()
  }, 1000)
}
</script>
