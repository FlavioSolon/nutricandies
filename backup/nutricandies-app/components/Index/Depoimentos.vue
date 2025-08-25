<script setup lang="ts">
import { ref, onMounted } from "vue";
const depoimentos = ref(null);
const fetchDataDepoimentos = async () => {
    const response = await fetch("https://api.nutricandies.com/api/home/testimonial");
    const respd = await response.json();
    depoimentos.value = respd["data"];
};

onMounted(() => {
    fetchDataDepoimentos();
});

const settingsDepomentos = {
    breakpoints: {
        320: {
            itemsToShow: 1,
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
            itemsToShow: 4.5,
            snapAlign: "center",
        },
    },
};

</script>

<template>
    <section class="dark:bg-[#48489c]">
        <div class="container mx-auto py-4 sm:py-16 mt-0 sm:mt-10 mb-16 sm:mb-20">
            <h2 class="text-primaria text-center text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight dark:text-white">
                Depoimentos
            </h2>
            <Carousel v-if="depoimentos" class="mt-10" :wrap-around="true" v-bind="settingsDepomentos" :breakpoints="settingsDepomentos.breakpoints">
                <Slide v-for="slide in depoimentos" :key="slide">
                    <div class="carousel__item max-sm:max-w-sm max-sm:mx-auto p-6">
                        <div class="bg-white dark:dark:bg-[#5253ae] border-2 border-solid border-primaria dark:border-sec rounded-2xl p-6 transition-all duration-500 card-fixed-height">
                            <div class="card-content">
                                <div class="flex items-center gap-5 xl:mb-2">
                                    <UAvatar
                                        :src="slide.photo"
                                        :alt="slide.name"
                                        size="xl"
                                    />
                                    <div class="grid">
                                        <h5 class="text-gray-900 dark:text-white font-medium transition-all duration-500">{{ slide.name }}</h5>
                                    </div>
                                </div>
                                <div class="card-stars flex items-center mb-5 sm:mb-9 gap-2 text-amber-500 transition-all duration-500">
                                    <div
                                        v-for="i in slide.stars"
                                        :key="i"
                                        class="text-amber-500 transition-all duration-500"
                                    >
                                        <svg class="w-5 h-5" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                            d="M8.10326 1.31699C8.47008 0.57374 9.52992 0.57374 9.89674 1.31699L11.7063 4.98347C11.8519 5.27862 12.1335 5.48319 12.4592 5.53051L16.5054 6.11846C17.3256 6.23765 17.6531 7.24562 17.0596 7.82416L14.1318 10.6781C13.8961 10.9079 13.7885 11.2389 13.8442 11.5632L14.5353 15.5931C14.6754 16.41 13.818 17.033 13.0844 16.6473L9.46534 14.7446C9.17402 14.5915 8.82598 14.5915 8.53466 14.7446L4.91562 16.6473C4.18199 17.033 3.32456 16.41 3.46467 15.5931L4.15585 11.5632C4.21148 11.2389 4.10393 10.9079 3.86825 10.6781L0.940384 7.82416C0.346867 7.24562 0.674378 6.23765 1.4946 6.11846L5.54081 5.53051C5.86652 5.48319 6.14808 5.27862 6.29374 4.98347L8.10326 1.31699Z"
                                            fill="currentColor"></path>
                                        </svg>
                                    </div>
                                </div>
                                <p class="text-sm text-gray-500 dark:text-white leading-6 transition-all duration-500 card-message flex text-wrap">
                                    {{ slide.feedback }}
                                </p>
                            </div>
                        </div>
                    </div>
                </Slide>
                <template #addons>
                    <Navigation />
                </template>
            </Carousel>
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
.card-fixed-height {
  height: 400px; /* Ajuste conforme necessário */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-content {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  height: 100%;
}

.card-stars {
  margin-bottom: 1rem; /* Ajuste conforme necessário para o espaçamento entre as estrelas e o texto */
}

.card-message {
  flex-grow: 1;
}

</style>