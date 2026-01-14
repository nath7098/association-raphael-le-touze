<script setup>
useSeoMeta({
  title: 'Soutenir | Au grand galop – Le Touze Raphaël',
  description: 'Soutenez le projet sportif de Raphaël Le Touze. Chaque contribution compte pour faire avancer l\'excellence équestre française.',
  ogImage: '/img/img_2.png'
})

// Lien HelloAsso (à remplacer par le vrai lien)
const helloAssoUrl = 'https://www.helloasso.com/associations/au-grand-galop-le-touze-raphael'
</script>

<template>
  <div>
    <!-- Hero -->
    <UPageHero
      title="Soutenez notre projet"
      description="Ensemble, faisons briller l'équitation française"
    >
      <template #headline>
        <UBadge
          label="Chaque contribution compte"
          color="primary"
          variant="subtle"
          size="md"
        />
      </template>
    </UPageHero>

    <!-- Section CTA Principal HelloAsso -->
    <UPageSection id="donate" class="bg-amber-50/40 dark:bg-primary/5">
      <UContainer>
        <div class="max-w-3xl mx-auto text-center">
          <div class="mb-8">
            <UIcon name="i-lucide-heart" class="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 class="text-4xl font-bold mb-6">
              Faites un don en ligne
            </h2>
            <p class="text-xl text-muted leading-relaxed mb-8">
              Votre soutien financier est essentiel pour permettre à Raphaël de poursuivre
              son parcours sportif et de représenter l'équitation française en compétition.
            </p>
          </div>

          <UCard class="bg-background">
            <div class="py-8">
              <p class="text-lg mb-6 text-muted">
                Les dons sont collectés de manière sécurisée via la plateforme <strong>HelloAsso</strong>,
                spécialisée dans le financement associatif.
              </p>

              <UButton
                :to="helloAssoUrl"
                target="_blank"
                label="Faire un don sur HelloAsso"
                icon="i-lucide-external-link"
                size="xl"
                color="success"
                class="mb-4"
              />

              <p class="text-sm text-muted">
                Vous serez redirigé vers une page sécurisée
              </p>
            </div>
          </UCard>

          <UAlert
            icon="i-lucide-shield-check"
            color="primary"
            variant="subtle"
            title="Don sécurisé et défiscalisable"
            description="HelloAsso garantit la sécurité de vos transactions. En tant qu'association, vos dons peuvent être éligibles à une réduction fiscale."
            class="mt-8"
          />
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Utilisation des dons -->
    <UPageSection id="transparency">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            À quoi servent vos dons ?
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            Nous nous engageons à une totale transparence dans l'utilisation des fonds.
            Chaque euro est investi directement dans le projet sportif de Raphaël.
          </p>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <UCard>
              <div class="text-center">
                <div class="p-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <UIcon name="i-lucide-sparkles" class="w-8 h-8 text-primary" />
                </div>
                <h3 class="font-semibold text-lg mb-2">Chevaux</h3>
                <p class="text-sm text-muted">
                  Soins, alimentation, vétérinaire, maréchalerie
                </p>
              </div>
            </UCard>

            <UCard>
              <div class="text-center">
                <div class="p-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <UIcon name="i-lucide-car" class="w-8 h-8 text-primary" />
                </div>
                <h3 class="font-semibold text-lg mb-2">Déplacements</h3>
                <p class="text-sm text-muted">
                  Transport, hébergement, frais de route
                </p>
              </div>
            </UCard>

            <UCard>
              <div class="text-center">
                <div class="p-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <UIcon name="i-lucide-trophy" class="w-8 h-8 text-primary" />
                </div>
                <h3 class="font-semibold text-lg mb-2">Compétitions</h3>
                <p class="text-sm text-muted">
                  Frais d'engagement, licences
                </p>
              </div>
            </UCard>

            <UCard>
              <div class="text-center">
                <div class="p-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <UIcon name="i-lucide-graduation-cap" class="w-8 h-8 text-primary" />
                </div>
                <h3 class="font-semibold text-lg mb-2">Formation</h3>
                <p class="text-sm text-muted">
                  Stages, coaching, entraînements
                </p>
              </div>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Autres moyens de soutien -->
    <UPageSection id="other-ways" class="bg-blue-50/30 dark:bg-muted/30">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            Autres façons de nous soutenir
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            Votre soutien ne passe pas uniquement par les dons financiers.
            Voici d'autres manières de contribuer au projet.
          </p>

          <div class="grid md:grid-cols-2 gap-8">
            <UCard>
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-share-2" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">Partager notre projet</h3>
                </div>
              </template>
              <p class="text-muted mb-4">
                Parlez de nous autour de vous, sur les réseaux sociaux, dans vos clubs équestres.
                Plus nous sommes visibles, plus nous pouvons mobiliser de soutiens.
              </p>
              <div class="flex gap-2">
                <UButton
                  icon="i-lucide-facebook"
                  color="neutral"
                  variant="outline"
                  size="sm"
                  aria-label="Partager sur Facebook"
                />
                <UButton
                  icon="i-lucide-twitter"
                  color="neutral"
                  variant="outline"
                  size="sm"
                  aria-label="Partager sur Twitter"
                />
                <UButton
                  icon="i-lucide-linkedin"
                  color="neutral"
                  variant="outline"
                  size="sm"
                  aria-label="Partager sur LinkedIn"
                />
              </div>
            </UCard>

            <UCard>
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-handshake" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">Devenir partenaire</h3>
                </div>
              </template>
              <p class="text-muted mb-4">
                Vous êtes une entreprise, un club équestre, ou une organisation ?
                Nous recherchons des partenaires pour soutenir le projet sur le long terme.
              </p>
              <p class="text-sm text-muted italic">
                Pour toute demande de partenariat, contactez-nous directement.
              </p>
            </UCard>

            <UCard>
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-users" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">Suivre nos actualités</h3>
                </div>
              </template>
              <p class="text-muted">
                Restez informés de nos compétitions, résultats et actualités.
                Votre engagement et vos encouragements sont précieux pour Raphaël.
              </p>
            </UCard>

            <UCard>
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-message-circle" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">Encourager Raphaël</h3>
                </div>
              </template>
              <p class="text-muted">
                Un message de soutien, un encouragement lors des compétitions,
                une présence lors des événements : chaque geste compte.
              </p>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Remerciements -->
    <UPageSection id="thanks">
      <UContainer>
        <div class="max-w-3xl mx-auto text-center">
          <UIcon name="i-lucide-sparkles" class="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 class="text-4xl font-bold mb-6">
            Merci pour votre soutien
          </h2>
          <p class="text-xl text-muted leading-relaxed mb-8">
            Chaque contribution, quelle qu'elle soit, nous permet d'avancer et de poursuivre ce rêve sportif.
            Grâce à vous, Raphaël peut continuer à s'entraîner, à progresser et à représenter
            l'équitation française avec fierté.
          </p>
          <p class="text-lg font-semibold text-primary">
            Ensemble, faisons galoper ce projet vers l'excellence 🏇
          </p>
        </div>
      </UContainer>
    </UPageSection>

    <!-- CTA Final -->
    <UPageSection class="bg-amber-50/20 dark:bg-muted/30">
      <UPageCTA
        title="Prêt à nous rejoindre ?"
        description="Votre soutien fait toute la différence."
        :links="[{
          label: 'Faire un don maintenant',
          to: helloAssoUrl,
          target: '_blank',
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
