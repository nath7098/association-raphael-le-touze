<script setup lang="ts">
// Récupération des données de contenu
const { data: siteConfigRaw } = await useAsyncData('site-config', () =>
  queryCollection('config').where("stem", "=", "config/site").first()
)
const siteConfig = computed(() => siteConfigRaw.value?.meta)

const { data: heroDataRaw } = await useAsyncData('support-hero', () =>
  queryCollection('support').where("stem", "=", "support/hero").first()
)
const heroData = computed(() => heroDataRaw.value?.meta)

const { data: donationDataRaw } = await useAsyncData('support-donation', () =>
  queryCollection('support').where("stem", "=", "support/donation").first()
)
const donationData = computed(() => donationDataRaw.value?.meta)

const { data: transparencyDataRaw } = await useAsyncData('support-transparency', () =>
  queryCollection('support').where("stem", "=", "support/transparency").first()
)
const transparencyData = computed(() => transparencyDataRaw.value?.meta)

const { data: otherWaysDataRaw } = await useAsyncData('support-other-ways', () =>
  queryCollection('support').where("stem", "=", "support/other-ways").first()
)
const otherWaysData = computed(() => otherWaysDataRaw.value?.meta)

const { data: thanksDataRaw } = await useAsyncData('support-thanks', () =>
  queryCollection('support').where("stem", "=", "support/thanks").first()
)
const thanksData = computed(() => thanksDataRaw.value?.meta)

useSeoMeta({
  title: 'Soutenir | Au grand galop – Le Touze Raphaël',
  description: 'Soutenez le projet sportif de Raphaël Le Touze. Chaque contribution compte pour faire avancer l\'excellence équestre française.',
  ogImage: siteConfig.value?.images.portrait
})

// Lien HelloAsso
const helloAssoUrl = computed(() => siteConfig.value?.helloAssoUrl || '#')
</script>

<template>
  <div>
    <!-- Hero -->
    <UPageHero
      v-if="heroData"
      :title="heroData.title"
      :description="heroData.description"
    >
      <template #headline>
        <UBadge
          :label="heroData.badge"
          color="primary"
          variant="subtle"
          size="md"
        />
      </template>
    </UPageHero>

    <!-- Section CTA Principal HelloAsso -->
    <UPageSection v-if="donationData" id="donate" class="bg-amber-50/40 dark:bg-primary/5">
      <UContainer>
        <div class="max-w-3xl mx-auto text-center">
          <div class="mb-8">
            <UIcon name="i-lucide-heart" class="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 class="text-4xl font-bold mb-6">
              {{ donationData.title }}
            </h2>
            <p class="text-xl text-muted leading-relaxed mb-8">
              {{ donationData.description }}
            </p>
          </div>

          <UCard class="bg-background">
            <div class="py-8">
              <p class="text-lg mb-6 text-muted">
                {{ donationData.info }}
              </p>

              <UButton
                :to="helloAssoUrl"
                target="_blank"
                :label="donationData.button.label"
                :icon="donationData.button.icon"
                :size="donationData.button.size"
                :color="donationData.button.color"
                class="mb-4"
              />

              <p class="text-sm text-muted">
                {{ donationData.note }}
              </p>
            </div>
          </UCard>

          <UAlert
            icon="i-lucide-shield-check"
            color="primary"
            variant="subtle"
            :title="donationData.alert.title"
            :description="donationData.alert.description"
            class="mt-8"
          />
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Utilisation des dons -->
    <UPageSection v-if="transparencyData" id="transparency">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            {{ transparencyData.title }}
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            {{ transparencyData.description }}
          </p>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <UCard v-for="(category, index) in transparencyData.categories" :key="index">
              <div class="text-center">
                <div class="p-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <UIcon :name="category.icon" class="w-8 h-8 text-primary" />
                </div>
                <h3 class="font-semibold text-lg mb-2">{{ category.title }}</h3>
                <p class="text-sm text-muted">
                  {{ category.description }}
                </p>
              </div>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Autres moyens de soutien -->
    <UPageSection v-if="otherWaysData" id="other-ways" class="bg-blue-50/30 dark:bg-muted/30">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            {{ otherWaysData.title }}
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            {{ otherWaysData.description }}
          </p>

          <div class="grid md:grid-cols-2 gap-8">
            <UCard v-for="(way, index) in otherWaysData.ways" :key="index">
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon :name="way.icon" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">{{ way.title }}</h3>
                </div>
              </template>
              <p class="text-muted mb-4">
                {{ way.description }}
              </p>
              <div v-if="way.actions" class="flex gap-2">
                <UButton
                  v-for="(action, idx) in way.actions"
                  :key="idx"
                  :icon="action.icon"
                  color="neutral"
                  variant="outline"
                  size="sm"
                  :aria-label="action.label"
                />
              </div>
              <p v-if="way.note" class="text-sm text-muted italic mt-4">
                {{ way.note }}
              </p>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Remerciements -->
    <UPageSection v-if="thanksData" id="thanks">
      <UContainer>
        <div class="max-w-3xl mx-auto text-center">
          <UIcon name="i-lucide-sparkles" class="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 class="text-4xl font-bold mb-6">
            {{ thanksData.title }}
          </h2>
          <p class="text-xl text-muted leading-relaxed mb-8">
            {{ thanksData.description }}
          </p>
          <p class="text-lg font-semibold text-primary">
            {{ thanksData.tagline }}
          </p>
        </div>
      </UContainer>
    </UPageSection>

    <!-- CTA Final -->
    <UPageSection v-if="thanksData?.cta" class="bg-amber-50/20 dark:bg-muted/30">
      <UPageCTA
        :title="thanksData.cta.title"
        :description="thanksData.cta.description"
        :links="thanksData.cta.links.map(link => ({
          ...link,
          to: link.to || helloAssoUrl
        }))"
      />
    </UPageSection>
  </div>
</template>
