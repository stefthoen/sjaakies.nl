<template>
  <div>
    <h1>Nieuws Detail</h1>
    {{ slug }}
  </div>
</template>

<script setup lang="ts">
// Nieuws detail pagina
const route = useRoute();
const slug = route.params.slug;
</script>
