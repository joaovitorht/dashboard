import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2026-02-26',

  modules: [
    '@nuxtjs/tailwindcss',
    '@sidebase/nuxt-auth'
  ],

  devtools: { enabled: false },

  auth: {
    provider: {
      type: 'authjs'
    }
  }
})