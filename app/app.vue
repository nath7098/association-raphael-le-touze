<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'fr'
  }
})

const title = 'Au grand galop – Le Touze Raphaël | Association sportive équestre'
const description = 'Soutenez Raphaël Le Touze, cavalier de compétition officielle. Ensemble, faisons avancer l\'excellence équestre française.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: '/img/img_2.png',
  twitterImage: '/img/img_2.png',
  twitterCard: 'summary_large_image'
})

const navigation = [{
  label: 'Accueil',
  to: '/',
  exact: true
}, {
  label: 'Le Projet',
  to: '/projet'
}, {
  label: 'Nos Soutiens',
  to: '/sponsors'
}, {
  label: 'Soutenir',
  to: '/soutenir'
}]
</script>

<template>
  <UApp>
    <UHeader>
      <template #title>
        <NuxtLink to="/" class="flex items-center gap-3">
          <div class="flex items-center gap-2">
            <span class="text-2xl">🏇</span>
            <div class="flex flex-col">
              <span class="font-bold text-lg leading-tight">Au grand galop</span>
              <span class="text-xs text-muted leading-tight">Le Touze Raphaël</span>
            </div>
          </div>
        </NuxtLink>
      </template>

      <UNavigationMenu :items="navigation" variant="link" color="success" />

      <template #body>
        <UNavigationMenu :items="navigation" orientation="vertical" class="-mx-2.5" />
      </template>

      <template #right>
        <UButton
          to="/soutenir"
          label="Faire un don"
          icon="i-lucide-heart"
          color="success"
          size="sm"
        />
        <UColorModeButton />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <USeparator />

    <UFooter>
      <template #left>
        <div class="flex flex-col gap-2">
          <p class="font-semibold">Au grand galop – Le Touze Raphaël</p>
          <p class="text-sm text-muted">
            Association de soutien à l'activité sportive équestre
          </p>
          <p class="text-xs text-muted">
            © {{ new Date().getFullYear() }} Tous droits réservés
          </p>
        </div>
      </template>

      <template #right>
        <div class="flex flex-col gap-2 text-right">
          <NuxtLink to="/projet" class="text-sm hover:text-primary transition-colors">
            Le Projet
          </NuxtLink>
          <NuxtLink to="/sponsors" class="text-sm hover:text-primary transition-colors">
            Nos Soutiens
          </NuxtLink>
          <NuxtLink to="/soutenir" class="text-sm hover:text-primary transition-colors">
            Soutenir l'association
          </NuxtLink>
        </div>
      </template>
    </UFooter>
  </UApp>
</template>
