<script setup>
import { ref, onMounted, computed } from "vue";

const settingsCarrolsel = {
    breakpoints: {
        320: {
            itemsToShow: 1.5,
            snapAlign: "center",
        },
        700: {
            itemsToShow: 2.5,
            snapAlign: "center",
        },
        1024: {
            itemsToShow: 3.5,
            snapAlign: "center",
        },
        1280: {
            itemsToShow: 3.5,
            snapAlign: "center",
        },
    },
};

const loading = ref(false);
const error = ref(null);
const data = ref([]);

onMounted(async () => {
  loading.value = true;
  try {
    const response = await fetch("https://api.nutricandies.com/api/product/partner-creations");
    const dados = await response.json();
    data.value = dados.data;
  } catch (err) {
    error.value = err;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
    <div>
        <Carousel class="mt-2" :wrap-around="true" v-bind="settingsCarrolsel"
            :breakpoints="settingsCarrolsel.breakpoints">
            <Slide v-for="slide in data" :key="slide">
                <div class="carousel__item max-sm:max-w-sm max-sm:mx-auto p-6">
                    <div class="card-fixed-height transition-all duration-500">
                        <div class="bg-white dark:bg-[#48489c] group relative shadow-md rounded-lg overflow-hidden">
                            <img class="w-full h-48 object-cover group-hover:opacity-50 transition-opacity duration-300"
                                :src="slide.image" alt="Imagem da Receita">
                            <div class="p-3">
                                <h2 class="text-xl font-semibold truncate">{{ slide.name }}</h2>
                            </div>
                            <div class="p-3">
                                <p class="text-gray-600 dark:text-white line-clamp-3">{{ slide.description }}</p>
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