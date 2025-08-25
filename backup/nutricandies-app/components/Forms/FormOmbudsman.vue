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
        <label for="channel" class="block text-sm font-medium text-gray-700 dark:text-white">Canal da Cadeia de Valor</label>
        <select v-model="form.channel" id="channel" class="mt-2 block w-full p-3 border border-gray-300 dark:bg-[#48489c] rounded focus:outline-none focus:border-primaria transition" required>
          <option disabled value="">Selecione um Canal</option>
          <option value="agricultor_e_produtor_parceiro">Agricutor e Produtor Parceiro</option>
          <option value="representante_e_colaboradores">Representantes e Colaboradores</option>
          <option value="varejo_e_industrias_parceiras">Varejo e Indústrias Parceiras</option>
          <option value="parceiros_institucionais">Parceiros Institucionais</option>
        </select>
      </div>
    </div>

    <div>
      <label for="message" class="block text-sm font-medium text-gray-700 dark:text-white">Mensagem</label>
      <textarea v-model="form.message" id="message" rows="6" class="mt-2 block w-full p-3 border dark:bg-[#48489c] border-gray-300 rounded focus:outline-none focus:border-primaria transition"></textarea>
    </div>

    <p v-if="errorMessage" class="text-red-500 text-sm">{{ errorMessage }}</p>
    <p v-if="successMessage" class="text-green-500 text-sm">{{ successMessage }}</p>

    <button
      type="submit"
      :disabled="loading"
      class="w-full bg-primaria text-white py-3 px-6 rounded-lg hover:bg-primaria-dark transition disabled:opacity-50"
    >
      {{ loading ? 'Enviando...' : 'Enviar Ouvidoria' }}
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
  channel: '',
  message: ''
});

const handleSubmit = async () => {
  loading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    await post('ombudsmen', form);
    successMessage.value = 'Ouvidoria enviada com sucesso!';
    resetForm();
  } catch (error) {
    errorMessage.value = error.message || 'Erro ao enviar ouvidoria';
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  form.name = '';
  form.email = '';
  form.channel = '';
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
