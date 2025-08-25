<script setup lang="ts">

const version = 'Beta: 0.1.3'
const links = [{
  label: 'Links',
  children: [{
    label: 'Impacto',
    to: '/impacto',
  }, {
    label: 'Fale conosco',
    to: '/Contact',
  },{
    label: 'Notícias',
    to: '/noticias',
  },{
    label: 'Sobre nós',
    to: '/sobre',
  }],
}, {
  label: 'Endereço Matriz',
  children: [
    {
    label: 'Rua C-01, Q 01, L 05.S\N, Serra Dourada, Goianira-GO, CEP: 75371-66',
    to: 'https://maps.app.goo.gl/NVDa4yVKqvNXtpG29',
    external: true,
    target: '_blank'
  }]
},
{
  label: 'Redes Sociais',
  children: [
    {
      label: 'Facebook',
      to: 'https://www.facebook.com/nutricandies',
      icon: 'facebook',
      external: true,
      target: '_blank'
    },
    {
      label: 'Instagram',
      to: 'https://www.instagram.com/nutricandies',
      icon: 'instagram',
      external: true,
      target: '_blank'
    },
    {
      label: 'WhatsApp',
      to: 'https://wa.me/5562999999999',
      icon: 'whatsapp',
      external: true,
      target: '_blank'
    },
  ],
},
{
  label: 'NUTRICANDIES',
  children: [
    {
      label: 'CNPJ: 27.287.224/0001-82',
      icon: 'phone',
      external: false,
    },
    {
      label: 'Troca e devolução',
      icon: 'phone',
      external: false,
    },
    {
      label: 'Política de Privacidade',
      icon: 'phone',
      external: false,
    },
    {
      label: 'Política de Frete',
      icon: 'phone',
      external: false,
    },
    {
      label: 'Termos de serviço',
      icon: 'phone',
      external: false,
    },
    {
      label: 'Política de reembolso',
      icon: 'phone',
      external: false,
    },
  ]
}];
</script>

<template>
  <UFooter>
    <template #top>
      <UFooterColumns :links="links"
        :ui="{ wrapper: 'xl:grid xl:grid-cols-2 xl:gap-8' }"
      />
    </template>

    <template #left>
      <p class="text-gray-500 dark:text-gray-400 text-sm">
        Copyright © 2020-{{ new Date().getFullYear() }}. Nutricandies - Todos
        os direitos reservados.
      </p>
    </template>

    <template #right>
        <p class="text-gray-500 dark:text-gray-400 text-sm">
         Desenvolvido com <b>❤️.</b>
        </p>
    </template>
  </UFooter>
</template>
