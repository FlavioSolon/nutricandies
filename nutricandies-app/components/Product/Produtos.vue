<template>
  <div>
    <div v-if="loading"></div>
    <div v-else>
      <UModal v-model="isModalOpen">
        <div class="p-4">
          <div class="flex items-center justify-end">
            <UButton
              color="gray"
              variant="ghost"
              icon="i-heroicons-x-mark-20-solid"
              class="-my-1"
              @click="isModalOpen = false"
            />
          </div>
          <div class="flex flex-wrap">
            <img
              :src="selectedProduct?.nutritional_table || products[0]?.nutritional_table"
              alt="Tabela Nutricional"
              class="w-full h-auto"
            />
          </div>
        </div>
      </UModal>

      <div class="text-white bg-[rgb(243,202,133)] dark:bg-[#48489c]">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            class="flex flex-col md:flex-row items-center py-8 md:py-16 space-y-8 md:space-y-0 md:space-x-8"
          >
            <!-- Miniaturas laterais -->
            <div
              class="flex flex-row gap-4 overflow-x-auto whitespace-nowrap snap-x md:flex-col md:overflow-visible md:whitespace-normal max-w-[90vw]"
            >
              <img
                v-for="(image, index) in miniaturas"
                :key="index"
                :src="image"
                class="w-16 h-16 md:w-20 md:h-20 rounded object-cover cursor-pointer border-2 border-transparent hover:border-primaria transition-transform transform hover:scale-105 snap-start"
                @click="imagemSelecionada = image"
              />
            </div>

            <!-- Imagem principal -->
            <div class="w-full md:w-[60%] flex flex-col items-center">
              <div
                class="w-full h-[300px] md:h-[435px] hover:scale-105 transition-transform"
              >
                <img
                  :src="imagemSelecionada || products[0]?.first_image"
                  alt="Imagem principal"
                  class="w-full h-full object-contain"
                />
              </div>

              <!-- Miniaturas de todos os produtos -->
              <div class="flex space-x-4 overflow-x-auto p-1 mt-4">
                <img
                  v-for="(product, index) in products"
                  :key="product.id"
                  :src="product.first_image"
                  :alt="'Miniatura Produto ' + (index + 1)"
                  :class="[
                    'w-24 h-24 rounded object-cover cursor-pointer border-2 transition-transform transform hover:scale-105',
                    {
                      'border-primaria': selectedProduct?.id === product.id,
                      'border-transparent hover:border-primaria':
                        selectedProduct?.id !== product.id,
                    },
                  ]"
                  @click="selectProduct(product)"
                />
              </div>
            </div>

            <!-- Conteúdo do produto -->
            <div class="w-full md:w-[40%] flex flex-col items-center space-y-4">
              <h1 class="text-2xl md:text-4xl font-bold text-primaria dark:text-sec">
                {{ selectedProduct?.name || products[0]?.name }}
              </h1>
              <div
                class="text-primaria text-base md:text-lg dark:text-gray-300 mb-4"
                v-html="
                  micromark(selectedProduct?.description || products[0]?.description)
                "
              ></div>
              <button
                @click="isModalOpen = true"
                class="bg-primaria w-full text-white py-2 px-4 rounded hover:text-sec focus:outline-none focus:ring-2 focus:ring-sec focus:ring-opacity-50"
              >
                Ver tabela nutricional
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { micromark } from "micromark";

const loading = ref(false);
const error = ref(null);
const products = ref([]);
const selectedProduct = ref(null);
const imagemSelecionada = ref(null);
const isModalOpen = ref(false);

onMounted(async () => {
  loading.value = true;
  try {
    const response = await fetch("https://api.nutricandies.com/api/product/our-products");
    const data = await response.json();
    products.value = data.data; // Corrigido para acessar corretamente o array de produtos
  } catch (err) {
    error.value = err;
  } finally {
    loading.value = false;
  }
});

function selectProduct(product) {
  selectedProduct.value = product;
  imagemSelecionada.value = product.first_image;
}

// Computed property para pegar as miniaturas
const miniaturas = computed(() => {
  if (products.value.length > 0) {
    const product = selectedProduct.value || products.value[0];
    return [product.first_image, product.second_image, product.third_image].filter(
      (image) => image
    ); // Filtra imagens que existem
  }
  return [];
});
</script>
