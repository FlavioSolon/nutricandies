<template>
  <section v-if="about_first_session?.data"
    :style="{
      backgroundImage: `url(${about_first_session['data'][0]?.image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }" class="h-[500px] md:h-[350px] relative">
    <div class="absolute inset-0 bg-black opacity-50"></div>

    <div class="relative w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
      <div class="grid lg:grid-cols-1 grid-cols-1 gap-12 items-center">
        <div class="flex flex-col justify-center items-center gap-8">
          <div class="flex flex-col justify-center items-center gap-3">
            <h2 class="text-yellow-300 text-4xl md:text-6xl font-bold font-manrope leading-normal text-center mt-6">
              {{ about_first_session['data'][0]?.title }}
            </h2>
            <p class="text-white text-md md:text-xl font-semibold leading-relaxed text-center">
              {{ about_first_session['data'][0]?.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-gray-100 relative dark:bg-[#48489c]" v-if="about_second_session?.data">
    <div class="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div class="max-w-lg">
          <p class="mt-4 text-gray-600 dark:text-white text-lg">
            {{ about_second_session['data'][0]?.description }}
          </p>
        </div>
        <div class="mt-12 md:mt-0">
          <img :src="about_second_session['data'][0]?.image" alt="About Us Image"
            class="object-cover rounded-lg shadow-md" />
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container mx-auto py-16 px-4 sm:px-6 lg:px-8" v-if="about_third_session?.data">
      <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div class="mt-12 md:mt-0">
          <img :src="about_third_session['data'][0]?.image" alt="About Us Image"
            class="object-cover rounded-lg shadow-md" />
        </div>
        <div class="max-w-lg">
          <p class="mt-4 text-gray-600 text-lg dark:text-white">
            {{ about_third_session['data'][0]?.description }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <template v-if="about_team?.data">
    <section v-if="about_team['data'].length <= 4" class="membros-container bg-gray-100 dark:bg-gray-800 py-16 px-4 sm:px-8 lg:px-24">
      <div class="max-w-6xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold text-primaria mb-6">Nossa Equipe</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div v-for="(membro, index) in about_team['data']" :key="index">
            <img :src="membro?.photo" alt="Foto do membro"
              class="rounded-full w-32 h-32 mx-auto mb-4 shadow-lg object-cover" />
            <h3 class="text-xl font-bold text-primaria">{{ membro?.name }}</h3>
            <p class="text-md text-gray-600 dark:text-gray-300">{{ membro?.position }}</p>
          </div>
        </div>
      </div>
    </section>
    <UCarousel v-else v-slot="{ item }" :items="about_team['data']" :ui="{
      item: 'basis-full md:basis-1/2 lg:basis-1/3',
      indicators: { active: 'bg-primaria dark:bg-white' },
    }" :prev-button="{ color: 'gray' }" :next-button="{ color: 'gray' }" indicators class="rounded-lg overflow-hidden"
      arrows>
      <div class="text-center mx-auto mb-8">
        <img :src="item?.photo" alt="Foto do membro" class="rounded-full w-32 h-32 mx-auto mb-4 shadow-lg object-cover" />
        <h3 class="text-xl font-bold text-primaria">{{ item?.name }}</h3>
        <p class="text-md text-gray-600 dark:text-gray-300">{{ item?.position }}</p>
      </div>
    </UCarousel>
  </template>
</template>

<script setup>
import { ref, onMounted } from "vue";

const about_first_session = ref(null);
const about_second_session = ref(null);
const about_third_session = ref(null);
const about_team = ref(null);

const fetchDataAfs= async () => {
  const response = await fetch("https://api.nutricandies.com/api/about/about-first-session");
  about_first_session.value = await response.json();
};
const fetchDataAss= async () => {
  const response = await fetch("https://api.nutricandies.com/api/about/about-second-session");
  about_second_session.value = await response.json();
};
const fetchDataAts= async () => {
  const response = await fetch("https://api.nutricandies.com/api/about/about-third-session");
  about_third_session.value = await response.json();
};
const fetchDataAt= async () => {
  const response = await fetch("https://api.nutricandies.com/api/about/about-team");
  about_team.value = await response.json();
};

onMounted(() => {
  fetchDataAfs();
  fetchDataAss();
  fetchDataAts();
  fetchDataAt();
});
</script>

<style scoped>
/* Paleta de cores */
:root {
  --cor-primaria: #90295a;
  --cor-secundaria: #f5f5f5;
  --texto-primario: #333;
  --texto-secundario: #555;
}

.text-primaria {
  color: var(--cor-primaria);
}

/* Tipografia personalizada */
body {
  font-family: "Mulish", "Roboto", sans-serif;
}

/* Estilos para o vídeo e o texto sobreposto */
.relative {
  position: relative;
}

.absolute {
  position: absolute;
}

.sobre-nos-container {
  background-color: var(--bg-color-light);
}

.membros-container {
  background-color: var(--bg-color);
}

.team-member img {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.team-member img:hover {
  transform: scale(1.05);
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
}

.team-member h3 {
  font-family: "Mulish", sans-serif;
  font-weight: 700;
}

.team-member p {
  font-family: "Roboto", sans-serif;
  font-weight: 400;
}
</style>
