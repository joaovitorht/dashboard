// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
      '@sidebase/nuxt-auth'],

  auth: {
    // Configurações base
    baseURL: process.env.AUTH_ORIGIN || 'http://localhost:3000/api/auth',
    provider: {
      type: 'authjs'
    }
  },

  compatibilityDate: '2024-04-03' // Data de compatibilidade do Nuxt
})