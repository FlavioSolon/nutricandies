<script setup lang="ts">
const colorMode = useColorMode()

const color = computed(() => colorMode.value === 'dark' ? '#5253ae' : 'white')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/logo_icone.png' },
    { rel: 'canonical', href: 'https://nutricandies.com/' } // Garantir que o link canônico esteja definido
  ],
  htmlAttrs: {
    lang: 'pt-BR'
  }
})

useSeoMeta({
  title: 'Nutricandies - Produtos Saudáveis e Sustentáveis',
  ogTitle: 'Nutricandies - Produtos Saudáveis e Sustentáveis',
  description: 'A Nutricandies transforma subprodutos em superalimentos, promovendo a sustentabilidade e economia regenerativa com produtos nutritivos e inclusivos.',
  keywords: 'Nutricandies, alimentos saudáveis, produtos inclusivos, superalimentos, sustentabilidade',
  ogUrl: 'https://nutricandies.com/',
  ogType: 'website',
  ogSiteName: 'Nutricandies',
  ogLocale: 'pt_BR',
  robots: 'index, follow',
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator />

    <NuxtLayout class="dark:bg-[#5253ae]">
      <NuxtPage />
    </NuxtLayout>

    <!-- <UNotifications /> -->
  </div>
</template>
