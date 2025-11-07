<template>
  <section class="bg-white py-20">
    <div class="container mx-auto px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <!-- Left: Text content -->
        <div>
          <h2 class="text-4xl font-bold mb-6">
            Eerbetoon aan<br />Sjaak van der Ende
          </h2>
          <div class="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Sjaak van der Ende is in 2017 op 38-jarige leeftijd plotseling overleden.
              Sjaak was een bevlogen mens. Hij was erg actief in het verenigingsleven,
              vooral met kinderen en jongeren.
            </p>
            <p>
              Vanwege de liefde voor sport en een ontzettende energie stak hij/je daar veel
              energie, tijd en liefde in. Sjaak was een ontzettend grote inspiratiebron bij de
              verenigingen waar hij lid was. Door middel van het organiseren van activiteiten
              voor met name kinderen wilde hij iets terug doen voor zijn omgeving. De Sjaakies
              zijn er dan ook gekomen om, in zijn geest, activiteiten voor kinderen te
              organiseren en zijn nagedachtenis te eren.
            </p>
            <p>
              Voor de nabestaanden (vrouw, kinderen en familie) is deze stichting de
              manier om Sjaak levend te houden. Daarnaast is het in het bijzonder voor
              zijn kinderen, sportieve en educatieve. Want kinderen maken en dat wereld
              mooier voor iedereen, nu maar ook in de toekomst. Sjaak zou er trots op
              zijn geweest, het paste helemaal bij zijn persoon, en dat willen we het
              liefst met jullie delen.
            </p>
          </div>
          <NuxtLink
            to="/over-ons"
            class="inline-block mt-8 bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-medium transition"
          >
            Lees meer over De Sjaakies
          </NuxtLink>
        </div>

        <!-- Right: Images -->
        <div class="space-y-6">
          <img
            src="/images/home-tribute-1.png"
            alt="De Sjaakies groep activiteit"
            class="rounded-2xl shadow-lg w-full object-cover"
          />
          <img
            src="/images/home-tribute-2.png"
            alt="Kinderen bij De Sjaakies"
            class="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </div>

    <!-- Decorative circle element -->
    <div class="absolute -left-32 top-1/4 w-64 h-64 bg-secondary rounded-full opacity-30 pointer-events-none hidden xl:block"></div>
  </section>
</template>
