<script setup>
import { ref, onMounted } from "vue";
import { micromark } from 'micromark';

const loading = ref(false);
const error = ref(null);
const receitas = ref([]);


onMounted(async () => {
  loading.value = true;
  try {
    const response = await fetch("https://api.nutricandies.com/api/product/recipe");
    const dados = await response.json();
    receitas.value = dados;
  } catch (err) {
    error.value = err;
  } finally {
    loading.value = false;
  }
});

const settingsReceitas = {
  breakpoints: {
    320: {
      itemsToShow: 1,
      snapAlign: "center",
    },
    700: {
      itemsToShow: 2,
      snapAlign: "center",
    },
    1024: {
      itemsToShow: 3,
      snapAlign: "center",
    },
    1280: {
      itemsToShow: 4.5,
      snapAlign: "center",
    },
  },
};

const isOpen = ref(false);
const receitaSelected = ref(null); // Inicialize como null ou um valor padrão

const abreReceita = (receita) => {
  isOpen.value = true;
  receitaSelected.value = receita;
};

// const isModalOpen = ref(false)

import Produtos from '@/components/Product/Produtos.vue'
import CriacaoParceiros from '@/components/Product/CriacaoParceiros.vue'
import OpniaoEspecialista from '@/components/Product/OpEspecialista.vue'
</script>

<template>
  <div>
    <Produtos />
  </div>

  <!-- Receitas-->
  <section>
    <div class="bg-primaria dark:bg-[#5253ae] w-full py-2 sm:py-16 mb-16 sm:mb-20">
      <h2
        class="text-white text-center text-2xl mt-5 sm:mt-0 md:text-4xl lg:text-5xl font-bold tracking-tight dark:text-white">
        Receitas
      </h2>
      <!-- <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10"> -->
      <Carousel class="mt-10 py-6" :wrap-around="false" v-bind="settingsReceitas"
        :breakpoints="settingsReceitas.breakpoints">
        <Slide v-for="receita in receitas['data']" :key="slide">
          <div class="carousel__item max-sm:max-w-sm max-sm:mx-auto md:max-w-md md:mx-4">
            <div @click="abreReceita(receita)"
              class="bg-white dark:bg-[#48489c] rounded shadow-lg p-6 transition-all duration-500 hover:cursor-pointer">
              <div class="flex items-center space-x-6">
                <!-- Avatar -->
                <img :src="receita.photo" :alt="receita.name" class="w-32 h-32 object-cover rounded-full" />
                <!-- Informações -->
                <div>
                  <h3 class="text-xl font-bold text-primaria dark:text-white mb-2">
                    {{ receita.name }}
                  </h3>
                  <p class="text-gray-700 dark:text-gray-300 mb-4">
                    {{ receita.prep_time }} minutos - preparo
                  </p>
                  <div class="flex items-center gap-2 mb-4">
                    <div v-for="i in receita.stars" :key="i">
                      <svg class="w-5 h-5 text-amber-500" viewBox="0 0 18 17" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M8.10326 1.31699C8.47008 0.57374 9.52992 0.57374 9.89674 1.31699L11.7063 4.98347C11.8519 5.27862 12.1335 5.48319 12.4592 5.53051L16.5054 6.11846C17.3256 6.23765 17.6531 7.24562 17.0596 7.82416L14.1318 10.6781C13.8961 10.9079 13.7885 11.2389 13.8442 11.5632L14.5353 15.5931C14.6754 16.41 13.818 17.033 13.0844 16.6473L9.46534 14.7446C9.17402 14.5915 8.82598 14.5915 8.53466 14.7446L4.91562 16.6473C4.18199 17.033 3.32456 16.41 3.46467 15.5931L4.15585 11.5632C4.21148 11.2389 4.10393 10.9079 3.86825 10.6781L0.940384 7.82416C0.346867 7.24562 0.674378 6.23765 1.4946 6.11846L5.54081 5.53051C5.86652 5.48319 6.14808 5.27862 6.29374 4.98347L8.10326 1.31699Z"
                          fill="currentColor"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Slide>
        <template #addons>
          <Navigation id="navegacao" />
        </template>
      </Carousel>
    </div>
  </section>
  <div>
    <UModal v-model="isOpen">
      <div class="p-4">
        <div class="flex items-center justify-end">
          <UButton color="gray" variant="ghost" icon="i-heroicons-x-mark-20-solid" class="-my-1"
            @click="isOpen = false" />
        </div>
        <div v-html="micromark(receitaSelected.recipe)"></div>
        <UDivider class="py-2" />
        <div v-html="micromark(receitaSelected.preparation)"></div>
      </div>
    </UModal>
  </div>

  <!-- Criações dos nossos parceiros -->
  <section>
    <div class="container mx-auto py-4 sm:py-16 mt-0 sm:mt-10 mb-16 sm:mb-10">
      <h2 class="text-primaria text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight dark:text-white">
        Criações dos nossos parceiros
      </h2>
    </div>
    <UContainer>
      <CriacaoParceiros />
    </UContainer>
  </section>

  <!-- Opinião de Espercialista -->
  <section>
    <div class="container mx-auto py-4 sm:py-16 mt-0 sm:mt-5 mb-16 sm:mb-20">
      <h2 class="text-primaria text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight dark:text-white">
        Opinião de Espercialista
      </h2>
      <OpniaoEspecialista />
    </div>
  </section>
</template>

<style scoped>
.carousel {
  --vc-nav-background: rgba(0, 0, 0, 0.3);
  --vc-nav-color: white;
  --vc-nav-color-hover: #e5e5e5;
  --vc-nav-border-radius: 50%;
  --vc-nav-width: 40px;
  --vc-nav-height: 40px;
}

.carousel {
  --vc-pgn-background-color: white;
  --vc-pgn-active-color: #ffcc00;
  --vc-pgn-border-radius: 5px;
  --vc-pgn-height: 5px;
  --vc-pgn-width: 5px;
}
</style>