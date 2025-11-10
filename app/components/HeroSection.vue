<script setup lang="ts">
defineProps<{
  compact?: boolean;
}>();
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="container mx-auto px-8 py-16">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Left: Image -->
        <div class="relative">
          <img
            src="/images/home-header.png"
            alt="De Sjaakies op fietsen"
            class="rounded-2xl shadow-2xl w-full object-cover"
          >
        </div>

        <!-- Right: Content -->
        <div class="bg-gradient-to-r from-[#FFEB8C] to-secondary rounded-2xl p-12 relative">
          <div :class="compact ? 'max-w-screen-sm' : ''">
            <h1 class="text-8xl font-bold mb-6">
              Ben jij de Sjaak?
            </h1>
            <p class="text-gray-800 text-lg mb-8 leading-relaxed">
              De Sjaakies brengen kinderen samen door sportieve en culturele
              activiteiten te organiseren. In combinatie met leuke activiteiten
              veiligheid en welzijn en en veel beweging van Westlandse kinderen
              te bevorderen. En vooral ook om Sjaak van der Ende levend te houden
              en te laten zien hoe hij leefde en waar hij voor stond.
            </p>
            <NuxtLink
              to="/meedoen"
              class="inline-block bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-medium transition"
            >
              Word de Sjaak! →
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Decorative circle element -->
    <div class="absolute -right-32 top-1/2 -translate-y-1/2 w-64 h-64 bg-primary rounded-full opacity-20 pointer-events-none hidden xl:block" />
  </section>
</template>
