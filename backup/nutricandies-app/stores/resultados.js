import { defineStore } from "pinia";

export const resultadosStore = defineStore("results", {
  state: () => ({
    query: {},
    pending: true,
    page: 1, // Página atual
    perPage: 9, // Quantidade de cursos por página
    pageTotal: 0, // Total de páginas
    allCursos: [], // Armazenar todos os cursos sem filtro
    filtrados: [], // Armazenar os cursos filtrados
    cursos: [], // Armazena os cursos a serem exibidos
    filter: false, // Verificar se há filtro ativo
    instFiltrados: [], // Instituições filtradas de acordo com o turno
    turnosDisp: [], // Turnos disponíveis
    instDisp: [], // Instituições disponíveis
    selectedInst: null,
    selectedTurnos: [], // Turnos selecionados (agora é um array)
    ordemValorBolsa: null, // Valor da bolsa selecionado
  }),
  actions: {
    setQuery(query) {
      this.query = query;
    },
    setPage(page) {
      if (isNaN(page)) {
        this.page = 1;
      } else {
        this.page = page;
      }
      this.paginate();
    },
    setPending(pending) {
      this.pending = pending;
    },
    paginate() {
      this.cursos = this.filtrados.slice(
        (this.page - 1) * this.perPage,
        this.page * this.perPage
      );
    },
    setResult(result) {
      this.allCursos = [...result.cursos]; // Mantenha uma cópia dos cursos originais
      this.filtrados = this.allCursos.sort(() => Math.random() - 0.5);
      this.pageTotal = Math.ceil(this.filtrados.length / this.perPage);
      this.paginate();
    },
    nextPage() {
      if (this.page < this.pageTotal) {
        this.page++;
        this.paginate();
        return parseInt(this.page);
      } else {
        return false;
      }
    },
    prevPage() {
      if (this.page > 1) {
        this.page--;
        this.paginate();
        return parseInt(this.page);
      } else {
        return false;
      }
    },
    // -----------------------------METODOS DE FILTROS--------------------------------
    orderValorBolsa(ordem) {
      this.ordemValorBolsa = ordem;
      this.applyOrder();
      this.page = 1;
      this.paginate();
    },
    applyOrder() {
      if (this.ordemValorBolsa === "Menor Valor") {
        this.filter = true;
        this.filtrados = this.filtrados.sort(
          (a, b) => a.valor_bolsa - b.valor_bolsa
        );
      } else if (this.ordemValorBolsa === "Maior Valor") {
        this.filter = true;
        this.filtrados = this.filtrados.sort(
          (a, b) => b.valor_bolsa - a.valor_bolsa
        );
      }
    },
    turnosExistentes() {
      let turnos = [];
      this.allCursos.forEach((curso) => {
        if (!turnos.includes(curso.turno)) {
          turnos.push(curso.turno);
        }
      });
      this.turnosDisp = turnos;
    },
    instExistentes() {
      let inst = [];
      this.allCursos.forEach((curso) => {
        if (!inst.includes(curso.ies_nome)) {
          inst.push(curso.ies_nome);
        }
      });
      this.instDisp = inst;
    },
    limpaFiltros() {
      this.selectedInst = null;
      this.selectedTurnos = [];
      this.filtrados = [...this.allCursos];
      this.applyOrder();
      this.pageTotal = Math.ceil(this.filtrados.length / this.perPage);
      this.page = 1;
      this.paginate();
      this.filter = false;
    },
    setInst(inst) {
      this.selectedInst = inst;
      this.updateAvailableFilters();
      this.filterResults();
      this.filter = true;
    },
    setTurnos(turnos) {
      if (turnos.length === 0) {
        this.selectedTurnos = turnos;
        if (!this.selectedInst) {
          this.filter = false;
        }
        this.updateAvailableFilters();
        this.filterResults();
        return;
      }
      this.selectedTurnos = turnos;
      this.updateAvailableFilters(turnos);
      this.filterResults();
      this.filter = true;
    },
    updateAvailableFilters(selectedTurnos = []) {
      // Atualiza os turnos disponíveis com base na instituição selecionada
      if (this.selectedInst) {
        const instCourses = this.allCursos.filter(
          (course) => course.ies_nome === this.selectedInst
        );
        this.turnosDisp = [
          ...new Set(instCourses.map((course) => course.turno)),
        ];
      } else {
        this.turnosDisp = [
          ...new Set(this.allCursos.map((course) => course.turno)),
        ];
      }

      // Atualiza as instituições disponíveis com base nos turnos selecionados
      if (selectedTurnos.length > 0) {
        const turnoCourses = this.allCursos.filter((course) =>
          selectedTurnos.includes(course.turno)
        );
        this.instDisp = [
          ...new Set(turnoCourses.map((course) => course.ies_nome)),
        ];
      } else {
        this.instDisp = [
          ...new Set(this.allCursos.map((course) => course.ies_nome)),
        ];
      }
    },
    filterResults() {
      // Filtrar os cursos com base na instituição e turnos selecionados
      this.filtrados = this.allCursos.filter((course) => {
        return (
          (!this.selectedInst || course.ies_nome === this.selectedInst) &&
          (this.selectedTurnos.length === 0 ||
            this.selectedTurnos.includes(course.turno))
        );
      });

      // Aplicar a ordem aos resultados filtrados
      this.applyOrder();
      // Atualizar cursos a serem exibidos na página atual
      this.updateCourses();
    },
    updateCourses() {
      // Lógica para atualizar os cursos a serem exibidos na página atual
      const start = (this.page - 1) * this.perPage;
      const end = start + this.perPage;
      this.cursos = this.filtrados.slice(start, end);
      this.pageTotal = Math.ceil(this.filtrados.length / this.perPage);
    },
  },
});
