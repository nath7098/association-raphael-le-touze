<script setup lang="ts">
// Récupération de toutes les données de contenu pour la page d'accueil
const { data: siteConfigRaw } = await useAsyncData('site-config', () =>
  queryCollection('config').where("stem", "=", "config/site").first()
)
const siteConfig = computed(() => siteConfigRaw.value?.meta)

const { data: heroDataRaw } = await useAsyncData('home-hero', () =>
  queryCollection('home').where("stem", "=", "home/hero").first()
)
const heroData = computed(() => heroDataRaw.value?.meta)

const { data: aboutDataRaw } = await useAsyncData('home-about', () =>
  queryCollection('home').where("stem", "=", "home/about").first()
)
const aboutData = computed(() => aboutDataRaw.value?.meta)

const { data: valuesDataRaw } = await useAsyncData('home-values', () =>
  queryCollection('home').where("stem", "=", "home/values").first()
)
const valuesData = computed(() => valuesDataRaw.value?.meta)

const { data: supportDataRaw } = await useAsyncData('home-support', () =>
  queryCollection('home').where("stem", "=", "home/support").first()
)
const supportData = computed(() => supportDataRaw.value?.meta)

useSeoMeta({
  title: 'Accueil | Au grand galop – Le Touze Raphaël',
  description: siteConfig.value?.description,
  ogImage: siteConfig.value?.images.portrait
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <UPageHero
      v-if="heroData"
      :title="heroData.title"
      :description="heroData.description"
      :links="heroData.links"
    >
      <template #headline>
        <UBadge
          :label="heroData.badge"
          color="primary"
          variant="subtle"
          size="md"
        />
      </template>

      <div class="absolute inset-0 -z-10">
        <img
          :src="siteConfig?.images.hero"
          :alt="siteConfig?.images.heroAlt"
          class="w-full h-full object-cover opacity-20 dark:opacity-10"
          :style="`object-position: ${heroData.imagePosition}`"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
      </div>
    </UPageHero>

    <!-- Section Présentation -->
    <UPageSection
      v-if="aboutData"
      id="about"
      class="bg-blue-50/30 dark:bg-muted/30"
    >
      <UContainer>
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="order-2 lg:order-1">
            <h2 class="text-4xl font-bold mb-6">
              {{ aboutData.title }}
            </h2>
            <p
              v-for="(paragraph, index) in aboutData.paragraphs"
              :key="index"
              class="text-lg text-muted mb-6 leading-relaxed"
            >
              {{ paragraph }}
            </p>
            <UButton
              :to="aboutData.cta.to"
              :label="aboutData.cta.label"
              :trailing-icon="aboutData.cta.trailingIcon"
              :size="aboutData.cta.size"
              :color="aboutData.cta.color"
              :variant="aboutData.cta.variant"
            />
          </div>
          <div class="order-1 lg:order-2">
            <img
              :src="siteConfig?.images.withHorse"
              :alt="siteConfig?.images.withHorseAlt"
              class="rounded-2xl shadow-2xl w-full aspect-[3/4] object-cover"
            />
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Valeurs -->
    <UPageSection
      v-if="valuesData"
      id="values"
      :title="valuesData.title"
      :description="valuesData.description"
      :features="valuesData.items"
    />

    <!-- Section Pourquoi soutenir -->
    <UPageSection
      v-if="supportData"
      id="support"
      class="bg-amber-50/20 dark:bg-muted/30"
    >
      <UContainer>
        <div class="max-w-3xl mx-auto text-center mb-12">
          <h2 class="text-4xl font-bold mb-6">
            {{ supportData.title }}
          </h2>
          <p class="text-lg text-muted leading-relaxed">
            {{ supportData.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mb-12">
          <UCard v-for="(category, index) in supportData.categories" :key="index">
            <template #header>
              <div class="flex items-center gap-3">
                <div class="p-3 rounded-lg bg-primary/10">
                  <UIcon :name="category.icon" class="w-6 h-6 text-primary" />
                </div>
                <h3 class="font-semibold text-lg">{{ category.title }}</h3>
              </div>
            </template>
            <p class="text-muted">
              {{ category.description }}
            </p>
          </UCard>
        </div>

        <div class="text-center">
          <p class="text-xl font-semibold mb-8">
            {{ supportData.conclusion }}
          </p>
        </div>
      </UContainer>
    </UPageSection>

    <!-- CTA Final -->
    <UPageSection v-if="supportData?.cta">
      <UPageCTA
        :title="supportData.cta.title"
        :description="supportData.cta.description"
        :links="supportData.cta.links"
      />
    </UPageSection>
  </div>
</template>
