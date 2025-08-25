<template>
  <template v-if="findusBanners?.data">
    <component v-if="isMobile">
      <BannerMobile :itemsBanners="findusBanners.data" />
    </component>
    <component v-else>
      <Banner :itemsBanners="findusBanners.data" />
    </component>
  </template>
  
  <section v-if="product" id="produto" class="container mx-auto py-20 px-4 md:px-10">
    <h2 class="text-4xl font-extrabold text-center text-primaria dark:text-white mb-10">
      Nosso Produto em Destaque
    </h2>
    
    <div class="flex flex-col md:flex-row items-center justify-center gap-10 bg-white dark:bg-[#5253ae] rounded-xl p-6 md:p-10">
      <img :src="product.image_url" :alt="product.title" class="w-full md:w-1/3 rounded-lg shadow-md object-cover" />
      
      <div class="text-center md:text-left">
        <h3 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">{{ product.title }}</h3>
        <a :href="product.marketplace_url" target="_blank"
        class="mt-4 inline-block bg-[#942c5c] hover:bg-[#7a244b] text-white font-bold py-3 px-6 rounded-lg transition">
        Comprar Agora
      </a>
    </div>
  </div>
</section>

<div class="py-4 sm:py-16 mt-0" v-if="findus">
  <h2 class="text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-primaria dark:text-white">
    Lojistas Parceiros
  </h2>
  <Carousel class="parceiros w-full mt-5 md:mt-10 h-full" v-bind="settings" :breakpoints="settings.breakpoints"
    :wrap-around="true" :transition="2000" :autoplay="50">
    <Slide class="mt-5 mb-3" v-for="(parceiro, index) in parceiros?.data" :key="index">
      <a :href="parceiro.link" target="_blank" class="card-parceiro">
        <div class="body-parceiro">
          <div class="parceiro-image">
            <div class="absolute inset-0 dark:bg-white/30 bg-none"></div>
            <img :src="parceiro.logo" :alt="`Logo de ${parceiro.location}`"
              class="w-32 h-32 mx-auto dark:border-gray-800 relative z-10 object-contain" />
            <div class="text-primaria text-center text-sm font-bold dark:text-white py-2">
              <p>{{ parceiro.location }}</p>
            </div>
          </div>
        </div>
      </a>
    </Slide>
  </Carousel>
</div>

  <section class="container mx-auto py-20" v-if="localidades">
    <label class="block text-center text-md font-medium text-gray-700 dark:text-white">Selecione um de nossos
      locais</label>
    <div class="flex justify-center items-center">
      <select v-model="selectedMap" class="border dark:bg-[#48489c] border-gray-300 dark:border-0 p-2 rounded-md"
      placeholder="Selecione Uma Localidade"
      >
        <option disabled selected>Selecione uma localidade</option>
        <option v-for="location in localidades['data']" :key="location.value" :value="location.iframe">
          {{ location.name }}
        </option>
      </select>
    </div>

    <div class="mt-8 flex items-center justify-center">
      <iframe id="map-iframe" :src="selectedMap" width="90%" height="500" allowfullscreen></iframe>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import Banner from '~/components/ondeEncontrar/Banner.vue'
import BannerMobile from '~/components/ondeEncontrar/BannerMobile.vue'

// Configuração do carousel
const settings = {
  breakpoints: {
    320: { itemsToShow: 2.5, snapAlign: 'center' },
    700: { itemsToShow: 4.5, snapAlign: 'center' },
    1024: { itemsToShow: 6, snapAlign: 'center' }
  }
}

const isMobile = ref(false)
const findusBanners = ref(null);
const findus = ref(null);
const localidades = ref(null);
const parceiros = ref(null);
const product = ref(null);

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  fetchDataBanners();
  fetchProduct();
  fetchData();
  fetchLocalidades();
  fetchParceiros();
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

const handleResize = () => {
  isMobile.value = window.innerWidth <= 500
}

const fetchDataBanners = async () => {
  const response = await fetch("https://api.nutricandies.com/api/find-us/slide");
  findusBanners.value = await response.json();
};

const fetchData = async () => {
  const response = await fetch("https://api.nutricandies.com/api/find-us");
  findus.value = await response.json();
};


const fetchParceiros = async () => {
  const response = await fetch("https://api.nutricandies.com/api/find-us/partner-retailers");
  parceiros.value = await response.json();
};

const fetchProduct = async () => {
  const response = await fetch("https://api.nutricandies.com/api/find-us/product");
  const resprod = await response.json();
  product.value = resprod.data?.[0] || null
};

const fetchLocalidades = async () => {
  const response = await fetch("https://api.nutricandies.com/api/store-locations");
  localidades.value = await response.json();
};
// Mapas e localização
const selectedMap = ref("https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.53462519562476!2d-49.404122410697695!3d-16.5357537555676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef3f6e3f36b65%3A0xa628fbcaba524ae!2sNutricandies!5e0!3m2!1spt-BR!2sbr!4v1739407845895!5m2!1spt-BR!2sbr")
</script>

<style scoped>
.text-primary {
  color: #942c5c;
}

.relative {
  position: relative;
}

.video-background {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
  top: 0;
  left: 0;
}

.text-center {
  text-align: center;
}

button {
  background-color: #942c5c;
  color: white;
  padding: 10px;
  border-radius: 8px;
}

iframe {
  border: none;
}
</style>
