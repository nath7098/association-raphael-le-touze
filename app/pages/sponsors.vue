<script setup lang="ts">
// Récupération des données de contenu
const { data: siteConfigRaw } = await useAsyncData('site-config', () =>
  queryCollection('config').where("stem", "=", "config/site").first()
)
const siteConfig = computed(() => siteConfigRaw.value?.meta)

const { data: pageDataRaw } = await useAsyncData('sponsors-page', () =>
  queryCollection('sponsors').where("stem", "=", "sponsors/page").first()
)
const pageData = computed(() => pageDataRaw.value?.meta)

useSeoMeta({
  title: 'Nos Soutiens | Au grand galop – Le Touze Raphaël',
  description: 'Découvrez les partenaires et soutiens qui rendent possible le projet sportif de Raphaël Le Touze.',
  ogImage: siteConfig.value?.images.portrait
})
</script>

<template>
  <div>
    <!-- Hero -->
    <UPageHero
      v-if="pageData"
      :title="pageData.title"
      :description="pageData.description"
    >
      <template #headline>
        <UBadge
          :label="pageData.badge"
          color="success"
          variant="subtle"
          size="md"
        />
      </template>
    </UPageHero>

    <!-- Bandeau défilant -->
    <div v-if="pageData?.sponsors" class="py-4">
      <MarqueeSponsors :sponsors="pageData.sponsors" :speed="35" />
    </div>

    <!-- Introduction chaleureuse -->
    <UPageSection v-if="pageData?.intro" class="bg-amber-50/30 dark:bg-muted/30">
      <UContainer>
        <div class="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <!-- Image chaleureuse -->
          <div class="order-2 lg:order-1">
            <img
              src="/img/img.png"
              alt="Raphaël et son cheval - un lien unique"
              class="rounded-2xl shadow-2xl w-full aspect-[4/5] object-cover"
            />
          </div>
          <!-- Texte -->
          <div class="order-1 lg:order-2 text-center lg:text-left">
            <UIcon name="i-lucide-sparkles" class="w-12 h-12 text-success mb-6 mx-auto lg:mx-0" />
            <h2 class="text-4xl font-bold mb-6">
              {{ pageData.intro.title }}
            </h2>
            <p class="text-xl text-muted leading-relaxed">
              {{ pageData.intro.description }}
            </p>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Second bandeau (direction inverse) -->
    <div v-if="pageData?.sponsors" class="py-4">
      <MarqueeSponsors :sponsors="pageData.sponsors" :speed="40" reverse />
    </div>

    <!-- Catégories de soutiens -->
    <UPageSection v-if="pageData?.categories" id="categories">
      <UContainer>
        <div class="max-w-5xl mx-auto">
          <h2 class="text-4xl font-bold mb-12 text-center">
            Nos précieux soutiens
          </h2>

          <div class="space-y-12">
            <div
              v-for="(category, index) in pageData.categories"
              :key="index"
              class="relative"
            >
              <!-- Header de catégorie -->
              <div class="flex items-center gap-4 mb-6">
                <div class="p-3 rounded-xl bg-success/10">
                  <UIcon :name="category.icon" class="w-8 h-8 text-success" />
                </div>
                <div>
                  <h3 class="text-2xl font-bold">{{ category.title }}</h3>
                  <p class="text-muted">{{ category.description }}</p>
                </div>
              </div>

              <!-- Liste des soutiens -->
              <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pl-4 border-l-2 border-success/20">
                <UCard
                  v-for="(item, idx) in category.items"
                  :key="idx"
                  class="hover:border-success/30 transition-colors"
                >
                  <div class="flex items-start gap-3">
                    <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-success/20 flex items-center justify-center shrink-0">
                      <span class="text-xl font-bold text-primary">{{ item.name.charAt(0) }}</span>
                    </div>
                    <div>
                      <h4 class="font-semibold">{{ item.name }}</h4>
                      <p class="text-sm text-muted">{{ item.description }}</p>
                    </div>
                  </div>
                </UCard>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section remerciement -->
    <UPageSection v-if="pageData?.thanks" class="bg-gradient-to-b from-amber-50/30 to-primary/5 dark:from-muted/30 dark:to-primary/10">
      <UContainer>
        <div class="max-w-3xl mx-auto text-center">
          <UIcon name="i-lucide-heart" class="w-16 h-16 text-success mx-auto mb-6" />
          <h2 class="text-4xl font-bold mb-6">
            {{ pageData.thanks.title }}
          </h2>
          <p class="text-xl text-muted leading-relaxed mb-8">
            {{ pageData.thanks.description }}
          </p>
          <UButton
            v-if="pageData.thanks.cta"
            :to="pageData.thanks.cta.to"
            :label="pageData.thanks.cta.label"
            :icon="pageData.thanks.cta.icon"
            :color="pageData.thanks.cta.color"
            size="xl"
          />
        </div>
      </UContainer>
    </UPageSection>

    <!-- CTA Final -->
    <UPageSection>
      <UPageCTA
        title="Rejoignez la famille"
        description="Votre nom pourrait apparaître ici ! Chaque soutien compte pour faire avancer ce beau projet."
        :links="[{
          label: 'Soutenir le projet',
          to: '/soutenir',
          icon: 'i-lucide-heart',
          size: 'xl',
          color: 'success'
        }, {
          label: 'Découvrir le projet',
          to: '/projet',
          trailingIcon: 'i-lucide-arrow-right',
          size: 'xl',
          color: 'neutral',
          variant: 'outline'
        }]"
      />
    </UPageSection>
  </div>
</template>
