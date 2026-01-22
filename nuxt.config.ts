// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/content',
    'nuxt-studio'
  ],
  content: {
    experimental: {
      nativeSqlite: true
    }
  },
  studio: {
    repository: {
      provider: 'github',
      owner: 'nath7098',
      repo: 'https://github.com/nath7098/association-raphael-le-touze',
      branch: 'main'
    }
  },
  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true },
    '/projet': { prerender: true },
    '/sponsors': { prerender: true },
    '/soutenir': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})