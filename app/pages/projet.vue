<script setup lang="ts">
// Récupération des données de contenu
const { data: siteConfigRaw } = await useAsyncData('site-config', () =>
  queryCollection('config').where("stem", "=", "config/site").first()
)
const siteConfig = computed(() => siteConfigRaw.value?.meta)

const { data: heroDataRaw } = await useAsyncData('project-hero', () =>
  queryCollection('project').where("stem", "=", "project/hero").first()
)
const heroData = computed(() => heroDataRaw.value?.meta)

const { data: missionDataRaw } = await useAsyncData('project-mission', () =>
  queryCollection('project').where("stem", "=", "project/mission").first()
)
const missionData = computed(() => missionDataRaw.value?.meta)

const { data: parcoursDataRaw } = await useAsyncData('project-parcours', () =>
  queryCollection('project').where("stem", "=", "project/parcours").first()
)
const parcoursData = computed(() => parcoursDataRaw.value?.meta)

const { data: budgetDataRaw } = await useAsyncData('project-budget', () =>
  queryCollection('project').where("stem", "=", "project/budget").first()
)
const budgetData = computed(() => budgetDataRaw.value?.meta)

const { data: objectivesDataRaw } = await useAsyncData('project-objectives', () =>
  queryCollection('project').where("stem", "=", "project/objectives").first()
)
const objectivesData = computed(() => objectivesDataRaw.value?.meta)

useSeoMeta({
  title: 'Le Projet | Au grand galop – Le Touze Raphaël',
  description: 'Découvrez le projet sportif de Raphaël Le Touze, cavalier de compétition, ses objectifs et son parcours dans l\'équitation de haut niveau.',
  ogImage: siteConfig.value?.images.portrait
})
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

    <!-- Section Mission -->
    <UPageSection v-if="missionData" id="mission">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            {{ missionData.title }}
          </h2>
          <p class="text-xl text-muted leading-relaxed text-center mb-12">
            {{ missionData.description }}
          </p>

          <div class="grid md:grid-cols-2 gap-8">
            <UCard v-for="(card, index) in missionData.cards" :key="index">
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon :name="card.icon" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">{{ card.title }}</h3>
                </div>
              </template>
              <p class="text-muted leading-relaxed">
                {{ card.description }}
              </p>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Parcours avec photo -->
    <UPageSection v-if="parcoursData" id="parcours" class="bg-blue-50/30 dark:bg-muted/30">
      <UContainer>
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              :src="siteConfig?.images.portrait"
              :alt="siteConfig?.images.portraitAlt"
              class="rounded-2xl shadow-2xl w-full aspect-[3/4] object-cover"
            />
          </div>
          <div>
            <h2 class="text-4xl font-bold mb-6">
              {{ parcoursData.title }}
            </h2>
            <p
              v-for="(paragraph, index) in parcoursData.paragraphs"
              :key="index"
              class="text-lg text-muted mb-6 leading-relaxed"
            >
              {{ paragraph }}
            </p>

            <div class="space-y-4">
              <div
                v-for="(highlight, index) in parcoursData.highlights"
                :key="index"
                class="flex items-start gap-3"
              >
                <div class="p-2 rounded-lg bg-primary/10 mt-1">
                  <UIcon :name="highlight.icon" class="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 class="font-semibold mb-1">{{ highlight.title }}</h4>
                  <p class="text-muted text-sm">{{ highlight.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Besoins financiers -->
    <UPageSection v-if="budgetData" id="budget">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            {{ budgetData.title }}
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            {{ budgetData.description }}
          </p>

          <div class="grid md:grid-cols-2 gap-6 mb-12">
            <UCard>
              <template #header>
                <h3 class="font-semibold text-lg">{{ budgetData.recurring.title }}</h3>
              </template>
              <ul class="space-y-3 text-muted">
                <li
                  v-for="(item, index) in budgetData.recurring.items"
                  :key="index"
                  class="flex items-start gap-2"
                >
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </UCard>

            <UCard>
              <template #header>
                <h3 class="font-semibold text-lg">{{ budgetData.occasional.title }}</h3>
              </template>
              <ul class="space-y-3 text-muted">
                <li
                  v-for="(item, index) in budgetData.occasional.items"
                  :key="index"
                  class="flex items-start gap-2"
                >
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </UCard>
          </div>

          <UAlert
            icon="i-lucide-info"
            color="primary"
            variant="subtle"
            :title="budgetData.alert.title"
            :description="budgetData.alert.description"
          />
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Objectifs 2025 -->
    <UPageSection v-if="objectivesData" id="objectives" class="bg-amber-50/20 dark:bg-muted/30">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            {{ objectivesData.title }}
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            {{ objectivesData.description }}
          </p>

          <div class="space-y-6">
            <UCard v-for="(item, index) in objectivesData.items" :key="index">
              <div class="flex items-start gap-4">
                <div class="p-3 rounded-lg bg-primary/10 shrink-0">
                  <UIcon :name="item.icon" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-2">{{ item.title }}</h3>
                  <p class="text-muted">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- CTA -->
    <UPageSection v-if="objectivesData?.cta">
      <UPageCTA
        :title="objectivesData.cta.title"
        :description="objectivesData.cta.description"
        :links="objectivesData.cta.links"
      />
    </UPageSection>
  </div>
</template>
