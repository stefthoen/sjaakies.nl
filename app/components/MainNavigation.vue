<script setup lang="ts">
const NavLink = defineComponent({
  props: {
    to: {
      type: String,
      required: true,
    },
  },
  setup(props, { slots }) {
    return () => h(
      resolveComponent("NuxtLink"),
      {
        to: props.to,
        class: "hover:text-primary transition py-6 px-3 text-lg",
      },
      slots.default,
    );
  },
});
</script>

<template>
  <nav class="flex items-center justify-end w-full">
    <!-- Navigation Links -->
    <div class="flex gap-8 text-gray-800 font-medium">
      <NavLink to="/nieuws">
        Nieuws
      </NavLink>
      <NavLink to="/over-ons">
        Over ons
      </NavLink>
      <NavLink to="/meedoen">
        Meedoen
      </NavLink>
      <NavLink to="/contact">
        Contact
      </NavLink>
    </div>
  </nav>
</template>
