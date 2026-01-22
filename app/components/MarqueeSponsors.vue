<script setup lang="ts">
interface Sponsor {
  name: string
  type?: string
}

defineProps<{
  sponsors: Sponsor[]
  speed?: number
  reverse?: boolean
}>()
</script>

<template>
  <div class="marquee-container overflow-hidden py-6 bg-gradient-to-r from-primary/5 via-amber-50/50 to-primary/5 dark:from-primary/10 dark:via-muted/20 dark:to-primary/10">
    <div
      class="marquee-content flex gap-12 whitespace-nowrap"
      :class="{ 'marquee-reverse': reverse }"
      :style="{ '--speed': `${speed || 30}s` }"
    >
      <!-- Double le contenu pour un défilement infini fluide -->
      <template v-for="i in 2" :key="i">
        <div
          v-for="(sponsor, index) in sponsors"
          :key="`${i}-${index}`"
          class="flex items-center gap-3 px-6 py-3 bg-background/80 backdrop-blur-sm rounded-full border border-primary/10 shadow-sm"
        >
          <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span class="text-lg font-bold text-primary">{{ sponsor.name.charAt(0) }}</span>
          </div>
          <div class="flex flex-col">
            <span class="font-semibold text-sm">{{ sponsor.name }}</span>
            <span v-if="sponsor.type" class="text-xs text-muted">{{ sponsor.type }}</span>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.marquee-container {
  mask-image: linear-gradient(
    to right,
    transparent,
    black 10%,
    black 90%,
    transparent
  );
}

.marquee-content {
  animation: marquee var(--speed) linear infinite;
  width: max-content;
}

.marquee-reverse {
  animation-direction: reverse;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Pause on hover */
.marquee-container:hover .marquee-content {
  animation-play-state: paused;
}
</style>
