<script setup>
useSeoMeta({
  title: 'Accueil | Au grand galop – Le Touze Raphaël',
  description: 'Soutenez Raphaël Le Touze, cavalier de compétition officielle. Ensemble, faisons avancer l\'excellence équestre française.',
  ogImage: '/img/img_2.png'
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <UPageHero
      title="Au grand galop"
      description="Soutenir l'excellence équestre française"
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
    >
      <template #headline>
        <UBadge
          label="Cavalier de compétition officielle"
          color="primary"
          variant="subtle"
          size="md"
        />
      </template>

      <div class="absolute inset-0 -z-10">
        <img
          src="/img/img_1.png"
          alt="Raphaël Le Touze en compétition"
          class="w-full h-full object-cover opacity-20 dark:opacity-10"
          style="object-position: center -175px"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
      </div>
    </UPageHero>

    <!-- Section Présentation -->
    <UPageSection
      id="about"
      class="bg-blue-50/30 dark:bg-muted/30"
    >
      <UContainer>
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="order-2 lg:order-1">
            <h2 class="text-4xl font-bold mb-6">
              Raphaël Le Touze
            </h2>
            <p class="text-lg text-muted mb-6 leading-relaxed">
              Cavalier passionné et engagé, Raphaël Le Touze participe régulièrement à des compétitions équestres officielles
              où il se distingue par sa technique, son engagement et sa relation privilégiée avec ses chevaux.
            </p>
            <p class="text-lg text-muted mb-8 leading-relaxed">
              Chaque compétition représente des mois d'entraînement intensif, une préparation minutieuse des chevaux,
              et un investissement considérable. C'est un projet sportif ambitieux qui nécessite le soutien de partenaires
              et de donateurs pour continuer à progresser et à représenter l'équitation française.
            </p>
            <UButton
              to="/projet"
              label="En savoir plus sur le projet"
              trailingIcon="i-lucide-arrow-right"
              size="lg"
              color="primary"
              variant="outline"
            />
          </div>
          <div class="order-1 lg:order-2">
            <img
              src="/img/img_3.png"
              alt="Raphaël avec son cheval"
              class="rounded-2xl shadow-2xl w-full aspect-[3/4] object-cover"
            />
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Valeurs -->
    <UPageSection
      id="values"
      title="Nos valeurs"
      description="L'équitation de haut niveau au service de l'excellence sportive"
      :features="[{
        icon: 'i-lucide-trophy',
        title: 'Performance',
        description: 'Viser l\'excellence dans chaque compétition, avec rigueur et détermination pour atteindre les plus hauts niveaux.'
      }, {
        icon: 'i-lucide-target',
        title: 'Engagement',
        description: 'Un investissement total, jour après jour, pour progresser et repousser ses limites dans la discipline équestre.'
      }, {
        icon: 'i-lucide-heart',
        title: 'Respect du cheval',
        description: 'Une relation basée sur la confiance, le bien-être animal et le respect profond de nos partenaires équins.'
      }, {
        icon: 'i-lucide-award',
        title: 'Excellence sportive',
        description: 'Représenter dignement l\'équitation française et promouvoir les valeurs du sport de haut niveau.'
      }]"
    />

    <!-- Section Pourquoi soutenir -->
    <UPageSection
      id="support"
      class="bg-amber-50/20 dark:bg-muted/30"
    >
      <UContainer>
        <div class="max-w-3xl mx-auto text-center mb-12">
          <h2 class="text-4xl font-bold mb-6">
            Pourquoi soutenir notre projet ?
          </h2>
          <p class="text-lg text-muted leading-relaxed">
            L'équitation de compétition implique des coûts importants : acquisition et entretien des chevaux,
            frais vétérinaires, déplacements vers les compétitions, entraînements spécialisés, matériel de qualité...
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mb-12">
          <UCard>
            <template #header>
              <div class="flex items-center gap-3">
                <div class="p-3 rounded-lg bg-primary/10">
                  <UIcon name="i-lucide-sparkles" class="w-6 h-6 text-primary" />
                </div>
                <h3 class="font-semibold text-lg">Les chevaux</h3>
              </div>
            </template>
            <p class="text-muted">
              Acquisition, pension, soins vétérinaires, maréchalerie et alimentation adaptée pour des athlètes d'exception.
            </p>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-3">
                <div class="p-3 rounded-lg bg-primary/10">
                  <UIcon name="i-lucide-map-pin" class="w-6 h-6 text-primary" />
                </div>
                <h3 class="font-semibold text-lg">Les déplacements</h3>
              </div>
            </template>
            <p class="text-muted">
              Transport des chevaux, hébergement, frais d'engagement aux compétitions nationales et régionales.
            </p>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-3">
                <div class="p-3 rounded-lg bg-primary/10">
                  <UIcon name="i-lucide-graduation-cap" class="w-6 h-6 text-primary" />
                </div>
                <h3 class="font-semibold text-lg">La formation</h3>
              </div>
            </template>
            <p class="text-muted">
              Entraînements avec des professionnels, stages de perfectionnement et préparation mentale du cavalier.
            </p>
          </UCard>
        </div>

        <div class="text-center">
          <p class="text-xl font-semibold mb-8">
            Votre soutien permet à Raphaël de poursuivre son rêve et de faire briller l'équitation française 🇫🇷
          </p>
        </div>
      </UContainer>
    </UPageSection>

    <!-- CTA Final -->
    <UPageSection>
      <UPageCTA
        title="Rejoignez l'aventure"
        description="Chaque contribution compte et nous permet de continuer à progresser. Ensemble, soutenons l'excellence équestre."
        :links="[{
          label: 'Faire un don',
          to: '/soutenir',
          icon: 'i-lucide-heart',
          size: 'xl',
          color: 'success'
        }, {
          label: 'En savoir plus',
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
