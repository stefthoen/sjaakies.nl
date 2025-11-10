<template>
  <nav class="flex items-center justify-end w-full">
    <!-- Navigation Links -->
    <div class="flex gap-8 text-gray-800 font-medium">
      <NuxtLink
        to="/nieuws"
        class="hover:text-primary transition"
      >
        Nieuws
      </NuxtLink>
      <NuxtLink
        to="/over-ons"
        class="hover:text-primary transition"
      >
        Over ons
      </NuxtLink>
      <NuxtLink
        to="/meedoen"
        class="hover:text-primary transition"
      >
        Meedoen
      </NuxtLink>
      <NuxtLink
        to="/contact"
        class="hover:text-primary transition"
      >
        Contact
      </NuxtLink>
      <NuxtLink
        to="/inloggen"
        class="text-gray-800 hover:text-primary transition flex items-center gap-1"
      >
        <span>👤</span>
        <span>Inloggen</span>
      </NuxtLink>
    </div>
  </nav>
</template>
