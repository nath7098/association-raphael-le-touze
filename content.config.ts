import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    config: defineCollection({
      type: 'data',
      source: 'config/**'
    }),
    home: defineCollection({
      type: 'data',
      source: 'home/**'
    }),
    project: defineCollection({
      type: 'data',
      source: 'project/**'
    }),
    support: defineCollection({
      type: 'data',
      source: 'support/**'
    }),
    sponsors: defineCollection({
      type: 'data',
      source: 'sponsors/**'
    })
  }
})
