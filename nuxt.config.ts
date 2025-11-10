// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "@nuxt/fonts", "@nuxt/image", "@nuxtjs/tailwindcss"],
  devtools: { enabled: true },
  compatibilityDate: "2025-07-15",
  css: ["@/assets/css/main.css"],
  fonts: {
    families: [
      { name: "Average Sans", provider: "google" },
      { name: "Fraunces", provider: "google" },
    ],
  },
  eslint: {
    config: {
      stylistic: {
        semi: true,
        quotes: "double",
        commaDangle: "always-multiline",
      },
    },
  },
});
