<template>
  <div class="mb-48">
    <div v-if="!formData.nomeNivel" class="text-center py-4">
      <p class="text-base sm:text-lg font-semibold text-gray-700">Para começar, selecione o nível de ensino!</p>
    </div>
    <form @submit.prevent="submit">
      <div :class="formData.nomeNivel? 'grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10': 'w-full' ">
        <!-- Nível de Ensino -->
        <div :class="!formData.nomeNivel ? 'w-full mb-4' : 'mb-4'">
          <USelect
            size="xl"
            :loading="loadingNe"
            :disabled="loadingNe"
            option-attribute="nome"
            :options="niveisEnsino"
            label="Nível de Ensino"
            v-model="formData.nomeNivel"
            color="primary"
            variant="outline"
            :selectClass="!formData.nomeNivel ? 'primary' : 'red'"
            placeholder="Nível de Ensino"
            icon="i-heroicons-academic-cap"
          />
        </div>

        <!-- Campos adicionais dinâmicos -->
        <div v-for="campo in verificaCampos" :key="campo.nome" class="mb-4">
          <USelect
            size="xl"
            v-if="campo.nome === 'nomeModalidade'"
            :disabled="loadingM"
            label="Modalidade"
            icon="i-heroicons-sun"
            :placeholder="loadingM ? 'Buscando Modalidades' : 'Selecione a Modalidade'"
            v-model="formData.nomeModalidade"
            :loading="loadingM"
            :options="loadingM ? [] : modalidades"
            option-attribute="nome_modalidade"
          />
          <UInputMenu
            size="xl"
            v-if="campo.nome === 'nomeCidade'"
            v-model="formData.nomeCidade"
            :options="cidades"
            option-attribute="nome"
            :search-attributes="['nome']"
            label="Cidade"
            icon="i-heroicons-map-pin"
            placeholder="Digite a cidade"
            autocomplete="off"
            :loading="loadingC"
            @change="handleCitySelect"
          >
            <template #trailing>
              <UButton
                icon="i-heroicons-x-mark"
                @click="formData.nomeCidade = ''"
                variant="ghost"
              />
            </template>
          </UInputMenu>
          <USelectMenu
            size="xl"
            v-if="campo.nome === 'nomeArea'"
            :options="cursosAreas"
            v-model="formData.nomeArea"
            option-attribute="nome"
            placeholder="Área"
            searchable-placeholder="Digite o nome da área"
            searchable
            class="w-full"
            autocomplete="off"
            @focus="getAreasConhecimento"
            @change="handleAreaSelect"
          />
          <USelectMenu
            v-if="campo.nome === 'nomeCurso'"
            searchable
            :options="cursos"
            v-model="formData.nomeCurso"
            option-attribute="nome"
            placeholder="Curso"
            searchable-placeholder="Digite o nome do curso"
            size="xl"
            class="w-full"
            autocomplete="off"
            @change="handleCursoSelect"
          />
        </div>

        <!-- Botão de busca -->
        <div v-if="formData.nomeNivel" class="w-full mb-4 col-span-1 sm:col-span-2">
          <UButton color="primary" variant="solid" block type="submit">Buscar</UButton>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      formData: {
        nomeArea: "",
        nomeCurso: "",
        nomeNivel: "",
        nomeTurno: "",
        nomeEstado: "",
        nomeCidade: "",
        nomeModalidade: "",
      },
      niveisEnsino: [],
      loadingNe: false,
      loadingM: false,
      modalidades: [],
      cidades: [],
      loadingC: false,
      cursos: [],
      cursosAreas: [],
      loadingCurso: false,
      rules: [
        {
          nomeNivel: ["MESTRADO", "DOUTORADO", "PÓS-DOTURADO"],
          campos: [
            { nome: "nomeModalidade", visivel: true },
            { nome: "nomeCidade", visivel: false },
            { nome: "nomeArea", visivel: false },
            { nome: "nomeCurso", visivel: false },
            { nome: "nomeTurno", visivel: false },
            { nome: "nomeEstado", visivel: false },
          ],
        },
        {
          nomeNivel: ["GRADUAÇÃO", "MESTRADO", "DOUTORADO", "PÓS-DOTURADO"],
          campos: [
            { nome: "nomeModalidade", visivel: true },
            { nome: "nomeCidade", visivel: true },
            { nome: "nomeArea", visivel: false },
            { nome: "nomeCurso", visivel: true },
            { nome: "nomeTurno", visivel: false },
            { nome: "nomeEstado", visivel: false },
          ],
        },
        {
          // CURSOS COM FIXOS NA API
          nomeNivel: ["EDUCAÇÃO BÁSICA","IDIOMAS", "CURSOS TÉCNICOS", "PÓS-TÉCNICOS", "CURSOS LIVRES", "SUPLETIVO/EJA"],
          campos: [
            { nome: "nomeArea", visivel: false },
            { nome: "nomeTurno", visivel: false },
            { nome: "nomeEstado", visivel: false },
            { nome: "nomeModalidade", visivel: true },
            { nome: "nomeCidade", visivel: true },
            { nome: "nomeCurso", visivel: true },
          ],
        },
        {
          // AREA PEGAR DA API
          nomeNivel: ["PÓS-GRADUAÇÃO"],
          campos: [
            { nome: "nomeModalidade", visivel: true },
            { nome: "nomeCidade", visivel: true },
            { nome: "nomeArea", visivel: true },
            { nome: "nomeCurso", visivel: false },
            { nome: "nomeTurno", visivel: false },
            { nome: "nomeEstado", visivel: false },
          ],
        },
        {
          nomeNivel: ["PRÉ-VESTIBULAR"],
          campos: [
            { nome: "nomeModalidade", visivel: true },
            { nome: "nomeCidade", visivel: true },
            { nome: "nomeArea", visivel: false },
            { nome: "nomeCurso", visivel: false },
            { nome: "nomeTurno", visivel: false },
            { nome: "nomeEstado", visivel: false },
          ],
        }
      ],
    };
  },
  computed: {
    verificaCampos() {
      this.getModalidadeNeId(this.formData.nomeNivel); // chama modaliades
      if(this.formData.nomeNivel){
        this.formData.nomeCurso = "";
        this.formData.nomeArea = "";
        this.searchCurso(this.formData.nomeNivel); // chama cursos
      }
      const rule = this.rules.find((rule) =>
        rule.nomeNivel.includes(this.formData.nomeNivel)
      );
      if (!rule) return [];
      return rule.campos.filter((campo) => campo.visivel);
    },
  },
  methods: {
    // MÉTODOS DE MANIPULAÇÃO DE DADOS
    handleCitySelect() {
      this.formData.nomeCidade = this.formData.nomeCidade.nome;
    },
    handleAreaSelect() {
      this.formData.nomeArea = this.formData.nomeArea.nome;
    },
    handleCursoSelect() {
      this.formData.nomeCurso = this.formData.nomeCurso.nome;
    },
    // BUSCAS DE DADOS
    async getAreasConhecimento() {
      try {
        const response = await fetch(`${this.$config.public.apiBase}/areas-conhecimento`);
        const data = await response.json();
        this.cursosAreas = data;
      } catch (error) {
        console.error("Erro ao buscar áreas de conhecimento");
      }
    },
    async getModalidadeNeId(nome) {
      const nivelEnsino = this.niveisEnsino.find((ne) => ne.nome === nome);
      if (nivelEnsino) {
        this.loadingM = true;
        try {
          const req = await fetch(
            `${this.$config.public.apiBase}/modalidades/nivel-de-ensino`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ nivel_ensino_id: nivelEnsino.id }),
            }
          );

          const data = await req.json();
          this.modalidades = data;
        } catch (error) {
          console.error("Erro ao buscar modalidades");
        } finally {
          this.loadingM = false;
        }
      } else {
        return null;
      }
    },
    async searchCurso(nome) {
      // if (query.length < 2) return;
      try {
        const nivelEnsino = this.niveisEnsino.find((ne) => ne.nome === nome);
        const response = await fetch(
          `${this.$config.public.apiBase}/autocomplete/cursos`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nivel_ensino_id: nivelEnsino.id }),
          }
        );
        const data = await response.json();
        this.cursos = data;
      } catch (error) {
        console.error('Erro ao buscar cursos.');
      } finally {
        this.loadingCurso = false;
      }
    },
    async getNiveisEnsino() {
      this.loadingNe = true;
      try {
        const response = await fetch(`${this.$config.public.apiBase}/niveis-de-ensino`);
        const data = await response.json();
        this.niveisEnsino = data;
      } catch (error) {
        console.error("Erro ao buscar níveis de ensino");
      } finally {
        this.loadingNe = false;
        // this.fetchCidades();
      }
    },
    async fetchCidades() {
      this.loadingC = true;
      try {
        const response = await fetch(`${this.$config.public.apiBase}/autocomplete/cidade`);  
        const data = await response.json();
        this.cidades = data;
      } catch (error) {
        console.error(error);
      } finally {
        this.loadingC = false;
        // this.buscaLocDispositivo();
      }
    },
    submit() {
      localStorage.setItem("query-search", JSON.stringify(this.formData));
      this.$router.push({ path: "bolsas/resultado" });
    },
    buscaLocDispositivo() {
      fetch("https://geolocation-db.com/json/")
        .then((res) => res.json())
        .then((data) => {
          this.formData.nomeCidade = this.cidades.find((cidade) => cidade.nome.split('-')[0] === data.city);
        });
    },
  },
  mounted() {
    this.getNiveisEnsino();
    this.fetchCidades();
  },
};
</script>
