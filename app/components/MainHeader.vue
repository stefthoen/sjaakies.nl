<template>
  <header class="bg-white">
    <nav class="container mx-auto flex items-center justify-between px-8 py-4">
      <!-- Logo -->
      <NuxtLink
        to="/"
        class="flex items-center"
      >
        <div class="w-12 h-12 bg-yellow-300 rounded-lg flex items-center justify-center text-2xl font-bold">
          🚴
        </div>
      </NuxtLink>

      <!-- Navigation Links -->
      <div class="flex gap-8 text-gray-800 font-medium">
        <NuxtLink
          to="/nieuws"
          class="hover:text-blue-600 transition"
        >Nieuws</NuxtLink>
        <NuxtLink
          to="/over-ons"
          class="hover:text-blue-600 transition"
        >Over ons</NuxtLink>
        <NuxtLink
          to="/meedoen"
          class="hover:text-blue-600 transition"
        >Meedoen</NuxtLink>
        <NuxtLink
          to="/contact"
          class="hover:text-blue-600 transition"
        >Contact</NuxtLink>
      </div>

      <!-- Right Side: Donate Button & Login -->
      <div class="flex items-center gap-4">
        <button class="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-full font-medium transition">
          Doneer(t)
        </button>
        <NuxtLink
          to="/inloggen"
          class="text-gray-800 hover:text-blue-600 transition flex items-center gap-1"
        >
          <span>👤</span>
          <span>Inloggen</span>
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
