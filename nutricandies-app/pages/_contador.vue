<template>
  <div class="counter-container">
    <div class="counter-display">{{ animatedNumber }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import anime from "animejs";

const animatedNumber = ref(0);
const endValue = 100; // Valor final do contador

onMounted(() => {
  anime({
    targets: animatedNumber,
    value: [0, endValue],
    duration: 2000, // Duração da animação em milissegundos
    easing: "easeOutQuad",
    round: 1, // Arredonda para o número inteiro mais próximo
    update: () => {
      animatedNumber.value = Math.round(animatedNumber.value);
    },
  });
});
</script>
