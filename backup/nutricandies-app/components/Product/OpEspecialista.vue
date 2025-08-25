<script setup>
import { ref, onMounted } from "vue";
const settingsDepomentos = {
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
            itemsToShow: 4.5,
            snapAlign: "center",
        },
    },
};

const depoiments = ref(null);
const fetchDataExpertOpnion = async () => {
  const response = await fetch("https://api.nutricandies.com/api/product/expert-opinion");
    depoiments.value = await response.json();
};

onMounted(() => {
    fetchDataExpertOpnion();
});
</script>

<template>
    <div>
        <Carousel v-if="depoiments" class="md:mt-2" :wrap-around="true" v-bind="settingsDepomentos"
            :breakpoints="settingsDepomentos.breakpoints">
            <Slide v-for="slide in depoiments['data']" :key="slide">
                <div class="carousel__item max-sm:max-w-sm max-sm:mx-auto p-6">
                    <div
                        class="bg-white dark:bg-[#48489c] border-2 border-solid border-primaria rounded-2xl p-6 transition-all duration-500 card-fixed-height">
                        <div class="card-content">
                            <div class="flex items-center gap-5 mb-5 sm:mb-9">
                                <UAvatar :src="slide.photo" :alt="slide.name" size="xl" />
                                <div class="grid gap-1">
                                    <h5 class="text-gray-900 dark:text-white font-medium transition-all duration-500">
                                        {{ slide.name }}
                                    </h5>
                                    <span class="text-sm leading-6 text-gray-500 dark:text-white">{{
                                        slide.profession
                                    }}</span>
                                </div>
                            </div>
                            <p class="text-sm text-gray-500 dark:text-white leading-6 transition-all duration-500 card-message">
                                {{ slide.description }}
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
/* ---- */
.card-fixed-height {
    height: 400px;
    /* Ajuste conforme necessário */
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
    margin-bottom: 1rem;
    /* Ajuste conforme necessário para o espaçamento entre as estrelas e o texto */
}

.card-message {
    flex-grow: 1;
}

img {
    max-width: 100%;
}
</style>