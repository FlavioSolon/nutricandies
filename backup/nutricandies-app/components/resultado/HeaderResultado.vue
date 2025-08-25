<template>
  <UBreadcrumb
    class="hidden sm:block mb-4"
    divider="/"
    :links="[
      { label: 'HOME', to: '/' },
      { label: 'BUSCAR', to: '/bolsas' },
      { label: 'ENCONTRADOS ' + encontrados },
      { label: 'PÁGINA ' + page + ' DE ' + pageTotal },
    ]"
  />
  <UBreadcrumb
    class="block sm:hidden mb-4 text-sm"
    :links="[
      { label: 'HOME', to: '/' },
      { label: 'BUSCAR', to: '/bolsas' },
      { label: 'ENCONTRADOS ' + encontrados },
    ]"
  />
  <!--  -->
  <div class="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-4 sm:space-y-0">
    <!-- ????=DESKTOP=???? -->
    <div class="hidden sm:flex space-x-4 items-center justify-center w-full max-w-4xl mx-auto px-4">
      <USelectMenu
        @change="filtraInstituicao"
        :ui="{ wrapper: 'w-2/6' }"
        :options="piniaStore.instDisp"
        placeholder="Insituições de ensino disponíveis"
        size="md"
        v-model="instSelected"
        hover="text-purple-800"
      />
      <USelectMenu
        @change="filtraTurno"
        :ui="{ wrapper: 'w-1/3' }"
        size="md"
        placeholder="Turnos disponíveis"
        v-model="turnoSelected"
        multiple
        :options="piniaStore.turnosDisp"
      />
      <USelectMenu
        @change="filtraValorBolsa"
        :ui="{ wrapper: 'w-1/3' }"
        :options="valores"
        placeholder="Valor ordenados por"
        size="md"
        v-model="valorBolsaSelected"
      />
      <UButton :label="piniaStore.filter ? 'Limpar Filtros' : 'Filtros'"
       color="blue" @click="limparFiltros" :variant="piniaStore.filter ? 'solid':'ghost'" :disabled="piniaStore.filter === false" />
    </div>
    <!-- ????=MOBILE=???? -->
    <div class="flex sm:hidden space-x-4 items-center justify-between w-full px-4">
      <span class="text-sm text-gray-500">
        {{ "PÁGINA " + page + " DE " + pageTotal }}
      </span>
      <UButton
        color="white"
        label="Filtrar/Buscar"
        :ui="{ rounded: 'rounded-full' }"
        @click="abreModal()"
        trailing-icon="i-heroicons-chevron-down-20-solid"
      />
    </div>
  </div>
  <UModal v-model="isOpen" :transition="false">
    <div class="flex justify-between items-center p-4">
      <h2 class="text-lg font-bold">Filtros</h2>
      <UButton
        @click="abreModal()"
        icon="i-heroicons-x-mark-20-solid"
        size="sm"
        color="primary"
        square
        variant="solid"
      />
    </div>
    <div class="p-4">
      <UFormGroup label="Ordenar por valor" class="mb-5">
        <USelectMenu
          @change="filtraValorBolsa"
          :options="valores"
          v-model="valorBolsaSelected"
          placeholder="ORDENADOS POR"
        />
      </UFormGroup>
      <UFormGroup label="Turnos" class="mb-5">
        <USelectMenu
          @change="filtraTurno"
          placeholder="Turnos disponíveis"
          v-model="turnoSelected"
          :options="piniaStore.turnosDisp"
        />
      </UFormGroup>
      <UFormGroup label="Instituições" class="mb-10">
        <USelectMenu
          @change="filtraInstituicao"
          :options="piniaStore.instDisp"
          placeholder="Insituições de ensino disponíveis"
          v-model="instSelected"
          class="text-purple-800"
        />
      </UFormGroup>
      <UButton
        v-if="piniaStore.filter"
        block
        @click="limparFiltros"
        label="Limpar Filtros"
        color="gray"
        variant="solid"
      />
      <UButton
        block
        class="mt-4"
        @click="abreModal()"
        label="Filtrar"
        color="primary"
        variant="solid"
      />
    </div>
  </UModal>
</template>

<!-- receber props -->
<script setup lang="ts">
import { resultadosStore } from "@/stores/resultados";
import { defineProps } from 'vue'

const props = defineProps({
    encontrados: {
      type: Number,
      required: true,
    },
    page: {
      type: Number,
      required: true,
    },
    pageTotal: {
      type: Number,
      required: true,
    },
  });

  const valores = ["Maior Valor", "Menor Valor"]
  // const instituicoes = ["Faculdade 1", "Faculdade 2"]

  // const valorBolsaSelected = ref([null])
  const turnoSelected = ref([])
  const valorBolsaSelected = ref([])
  const instSelected = ref([])

  // criar isOpen boolean
  const isOpen = ref(false);

  const piniaStore = resultadosStore();
  onMounted(() => {
    piniaStore.turnosExistentes();
    piniaStore.instExistentes();
  });

  function abreModal(){
    isOpen.value = !isOpen.value;
  }

  function filtraTurno(){
      piniaStore.setTurnos(turnoSelected.value)
  }

  function filtraValorBolsa(){
    piniaStore.orderValorBolsa(valorBolsaSelected.value)
  }

  function filtraInstituicao(){
    piniaStore.setInst(instSelected.value)
  }

  function limparFiltros(){
    turnoSelected.value = []
    valorBolsaSelected.value = []
    instSelected.value = []
    piniaStore.limpaFiltros()
  }
</script>
