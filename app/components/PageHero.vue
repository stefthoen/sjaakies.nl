<script setup lang="ts">
interface Props {
  image: string
  imageAlt?: string
  title: string
  description?: string
  buttonText?: string
  buttonLink?: string
  compact?: boolean
}

const props = defineProps<Props>()
</script>

<template>
  <section class="relative overflow-hidden bg-white">
    <div class="container mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-1">
        <!-- Left: Image (4 cols = 33%) -->
        <div class="relative lg:col-span-4 h-[400px] lg:h-[700px]">
          <img
            :src="props.image"
            :alt="props.imageAlt || props.title"
            class="rounded-[2vw] w-full h-full object-cover"
          >
        </div>

        <!-- Right: Yellow content area with navigation (8 cols = 67%) -->
        <div class="bg-gradient-to-r from-[#FFEB8C] to-secondary rounded-[2vw] p-8 lg:p-12 relative lg:col-span-8 h-[600px] lg:h-[700px] flex flex-col">
          <!-- Navigation at top -->
          <div class="mb-8 lg:mb-12">
            <MainNavigation />
          </div>

          <!-- Content -->
          <div class="flex-grow flex flex-col justify-center" :class="props.compact ? 'max-w-3xl' : ''">
            <h1 class="text-8xl font-heading font-bold tracking-[-0.03em] mb-6">
              {{ props.title }}
            </h1>

            <p
              v-if="props.description"
              class="text-gray-800 text-lg mb-8 leading-relaxed"
            >
              {{ props.description }}
            </p>

            <NuxtLink
              v-if="props.buttonText && props.buttonLink"
              :to="props.buttonLink"
              class="inline-block bg-primary hover:bg-primary/90 outline outline-2 outline-dashed outline-primary outline-offset-1 text-xl text-white px-8 py-3 rounded-full font-heading font-medium transition w-fit"
            >
              {{ props.buttonText }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
