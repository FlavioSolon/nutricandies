<script setup lang="ts">
import type { NavItem } from "@nuxt/content/dist/runtime/types";

// const navigation = inject<Ref<NavItem[]>>("navigation", ref([]));

const links = [
  {
    label: "HOME",
    to: "/",
  },
  {
    label: "IMPACTO",
    to: "/impacto",
  },
  {
    label: "PRODUTOS",
    to: "/product",
  },
  {
    label: "ONDE ENCONTRAR",
    to: "/onde-encontrar",
  },
  {
    label: "SOBRE NÓS",
    to: "/sobre",
  },
  {
    label: "NOTÍCIAS",
    to: "/noticias",
  },
  {
    label: "CONTATO",
    to: "/contact",
  },
];

const colorMode = useColorMode()
import logoLight from '@/assets/logos/logo.png';
import logoDark from '@/assets/logos/logo.png';
</script>

<template>
  <LayHeader :links="links" :ui="{ center: 'dark:text-white' }">
    <template #logo>
      <ULink to="/">
        <img
        :src="colorMode.value === 'dark' ?  logoDark : logoLight"
        :alt="colorMode.value === 'dark' ? 'Logo dark' : 'Logo light'"
        width="180"
        height="50"
        loading="lazy"
      />
      </ULink>
    </template>
    
    <template #right>
        <UColorModeButton class="text-white dark:text-sec hover:bg-white dark:hover:dark:bg-[#48489c]"/>
    </template>
  </LayHeader>
</template>
