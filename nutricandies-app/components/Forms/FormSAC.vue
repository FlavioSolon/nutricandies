<template>
  <form @submit.prevent="handleSubmit" class="space-y-8 max-w-4xl mx-auto p-8 bg-white dark:bg-[#48489c] mb-5 shadow-lg rounded-lg">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 dark:text-white">Nome</label>
        <input v-model="form.name" type="text" id="name" class="mt-2 block w-full p-3 border border-gray-300 dark:bg-[#48489c] rounded focus:outline-none focus:border-primaria transition" required />
      </div>

      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 dark:text-white">Email</label>
        <input v-model="form.email" type="email" id="email" class="mt-2 block w-full p-3 border border-gray-300 dark:bg-[#48489c] rounded focus:outline-none focus:border-primaria transition" required />
      </div>

      <div>
        <label for="reported_product" class="block text-sm font-medium text-gray-700 dark:text-white">Produto Relacionado</label>
        <input v-model="form.reported_product" type="text" id="reported_product" class="mt-2 block w-full p-3 border border-gray-300 dark:bg-[#48489c] rounded focus:outline-none focus:border-primaria transition" required />
      </div>
    </div>

    <div>
      <label for="reported_problem" class="block text-sm font-medium text-gray-700 dark:text-white">Problema Relatado</label>
      <textarea v-model="form.reported_problem" id="reported_problem" rows="6" class="mt-2 block w-full p-3 border border-gray-300 dark:bg-[#48489c] rounded focus:outline-none focus:border-primaria transition" required></textarea>
    </div>

    <p v-if="errorMessage" class="text-red-500 text-sm">{{ errorMessage }}</p>
    <p v-if="successMessage" class="text-green-500 text-sm">{{ successMessage }}</p>

    <button
      type="submit"
      :disabled="loading"
      class="w-full bg-primaria text-white py-3 px-6 rounded-lg hover:bg-primaria-dark transition disabled:opacity-50"
    >
      {{ loading ? 'Enviando...' : 'Enviar SAC' }}
    </button>
  </form>
</template>

<script setup>
import { useApi } from '~/composables/useApi';

const { post } = useApi();
const loading = ref(false); // Definido aqui
const errorMessage = ref(''); // Definido aqui
const successMessage = ref(''); // Definido aqui

const form = reactive({
  name: '',
  email: '',
  reported_product: '',
  reported_problem: ''
});

const handleSubmit = async () => {
  loading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    await post('sacs', form);
    successMessage.value = 'SAC enviado com sucesso!';
    resetForm();
  } catch (error) {
    errorMessage.value = error.message || 'Erro ao enviar SAC';
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  form.name = '';
  form.email = '';
  form.reported_product = '';
  form.reported_problem = '';
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Mulish:wght@400;600&display=swap');

body {
  font-family: 'Mulish', sans-serif;
}

.bg-primaria-dark {
  background-color: #0056b3;
}
</style>
