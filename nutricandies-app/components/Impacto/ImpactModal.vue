<template>
  <div v-if="isOpen" @click.self="closeModal"
    class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
    <div
      class="bg-primaria dark:bg-[#5253ae] p-6 md:p-12 rounded-lg max-w-lg md:max-w-4xl w-full shadow-2xl relative animate-fadeIn">
      <!-- close -->
      <button @click="closeModal" class="absolute top-4 right-4 text-gray-700 dark:text-gray-300">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <!-- -->
      <h2 class="text-3xl md:text-5xl font-extrabold mb-8 text-center text-white">
        Nosso Impacto
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 mt-6">
        <div class="flex items-center">
          <div
            class="flex justify-center items-center w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <!-- 243 121 49 -->
            <img :src="data.waste_reduction_icon" alt="Ícone Redução de Desperdícios" class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <div class="ml-4 md:ml-6">
            <p class="text-lg md:text-xl font-semibold text-white dark:text-sec">{{ data.waste_reduction_description }}
            </p>
            <p class="text-2xl md:text-4xl font-bold text-white dark:text-white">{{ reducaoDesperdicios }}<span class="text-2xl">kg</span></p>
          </div>
        </div>

        <div class="flex items-center">
          <div
            class="flex justify-center items-center w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <img :src="data.regenerative_food_icon" alt="Ícone Alimentos Regenerativos"
              class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <div class="ml-4 md:ml-6">
            <p class="text-lg md:text-xl font-semibold text-white dark:text-sec">{{ data.regenerative_food_description
            }}</p>
            <p class="text-2xl md:text-4xl font-bold text-white dark:text-white">{{ alimentosRegenerativos }}<span class="text-2xl">kg</span></p>
          </div>
        </div>

        <div class="flex items-center">
          <div
            class="flex justify-center items-center w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <img :src="data.cacao_farmers_icon" alt="Ícone Agricultores" class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <div class="ml-4 md:ml-6">
            <p class="text-lg md:text-xl font-semibold text-white dark:text-sec">{{ data.cacao_farmers_description }}
            </p>
            <p class="text-2xl md:text-4xl font-bold text-white dark:text-white">{{ agricultores }}</p>
          </div>
        </div>

        <div class="flex items-center">
          <div
            class="flex justify-center items-center w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[rgb(243,121,49)] bg-[rgb(243,121,49)]">
            <img :src="data.producer_income_icon" alt="Ícone Rendimentos" class="w-16 h-16 md:w-20 md:h-20">
          </div>
          <div class="ml-4 md:ml-6">
            <p class="text-lg md:text-xl font-semibold text-white dark:text-sec">{{ data.producer_income_description }}
            </p>
            <p class="text-2xl md:text-4xl font-bold text-white dark:text-white"><span class="text-2xl">R$ </span>{{ rendimentos }}</p>
          </div>
        </div>
      </div>
      <ConfettiExplosion v-if="visible" class="conffeti" />
      <div class="mt-20 md:mt-10">
        <button @click="addImpact" :disabled="isImpact" :class="{ 'bg-green-500': isImpact }"
          class="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-primaria text-white dark:bg-[#5253ae] border-2 border-sec font-semibold px-6 py-3 rounded-full shadow-lg">
          Adicionar Meu Impacto
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick } from "vue";
import ConfettiExplosion from "vue-confetti-explosion";

const visible = ref(false);

const explode = async () => {
  visible.value = false;
  await nextTick();
  visible.value = true;
};
import { ref, onMounted } from 'vue'
import { defineProps, defineEmits } from 'vue';

const emit = defineEmits();

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  },
  data: {
    type: Array,
    required: true
  }
});
const isImpact = ref(false)
const reducaoDesperdicios = ref(0)
const alimentosRegenerativos = ref(0)
const agricultores = ref(0)
const rendimentos = ref(0)

const addImpact = () => {
  isImpact.value = true
  reducaoDesperdicios.value += (reducaoDesperdicios.value * 0.01)
  alimentosRegenerativos.value += (alimentosRegenerativos.value * 0.01)
  rendimentos.value += (rendimentos.value * 0.01)
  explode()
};

const closeModal = () => {
  emit('update:isOpen', false);
};


const countToValue = (refVar, targetValue) => {
  let startValue = 0
  const increment = targetValue / 50
  const interval = setInterval(() => {
    startValue += increment
    if (startValue >= targetValue) {
      refVar.value = targetValue
      clearInterval(interval)
    } else {
      refVar.value = Math.round(startValue)
    }
  }, 50)
}

onMounted(() => {
  countToValue(reducaoDesperdicios, props.data.waste_reduction_kg)
  countToValue(alimentosRegenerativos, props.data.regenerative_food_kg)
  countToValue(agricultores, props.data.cacao_farmers)
  countToValue(rendimentos, props.data.producer_income)
})
</script>

<style scoped>
.conffeti {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out;
}
</style>
