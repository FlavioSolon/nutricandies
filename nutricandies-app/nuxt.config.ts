// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  target: 'static',
  ssr: true,
  extends: ['@nuxt/ui-pro'],

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/fonts',
    '@nuxthq/studio',
    '@vueuse/nuxt',
    'nuxt-og-image',
    '@pinia/nuxt',
    'vue3-carousel-nuxt',
    'nuxt-swiper',
    // '@nuxt/icon'
  ],

  hooks: {
    // Define `@nuxt/ui` components as global to use them in `.md` (feel free to add those you need)
    'components:extend': (components) => {
      const globals = components.filter(c => ['UButton'].includes(c.pascalName))

      globals.forEach(c => c.global = true)
    }
  },

  // ui: {
  //   icons: ['heroicons', 'simple-icons']
  // },
  // icon: {
  //   provider: 'server', // Garante que os ícones sejam fornecidos pelo servidor
  //   serverBundle: {
  //     collections: ['heroicons', 'simple-icons'] // Inclui explicitamente as coleções no bundle
  //   }
  // },
  routeRules: {
    '/api/search.json': { prerender: true },
    '/docs': { redirect: '/docs/getting-started', prerender: false }
  },

  devtools: {
    enabled: true
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://api.nutricandies.com/api',
      apiCidades: process.env.NUXT_PUBLIC_API_CIDADES || '',
      GTAGID: process.env.GOOGLE_ANALYTICS_ID
    }
  },

  typescript: {
    strict: false
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  compatibilityDate: '2025-08-25',
})