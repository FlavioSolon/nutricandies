<template>
  <form @submit.prevent="handleSubmit" class="space-y-8 max-w-4xl mx-auto p-8 bg-white dark:bg-[#48489c] shadow-lg rounded-lg mb-5">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 dark:text-white">Nome</label>
        <input v-model="form.name" type="text" id="name" class="mt-2 block w-full p-3 border border-gray-300 dark:bg-[#48489c] rounded focus:outline-none focus:border-primaria transition" required />
      </div>

      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 dark:text-white">Email</label>
        <input v-model="form.email" type="email" id="email" class="mt-2 block w-full p-3 border border-gray-300 rounded dark:bg-[#48489c] focus:outline-none focus:border-primaria transition" required />
      </div>

      <div>
        <label for="sector" class="block text-sm font-medium text-gray-700 dark:text-white">Setor</label>
        <select v-model="form.sector" id="sector" class="mt-2 block w-full p-3 border border-gray-300 rounded focus:outline-none dark:bg-[#48489c] focus:border-primaria transition" required>
          <option disabled value="">Selecione um Setor</option>
          <option value="varejo_e_industria">Varejo e Indústria</option>
          <option value="apoio_ao_produtor">Apoio ao Produtor</option>
          <option value="parcerias_e_imprensa">Parcerias e Imprensa</option>
        </select>
      </div>

      <div>
        <label for="reason" class="block text-sm font-medium text-gray-700 dark:text-white">Motivo</label>
        <select v-model="form.reason" id="reason" class="mt-2 block w-full p-3 border border-gray-300 rounded focus:outline-none dark:bg-[#48489c] focus:border-primaria transition" required>
          <option disabled value="">Selecione um Motivo</option>
          <option value="duvidas_e_suporte">Dúvidas e Suporte</option>
          <option value="elogios">Elogios</option>
          <option value="reclamacoes">Reclamações</option>
          <option value="propostas">Propostas</option>
        </select>
      </div>
    </div>

    <div>
      <label for="message" class="block text-sm font-medium text-gray-700 dark:text-white">Mensagem</label>
      <textarea v-model="form.message" id="message" rows="6" class="mt-2 block w-full p-3 border border-gray-300 rounded focus:outline-none dark:bg-[#48489c] focus:border-primaria transition" required></textarea>
    </div>

    <p v-if="errorMessage" class="text-red-500 text-sm">{{ errorMessage }}</p>
    <p v-if="successMessage" class="text-green-500 text-sm">{{ successMessage }}</p>

    <button
      type="submit"
      :disabled="loading"
      class="w-full bg-primaria text-white py-3 px-6 rounded-lg hover:bg-primaria-dark transition disabled:opacity-50"
    >
      {{ loading ? 'Enviando...' : 'Enviar Mensagem' }}
    </button>
  </form>
</template>

<script setup>
import { useApi } from '~/composables/useApi';

const { post } = useApi();
const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const form = reactive({
  name: '',
  email: '',
  sector: '',
  reason: '',
  message: ''
});

const handleSubmit = async () => {
  loading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    await post('contacts', form);
    successMessage.value = 'Mensagem enviada com sucesso!';
    resetForm();
  } catch (error) {
    errorMessage.value = error.message || 'Erro ao enviar mensagem.';
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  form.name = '';
  form.email = '';
  form.sector = '';
  form.reason = '';
  form.message = '';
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
