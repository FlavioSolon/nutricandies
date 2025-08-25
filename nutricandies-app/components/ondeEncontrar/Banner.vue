<script setup lang="ts">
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
        <Swiper :modules="[
            SwiperAutoplay,
            SwiperEffectCreative,
            SwiperNavigation,
            SwiperPagination,
        ]" :slides-per-view="1" :loop="true" :effect="'creative'" :navigation="true" :pagination="true" :speed="1000"
            :space-between="30" :autoplay="{
                delay: 8000,
                disableOnInteraction: false,
            }" :creative-effect="{
            prev: {
                shadow: false,
                translate: ['-20%', 0, -1],
              },
              next: {
                translate: ['100%', 0, 0],
            },
            }">
      <SwiperSlide v-for="(banner, index) in itemsBanners" :key="index">
                <img :src="banner.image_desktop" alt="banner" class="w-full md:h-auto" />
            </SwiperSlide>
        </Swiper>
    </div>
</template>
