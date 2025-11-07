<template>
  <footer class="bg-primary text-white mt-16">
    <div class="container mx-auto px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <!-- Locaties van De Sjaakies -->
        <div>
          <h3 class="font-bold text-lg mb-4">
            Locaties van De Sjaakies
          </h3>
          <ul class="space-y-2 text-gray-300">
            <li class="flex items-start gap-2">
              <span class="text-green-400">✓</span>
              <span>Groenlo - IJsclub Groenlo</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-green-400">✓</span>
              <span>Elburg - Elburger Sportplein</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-green-400">✓</span>
              <span>Deventer - Grote Kerkhof en verder</span>
            </li>
          </ul>
        </div>

        <!-- De Sjaakies in het nieuws -->
        <div>
          <h3 class="font-bold text-lg mb-4">
            De Sjaakies in het nieuws
          </h3>
          <ul class="space-y-2 text-gray-300">
            <li class="flex items-start gap-2">
              <span class="text-green-400">✓</span>
              <span>Omroep Gelderland - Sjaakies op de TV</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-green-400">✓</span>
              <span>De Stentor - Interview met oprichter</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-green-400">✓</span>
              <span>RTV Oost - Sportavond special</span>
            </li>
          </ul>
        </div>

        <!-- Hulp ons -->
        <div>
          <h3 class="font-bold text-lg mb-4">
            Hulp ons
          </h3>
          <p class="text-gray-300 mb-4">
            Word donateur van De Sjaakies! Voor maar €25 per jaar steun je ons belangrijke werk.
          </p>
          <button class="bg-yellow-300 hover:bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-medium transition">
            Ja ik doneer!
          </button>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© De Sjaakies - Design door Anna Nijhof</p>
        <div class="flex gap-6 mt-4 md:mt-0">
          <NuxtLink
            to="/cookieverklaring"
            class="hover:text-white transition"
          >Cookieverklaring</NuxtLink>
          <NuxtLink
            to="/privacyverklaring"
            class="hover:text-white transition"
          >Privacyverklaring</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
