<template>
  <section class="bg-secondary py-20">
    <div class="container mx-auto px-8">
      <h2 class="text-4xl font-bold text-center mb-12">
        Laatste nieuws
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <!-- News Card 1 -->
        <article class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
          <img
            src="/images/news-thumbnail.png"
            alt="De Sjaakies ontvangen donatie tijdens Profronde Westland"
            class="w-full h-64 object-cover"
          />
          <div class="p-6">
            <h3 class="text-xl font-bold mb-3">
              De Sjaakies ontvangen donatie tijdens Profronde Westland
            </h3>
            <p class="text-gray-600 mb-4">
              Geweldig nieuws als je kinderen blij wilt maken! Vorig jaar tijdens de
              Profronde Westland is er een donatie gedaan aan de Sjaakies. Wij zijn
              trots om te kunnen vertellen dat...
            </p>
            <NuxtLink
              to="/nieuws/donatie-profronde-westland"
              class="text-primary font-medium hover:underline"
            >
              Lees meer →
            </NuxtLink>
          </div>
        </article>

        <!-- News Card 2 -->
        <article class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
          <img
            src="/images/news-thumbnail.png"
            alt="De Sjaakies ontvangen donatie tijdens Profronde Westland"
            class="w-full h-64 object-cover"
          />
          <div class="p-6">
            <h3 class="text-xl font-bold mb-3">
              De Sjaakies ontvangen donatie tijdens Profronde Westland
            </h3>
            <p class="text-gray-600 mb-4">
              Geweldig nieuws als je kinderen blij wilt maken! Vorig jaar tijdens de
              Profronde Westland is er een donatie gedaan aan de Sjaakies. Wij zijn
              trots om te kunnen vertellen dat...
            </p>
            <NuxtLink
              to="/nieuws/donatie-profronde-westland"
              class="text-primary font-medium hover:underline"
            >
              Lees meer →
            </NuxtLink>
          </div>
        </article>
      </div>

      <div class="text-center mt-12">
        <NuxtLink
          to="/nieuws"
          class="inline-block bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-medium transition"
        >
          Lees alle nieuwsberichten
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
