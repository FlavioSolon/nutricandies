<template>
  <template v-if="req">
    <ImpactoModal :isOpen="isModalOpen" :data="req" @update:isOpen="isModalOpen = $event" />
    <section v-if="!somFloresta" class="relative w-full h-auto">
      <img :src="req.background_image" alt="banner" class="w-full h-auto" />

      <div class="absolute bottom-0 right-0 mb-4 mr-4">
        <button @click="somFloresta = true"
          class="bg-primaria dark:bg-[#48489c] text-white p-2 md:p-3 rounded-full shadow-lg z-50 border-2 border-sec text-sm md:text-base">
          Sentir a Floresta
        </button>
      </div>
    </section>

    <section v-show="somFloresta" class="relative w-full h-[calc(100vh-580px)] md:h-[calc(100vh-320px)]">
      <video autoplay loop :muted="semSom" playsinline
        class="absolute inset-0 w-full h-full object-cover brightness-50">
        <source :src="req.background_video" type="video/mp4" />
        Seu navegador não suporta o formato de vídeo.
      </video>
      <div class="absolute inset-0 flex flex-col items-center justify-center z-[1] text-center">
        <h2 class="text-5xl md:text-7xl font-extrabold text-white">{{ req.title }}</h2>
        <h1 class="text-3xl md:text-3xl font-bold text-sec mt-4">{{ req.subtitle }}</h1>
      </div>
      <div class="absolute bottom-0 right-0 mb-4 mr-4 z-50">
        <button @click="somFloresta = false"
          class="bg-primaria dark:bg-[#48489c] text-white p-2 md:p-3 rounded-full shadow-lg z-50 border-2 border-sec text-sm md:text-base">
          Sentir A Floresta
        </button>
        <button @click="semSom = !semSom"
          class="bg-primaria dark:bg-[#48489c] text-white p-2 md:p-3 rounded-full shadow-lg z-50 border-2 border-sec text-sm md:text-base ml-4">
          {{ semSom ? '🔇' : '🔈' }}
        </button>
      </div>
    </section>

    <div class="bg-primaria dark:bg-[#48489c] inset-0 flex flex-col items-center justify-center text-center">
      <div
        class="flex flex-col lg:flex-row justify-between items-center gap-6 py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div class="feature-item flex flex-col items-center">
          <div
            class="flex justify-center items-center w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <img :src="req.waste_reduction_icon" alt="Ícone Redução de Desperdícios" class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <p class="text-xl mt-4 text-gray-200 dark:text-gray-300">{{ req.waste_reduction_description }}</p>
          <p class="text-4xl mt-2 font-bold text-white">{{ req.waste_reduction_kg }}<span class="text-2xl">kg</span></p>
        </div>

        <div class="feature-item flex flex-col items-center">
          <div
            class="flex justify-center items-center w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <img :src="req.regenerative_food_icon" alt="Ícone Alimentos Regenerativos"
              class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <p class="text-xl mt-4 text-gray-200 dark:text-gray-300">{{ req.regenerative_food_description }}</p>
          <p class="text-4xl mt-2 font-bold text-white">{{ req.regenerative_food_kg }}<span class="text-2xl">kg</span>
          </p>
        </div>

        <div class="feature-item flex flex-col items-center">
          <div
            class="flex justify-center items-center w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <img :src="req.cacao_farmers_icon" alt="Ícone Agricultores" class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <p class="text-xl mt-4 text-gray-200 dark:text-gray-300">{{ req.cacao_farmers_description }}</p>
          <p class="text-4xl mt-2 font-bold text-white">{{ req.cacao_farmers }}</p>
        </div>

        <div class="feature-item flex flex-col items-center">
          <div
            class="flex justify-center items-center w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <img :src="req.producer_income_icon" alt="Ícone Rendimentos" class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <p class="text-xl mt-4 text-gray-200 dark:text-gray-300">{{ req.producer_income_description }}</p>
          <p class="text-4xl mt-2 font-bold text-white">{{ req.producer_income.toLocaleString('pt-br', {
            style:
              'currency', currency: 'BRL' }) }}</p>
        </div>
      </div>
    </div>
  </template>

  <div class="min-h-screen py-16" v-if="history">
    <div class="text-center">
      <div class="text-center mb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">{{ history[0].title }}
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-200">{{ history[0].subtitle }}</p>
      </div>

      <div class="space-y-16">
        <div v-for="(item, index) in timelineEvents" :key="item.year"
          :class="`w-full ${index % 2 === 1 ? 'bg-white dark:bg-[#5253ae]' : 'bg-primaria dark:bg-[#48489c]'}`">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              :class="`flex flex-col md:flex-row gap-8 items-center py-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`">
              <div class="flex-1 w-full">
                <div class="relative group">
                  <img :src="item.image" :alt="item.title"
                    class="rounded-lg shadow-xl transition-transform duration-300 group-hover:scale-105 w-full h-64 object-cover" />
                  <div class="absolute -bottom-4 -right-4 bg-sec rounded-full p-4 shadow-lg">
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-xl text-gray-900">{{ item.year }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex-1 w-full space-y-4">
                <p :class="`text-lg leading-relaxed ${index % 2 === 1 ? 'text-primaria dark:text-sec' : 'text-white'}`">
                  {{ item.description }}
                </p>
                <div :class="`w-20 h-1 rounded ${index % 2 === 1 ? 'bg-primaria' : 'bg-white'}`"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <ULandingSection v-if="productFeatures" :title="productFeatures['data'][0].title" :description="productFeatures['data'][0].subtitle" :ui="{
    wrapper: 'w-full mt[-150px]',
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

  <div class="py-4 sm:py-16 mt-0" v-if="parceiros">
    <h2 class="text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-primaria dark:text-white">
      Agricultores Parceiros
    </h2>
    <Carousel class="parceiros w-full mt-5 md:mt-10 h-full" v-bind="settings" :breakpoints="settings.breakpoints"
      :wrap-around="true" :transition="2000" :autoplay="50">
      <Slide class="mt-5 mb-3" v-for="(instituicao, index) in parceiros['data']" :key="index">
        <div class="card-instituicao">
          <div class="body-instituicao">
            <div>
              <div class="instituicao-image">
                <div class="absolute md:gap-6 inset-0 dark:bg-white/30 bg-none"></div>
                <img :src="instituicao.logo" alt="logo-ies"
                  class="w-46 h-46 mx-auto dark:border-gray-800 relative z-10" />
                <div class="text-primaria text-center text-sm font-bold dark:text-white py-2">
                  <p>{{ instituicao.location }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    </Carousel>
  </div>

  <button v-if="showButton" @click="openModal"
    class="fixed bottom-8 right-4 bg-primaria dark:bg-[#48489c] text-white p-4 rounded-full shadow-lg z-50 border-2 border-sec">
    Ver Impacto
  </button>
</template>

<script setup>
import ImpactoModal from '~/components/Impacto/ImpactModal.vue';
import "vue3-carousel/dist/carousel.css";
import { ref, onMounted, onUnmounted } from 'vue';
import { Carousel, Slide } from "vue3-carousel";

const somFloresta = ref(false);
const semSom = ref(true);

const settings = {
  breakpoints: {
    320: {
      itemsToShow: 2.5,
      snapAlign: "center",
    },
    700: {
      itemsToShow: 3.5,
      snapAlign: "center",
    },
    1024: {
      itemsToShow: 6.5,
      snapAlign: "center",
    },
  },
};

const req = ref(null);
const history = ref(null);
const timelineEvents = ref(null);
const productFeatures = ref(null);
const parceiros = ref(null);

const fetchDataInitialImpact = async () => {
  const response = await fetch("https://api.nutricandies.com/api/impact/initial-impact");
  const resImpact = await response.json();
  req.value = resImpact['data'][0];
};
const fetchDataOurStory = async () => {
  const response = await fetch("https://api.nutricandies.com/api/impact/our-story");
  const resphis = await response.json();
  history.value = resphis['data'];
};
const fetchDataOurStoryEvents = async () => {
  const response = await fetch("https://api.nutricandies.com/api/impact/our-story-events");
  const repstimiline = await response.json();
  timelineEvents.value = repstimiline['data'];
};
const fetchDataProductFeatures = async () => {
  const response = await fetch("https://api.nutricandies.com/api/impact/our-impact");
  productFeatures.value = await response.json();
};
const fetchDataPartners = async () => {
  const response = await fetch("https://api.nutricandies.com/api/impact/partner-farmers");
  parceiros.value = await response.json();
};

const isModalOpen = ref(true);

const openModal = () => {
  isModalOpen.value = true;
};

const showButton = ref(false)

const handleScroll = () => {
  if (window.scrollY > 100) { // Ajuste o valor conforme necessário
    showButton.value = true
  } else {
    showButton.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  fetchDataInitialImpact();
  fetchDataProductFeatures();
  fetchDataOurStory();
  fetchDataOurStoryEvents();
  fetchDataPartners();
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})


</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Mulish:wght@200;400;600;800&family=Roboto:wght@300;500;700&display=swap');

body {
  font-family: 'Mulish', 'Roboto', sans-serif;
}

.timeline-container {
  padding: 40px 0;
  background-color: white;
}

.timeline {
  position: relative;
}

.timeline-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: background-color 0.3s ease;
  margin: 0;
  /* Remove o espaçamento entre os cards */
}

.bg-primary {
  background-color: #90295a;
  /* Roxo Nutella */
}

.bg-secondary {
  background-color: #f5f5f5;
  /* Cor neutra */
}

/* Destaque do ano maior e com mais ênfase */
.year-highlight {
  font-size: 8rem;
  font-weight: 800;
  /* Extra Bold */
  text-shadow: 3px 3px 8px rgba(0, 0, 0, 0.4);
  /* Sombra para destacar o ano */
}

.timeline-item:nth-child(odd) .year-highlight {
  color: #ffffff;
  /* Branco para cards escuros */
}

.timeline-item:nth-child(even) .year-highlight {
  color: #90295a;
  /* Roxo para cards claros */
}

/* Melhorando a tipografia dos textos */
.description {
  font-size: 1.2rem;
  /* Tamanho maior para descrições */
  font-weight: 300;
  /* Leve para melhor legibilidade */
}

/* Garantindo que imagens PNG fiquem sem fundo */
.no-background {
  background: none !important;
  /* Garantir que a imagem PNG não tenha fundo */
}

/* Ajustes responsivos */
@media (min-width: 768px) {
  .timeline-item {
    flex-direction: row;
    align-items: flex-start;
    /* justify-content: space-between; */
    text-align: left;
    margin: 0;
    /* Remove o espaçamento entre os cards */
  }

  .timeline-item:nth-child(odd) .timeline-content {
    order: 1;
    text-align: right;
  }

  .timeline-item:nth-child(odd) .timeline-image {
    order: 2;
  }

  .timeline-item:nth-child(even) .timeline-content {
    order: 2;
    text-align: left;
  }

  .timeline-item:nth-child(even) .timeline-image {
    order: 1;
  }
}

/* Estilo do grid de parceiros */
.card-instituicao {
  display: flex;
  justify-content: center;
  align-items: center;
}

.body-instituicao {
  display: flex;
  justify-content: center;
  align-items: center;
}

.ins-image {
  width: auto;
  height: auto;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border-radius: 0.5rem;
  object-fit: cover;

  @media screen and (min-width: 768px) {
    width: 250px;
    height: auto;
  }
}

.instituicao-image img {
  width: 250px;
  height: 250px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border-radius: 0.5rem;
  object-fit: cover;

  @media screen and (max-width: 768px) {
    width: 180px;
    height: 180px;
  }
}

.i-cidade {
  display: none;

  @media screen and (max-width: 768px) {
    display: block;
  }
}

.card-instituicao:hover .i-cidade {
  display: block;
}

.card-instituicao:hover .ins-image .i-cidade {
  display: block;
}
</style>
