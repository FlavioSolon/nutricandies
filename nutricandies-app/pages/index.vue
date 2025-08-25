<script setup lang="ts">
import { _right } from "#tailwind-config/theme/backgroundPosition";
const { data: page } = await useAsyncData("index", () => queryContent("/home").findOne());
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Pagina Não Encontrada!",
    fatal: true,
  });
}
import { ref, onMounted, onUnmounted } from "vue";

const banners = ref(null);
const products = ref(null);
const productFeatures = ref(null);
const inovacao = ref(null);
const awards = ref(null);
const partners = ref(null);

const fetchDataBanners = async () => {
  const response = await fetch("https://api.nutricandies.com/api/home/slide");
  const retb = await response.json();
  banners.value = retb["data"];
};
const fetchDataProducts = async () => {
  const response = await fetch("https://api.nutricandies.com/api/home/product");
  const retp = await response.json();
  products.value = retp["data"];
};
const fetchDataProductFeatures = async () => {
  const response = await fetch("https://api.nutricandies.com/api/home/product-feature");
  productFeatures.value = await response.json();
};
const fetchDataInovacao = async () => {
  const response = await fetch("https://api.nutricandies.com/api/home/inovation");
  inovacao.value = await response.json();
};
const fetchDataAwards = async () => {
  const response = await fetch("https://api.nutricandies.com/api/home/award");
  awards.value = await response.json();
};
const fetchDataPartners = async () => {
  const response = await fetch("https://api.nutricandies.com/api/home/partner");
  partners.value = await response.json();
};

onMounted(() => {
  fetchDataBanners();
  fetchDataProducts();
  fetchDataProductFeatures();
  fetchDataInovacao();
  fetchDataAwards();
  fetchDataPartners();
});
// Api -----------------------------------------

const isMobile = ref(false);
const handleResize = () => {
  isMobile.value = window.innerWidth <= 500;
};

onMounted(() => {
  handleResize();
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  window.removeEventListener("resize", handleResize);
});

// carousel logos -------------------------------
import "vue3-carousel/dist/carousel.css";
import { Carousel, Slide } from "vue3-carousel";

const settings = {
  breakpoints: {
    320: {
      itemsToShow: 2.5,
      snapAlign: "center",
    },
    700: {
      itemsToShow: 4.5,
      snapAlign: "center",
    },
    1024: {
      itemsToShow: 8.5,
      snapAlign: "center",
    },
  },
};
</script>
<template>
  <template v-if="banners">
    <component v-if="isMobile">
      <IndexSliderMobile :itemsBanners="banners" />
    </component>
    <component v-else>
      <IndexSliderIndex :itemsBanners="banners" />
    </component>
  </template>

  <template v-if="products">
    <div class="bg-primaria dark:bg-[#5253ae] py-4 sm:py-16 mb-16 sm:mb-18">
      <UContainer>
        <div class="flex flex-col items-center justify-center">
          <h2 class="text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white dark:text-white">
            Nossos Produtos
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
          <div v-for="(product, index) in products" :key="index">
            <IndexCardComponent :nome="product.name" :image="product.image" :highlight="true" :button="{
              label: 'Saiba Mais',
              to: '/product',
            }" align="bottom" />
          </div>
        </div>
      </UContainer>
    </div>
  </template>

  <template v-if="productFeatures">
    <ULandingSection :title="productFeatures['data'][0].title" :description="productFeatures['data'][0].subtitle" :ui="{
      title: 'text-primaria',
      description: 'text-gray-900 dark:text-white',
    }">
      <UPageGrid>
        <IndexLandingCard :imageIcon="productFeatures['data'][0].card_icon1"
          :title="productFeatures['data'][0].card_title1" :description="productFeatures['data'][0].card_description1" />
        <IndexLandingCard :imageIcon="productFeatures['data'][0].card_icon2"
          :title="productFeatures['data'][0].card_title2" :description="productFeatures['data'][0].card_description2" />
        <IndexLandingCard :imageIcon="productFeatures['data'][0].card_icon3"
          :title="productFeatures['data'][0].card_title3" :description="productFeatures['data'][0].card_description3" />
      </UPageGrid>
    </ULandingSection>
  </template>

  <template v-if="inovacao">
    <section class="py-10 px-4 bg-primaria dark:bg-[#48489c]">
      <div class="flex flex-col items-center justify-center">
        <h2
          class="text-center p-4 text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white dark:text-white">
          {{ inovacao["data"][0].title }}
        </h2>
        <p class="text-center text-lg md:text-xl lg:text-2xl font-semibold text-gray-200 dark:text-white">
          {{ inovacao["data"][0].subtitle }}
        </p>
      </div>
      <div class="container mx-auto mt-5">
        <div class="grid gap-8 md:grid-cols-3 grid-cols-1 border-2 border-sec rounded-lg">

          <div class="p-6 flex flex-col items-center text-center">
            <img :src="inovacao['data'][0].card_icon1" alt="Ícone 1"
              class="w-32 h-32 mb-4 hover:scale-110 transition-transform" />
            <h3 class="text-sec text-xl font-semibold mb-2">
              {{ inovacao["data"][0].card_title1 }}
            </h3>
            <p class="text-gray-200">
              {{ inovacao["data"][0].card_description1 }}
            </p>
          </div>

          <div class="p-6 flex flex-col items-center text-center">
            <img :src="inovacao['data'][0].card_icon2" alt="Ícone 2"
              class="w-28 h-28 mb-4 hover:scale-110 transition-transform" />
            <h3 class="text-sec text-xl font-semibold mb-2">
              {{ inovacao["data"][0].card_title2 }}
            </h3>
            <p class="text-gray-200">
              {{ inovacao["data"][0].card_description2 }}
            </p>
          </div>

          <div class="p-6 flex flex-col items-center text-center">
            <img :src="inovacao['data'][0].card_icon3" alt="Ícone 3"
              class="w-28 h-28 mb-4 hover:scale-110 transition-transform" />
            <h3 class="text-sec text-xl font-semibold mb-2">
              {{ inovacao["data"][0].card_title3 }}
            </h3>
            <p class="text-gray-200">
              {{ inovacao["data"][0].card_description3 }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </template>

  <template v-if="awards">
    <div class="container mx-auto py-4 sm:py-16 mt-0 sm:mt-10 mb-16 sm:mb-20">
      <h2 class="text-primaria text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight dark:text-white">
        Premiações
      </h2>
      <div v-if="awards['data'].length <= 3" class="grid grid-cols-3 md:grid-cols-3 gap-4 mt-10">
        <div class="card-primiacao" v-for="(premio, index) in awards['data']" :key="index">
          <div class="premiacao-image">
            <img :src="premio.image" :alt="premio.name"
              class="w-28 sm:w-56 h-auto mx-auto rounded-full border-2 bg-primaria dark:border-gray-800" />
          </div>
        </div>
      </div>
      <UCarousel v-else v-slot="{ item }" :items="awards['data']" :ui="{
        item: 'basis-full md:basis-1/2 lg:basis-1/3',
        indicators: { active: 'bg-primaria dark:bg-white' },
      }" :prev-button="{ color: 'gray' }" :next-button="{ color: 'gray' }" indicators
        class="rounded-lg overflow-hidden" arrows>
        <div class="text-center mx-auto group mb-6">
          <img :src="item.image"
            class="w-28 sm:w-56 h-auto mx-auto rounded-full border-2 bg-primaria dark:border-gray-800"
            draggable="false">
        </div>
      </UCarousel>
    </div>
  </template>

  <IndexDepoimentos />

  <template v-if="partners">
    <div class="py-4 sm:py-16 mt-0 sm:mt-10 mb-16 sm:mb-20 dark:bg-[#48489c]">
      <h2 class="text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-primaria dark:text-white">
        Parceiros
      </h2>
      <Carousel class="parceiros w-full mt-5 md:mt-10 bg-primaria dark:bg-[#48489c] h-full" v-bind="settings"
        :breakpoints="settings.breakpoints" :wrap-around="true" :transition="2000" :autoplay="50">
        <Slide class="mt-5 mb-3" v-for="(instituicao, index) in partners['data']" :key="index">
          <a :href="instituicao.link" target="_blank">
            <div class="card-instituicao">
              <div class="body-instituicao">
                <div>
                  <div class="instituicao-image">
                    <div class="absolute inset-0 dark:bg-white/30 bg-none"></div>
                    <img :src="instituicao.logo" alt="logo-ies"
                      class="w-32 h-32 mx-auto dark:border-gray-800 relative z-10" />
                  </div>
                </div>
              </div>
            </div>
          </a>
        </Slide>
      </Carousel>
    </div>
  </template>

  <div class="py-10 px-4 bg-white dark:bg-[#48489c]">
    <h1 class="text-3xl font-bold mb-4 text-center text-gray-900 dark:text-white">
      Bem-vindo ao portal de notícias
    </h1>
    <FeaturedNews />
  </div>
</template>
