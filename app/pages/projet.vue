<script setup>
useSeoMeta({
  title: 'Le Projet | Au grand galop – Le Touze Raphaël',
  description: 'Découvrez le projet sportif de Raphaël Le Touze, cavalier de compétition, ses objectifs et son parcours dans l\'équitation de haut niveau.',
  ogImage: '/img/img_2.png'
})
</script>

<template>
  <div>
    <!-- Hero -->
    <UPageHero
      title="Le Projet"
      description="Un parcours sportif ambitieux au service de l'excellence équestre"
    >
      <template #headline>
        <UBadge
          label="Équitation de compétition"
          color="primary"
          variant="subtle"
          size="md"
        />
      </template>
    </UPageHero>

    <!-- Section Mission -->
    <UPageSection id="mission">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            Notre Mission
          </h2>
          <p class="text-xl text-muted leading-relaxed text-center mb-12">
            L'association <strong>Au grand galop – Le Touze Raphaël</strong> a pour mission de soutenir
            et de développer l'activité sportive équestre de Raphaël Le Touze, cavalier engagé
            en compétitions officielles.
          </p>

          <div class="grid md:grid-cols-2 gap-8">
            <UCard>
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-target" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">Vision</h3>
                </div>
              </template>
              <p class="text-muted leading-relaxed">
                Faire rayonner l'équitation française en participant aux compétitions de haut niveau,
                tout en valorisant le respect du cheval et l'excellence sportive.
              </p>
            </UCard>

            <UCard>
              <template #header>
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-flag" class="w-8 h-8 text-primary" />
                  <h3 class="text-xl font-semibold">Objectifs</h3>
                </div>
              </template>
              <p class="text-muted leading-relaxed">
                Participer aux championnats régionaux et nationaux, progresser techniquement,
                et construire une carrière sportive durable grâce au soutien de la communauté.
              </p>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Parcours avec photo -->
    <UPageSection id="parcours" class="bg-blue-50/30 dark:bg-muted/30">
      <UContainer>
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/img/img_2.png"
              alt="Raphaël Le Touze avec ses récompenses"
              class="rounded-2xl shadow-2xl w-full aspect-[3/4] object-cover"
            />
          </div>
          <div>
            <h2 class="text-4xl font-bold mb-6">
              Raphaël Le Touze
            </h2>
            <p class="text-lg text-muted mb-6 leading-relaxed">
              Cavalier depuis son plus jeune âge, Raphaël a développé une passion profonde pour l'équitation
              et une relation privilégiée avec ses chevaux. Son parcours est marqué par une progression constante
              et une détermination sans faille.
            </p>
            <p class="text-lg text-muted mb-8 leading-relaxed">
              Régulièrement récompensé en compétitions officielles, Raphaël allie technique, sensibilité
              et respect du cheval pour atteindre l'excellence sportive. Chaque compétition est le fruit
              d'un travail acharné et d'une préparation rigoureuse.
            </p>

            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-lg bg-primary/10 mt-1">
                  <UIcon name="i-lucide-award" class="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 class="font-semibold mb-1">Palmarès</h4>
                  <p class="text-muted text-sm">Multiples podiums en compétitions régionales et nationales</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="p-2 rounded-lg bg-primary/10 mt-1">
                  <UIcon name="i-lucide-calendar" class="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 class="font-semibold mb-1">Engagement</h4>
                  <p class="text-muted text-sm">Participation régulière aux circuits de compétition officiels</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="p-2 rounded-lg bg-primary/10 mt-1">
                  <UIcon name="i-lucide-trending-up" class="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 class="font-semibold mb-1">Progression</h4>
                  <p class="text-muted text-sm">Évolution constante vers des niveaux de compétition plus élevés</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Besoins financiers -->
    <UPageSection id="budget">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            Les Enjeux Financiers
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            L'équitation de compétition représente un investissement conséquent.
            La transparence sur les besoins est essentielle pour notre association.
          </p>

          <div class="grid md:grid-cols-2 gap-6 mb-12">
            <UCard>
              <template #header>
                <h3 class="font-semibold text-lg">Coûts récurrents</h3>
              </template>
              <ul class="space-y-3 text-muted">
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Pension et soins des chevaux</span>
                </li>
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Frais vétérinaires et maréchalerie</span>
                </li>
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Alimentation et compléments</span>
                </li>
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Entraînements et coaching</span>
                </li>
              </ul>
            </UCard>

            <UCard>
              <template #header>
                <h3 class="font-semibold text-lg">Coûts ponctuels</h3>
              </template>
              <ul class="space-y-3 text-muted">
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Frais d'engagement aux compétitions</span>
                </li>
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Transport des chevaux (van, essence)</span>
                </li>
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Hébergement lors des déplacements</span>
                </li>
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check" class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Matériel et équipements de compétition</span>
                </li>
              </ul>
            </UCard>
          </div>

          <UAlert
            icon="i-lucide-info"
            color="primary"
            variant="subtle"
            title="Transparence totale"
            description="Chaque don reçu est utilisé exclusivement pour le développement du projet sportif de Raphaël. Nous nous engageons à une gestion rigoureuse et transparente des fonds."
          />
        </div>
      </UContainer>
    </UPageSection>

    <!-- Section Objectifs 2025 -->
    <UPageSection id="objectives" class="bg-amber-50/20 dark:bg-muted/30">
      <UContainer>
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold mb-6 text-center">
            Objectifs 2025
          </h2>
          <p class="text-lg text-muted leading-relaxed text-center mb-12">
            Des ambitions claires pour continuer à progresser et à représenter l'équitation française.
          </p>

          <div class="space-y-6">
            <UCard>
              <div class="flex items-start gap-4">
                <div class="p-3 rounded-lg bg-primary/10 shrink-0">
                  <UIcon name="i-lucide-trophy" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-2">Compétitions</h3>
                  <p class="text-muted">
                    Participer à au moins 10 compétitions officielles sur le circuit régional et national,
                    avec pour objectif de décrocher des places sur le podium.
                  </p>
                </div>
              </div>
            </UCard>

            <UCard>
              <div class="flex items-start gap-4">
                <div class="p-3 rounded-lg bg-primary/10 shrink-0">
                  <UIcon name="i-lucide-graduation-cap" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-2">Formation</h3>
                  <p class="text-muted">
                    Suivre des stages de perfectionnement avec des cavaliers professionnels
                    pour améliorer la technique et la préparation mentale.
                  </p>
                </div>
              </div>
            </UCard>

            <UCard>
              <div class="flex items-start gap-4">
                <div class="p-3 rounded-lg bg-primary/10 shrink-0">
                  <UIcon name="i-lucide-users" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 class="font-semibold text-lg mb-2">Communauté</h3>
                  <p class="text-muted">
                    Développer une communauté de supporters et de partenaires engagés
                    pour soutenir durablement le projet sportif.
                  </p>
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </UContainer>
    </UPageSection>

    <!-- CTA -->
    <UPageSection>
      <UPageCTA
        title="Soutenez ce projet ambitieux"
        description="Votre contribution permet à Raphaël de poursuivre son rêve et de représenter l'équitation française avec fierté."
        :links="[{
          label: 'Faire un don',
          to: '/soutenir',
          icon: 'i-lucide-heart',
          size: 'xl',
          color: 'success'
        }, {
          label: 'Retour à l\'accueil',
          to: '/',
          trailingIcon: 'i-lucide-arrow-right',
          size: 'xl',
          color: 'neutral',
          variant: 'outline'
        }]"
      />
    </UPageSection>
  </div>
</template>
