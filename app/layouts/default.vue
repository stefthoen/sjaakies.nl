<template>
  <div class="min-h-screen flex flex-col">
    <MainHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <MainFooter />
  </div>
</template>
