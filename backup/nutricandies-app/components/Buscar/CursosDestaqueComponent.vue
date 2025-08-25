<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "CursosDestaqueComponent",
});
</script>

<template>
  <!-- <h2 class="text-2xl font-bold mb-4">Cursos em Destaque:</h2> -->
  <UContainer>
    <UPricingGrid>
      <BuscarCardComponent
        curso="Direito Penal"
        image="https://adm.educacoes.com.br/storage/uploads/logo/UNIVERSIDADE%20NILTON%20LINS.png"
        :beneficio="80"
        instituicao="Universidade Nilton Lins"
        :badge="{ label: 'Manaus-AM' }"
        economia="R$:367,00"
        price="R$:950,00"
        :percentualcapanha="50"
        discount="R$:329,00"
        :highlight="true"
        :button="{
          label: 'Realizar Inscrição',
          disabled: 0,
          color:'primary',
          to: 'https://inscricao.educacoes.com.br/inscricao/' + 1,
          target: '_blank',
        }"
        align="bottom"
        turno="TURNO NOTURNO"
        iconTurno="i-heroicons-moon-solid"
        nivelEnsino="GRADUAÇÃO"
        iconNivelEnsino="i-heroicons-academic-cap-solid"
        duracao="4 ANOS"
        iconDuracao="i-heroicons-clock-solid"
        modalidade="PRESENCIAL"
        iconModalidade="i-heroicons-paper-clip-solid"
        endereco="Rua 1, Bairro 1"
        iconEndereco="i-heroicons-map-pin-solid"
      />
    </UPricingGrid>
  </UContainer>
</template>
