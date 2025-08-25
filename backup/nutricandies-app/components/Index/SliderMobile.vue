<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/swiper-bundle.css'
import { defineProps } from 'vue';

defineProps({
    itemsBanners: {
        type: Array,
        required: true,
    },
});
</script>

<template>
  <div class="swiper-container mb-0">
    <Swiper
      :modules="[
        SwiperAutoplay,
        SwiperEffectCreative,
        SwiperNavigation,
        SwiperPagination
      ]"
      :slides-per-view="1"
      :loop="true"
      :effect="'creative'"
      :navigation="true"
      :pagination="true"
      :speed="1000"
      :space-between="0"
      :creative-effect="{
        prev: {
          shadow: false,
          translate: ['-20%', 0, -1],
        },
        next: {
          translate: ['100%', 0, 0],
        },
      }"
    >
      <!-- Renderização dinâmica dos slides -->
      <SwiperSlide v-for="(banner, index) in itemsBanners" :key="index">
        <img :src="banner.image_mobile" alt="banner" class="w-full" />
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<style scoped>
/* Aqui você pode adicionar estilos específicos para o componente mobile */
.swiper-container {
  width: 100%;
}
</style>
