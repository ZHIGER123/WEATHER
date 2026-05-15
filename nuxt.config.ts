// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-14',
  
  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@vueuse/nuxt',
  ],

  css: [
    '~/app/assets/css/main.css',
  ],

  app: {
    head: {
      title: 'WeatherVista - Современный погодный сервис',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Атмосферный погодный сервис с эффектом северного сияния' 
        },
        { name: 'theme-color', content: '#0f0c29' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ],
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in'
    },
  },

  ssr: true,
  
  runtimeConfig: {
    openWeatherApiKey: '',
    
    public: {
      siteName: 'WeatherVista',
      apiBase: 'https://api.openweathermap.org',
      defaultCity: 'Moscow',
      defaultUnit: 'metric',
    }
  },

  experimental: {
    typedPages: true,
    sharedPrerenderData: true,
    resetAsyncDataToUndefined: true,
  },

  imports: {
    dirs: [
      'app/composables/**',
      'app/stores/**',
    ]
  },

  components: {
    dirs: [
      {
        path: '~/app/components/public',
        prefix: 'Public'
      },
      {
        path: '~/app/components/admin',
        prefix: 'Admin'
      },
      {
        path: '~/app/components/shared',
        prefix: 'Shared'
      }
    ]
  }
})