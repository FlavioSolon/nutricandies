<script setup lang="ts">
import { useRoute } from 'vue-router'
import { micromark } from 'micromark'
import type { BlogPost } from '~/types'
import { ref, computed, onMounted, watch } from "vue";

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.nutricandies.com/api';

// Função para formatar autores
const formatAuthors = (authors: any[]): BlogPost['authors'] => {
  return authors.map(author => ({
    name: author.name,
    avatar: {
      src: author.avatar ? `${API_BASE_URL}/storage/${author.avatar}` : '',
      alt: author.name || 'Autor'
    },
    to: author.to || '#'
  }))
}

// Função para formatar badge
const formatBadge = (badge: any): BlogPost['badge'] => {
  if (typeof badge === 'string') {
    return { label: badge, color: 'gray' }
  }
  return badge
}

const post = ref<BlogPost | null>(null); // Inicializa post como null
const error = ref<string | null>(null); // Adiciona estado de erro
const isLoading = ref(true); // Adiciona estado de carregamento

const route = useRoute()
const formattedSlug = (route.params.slug as string).replace(/\s+/g, '-').toLowerCase()

// Função para buscar dados da notícia
const fetchDataNews = async () => {
  try {
    const response = await fetch("https://api.nutricandies.com/api/news/" + formattedSlug);
    if (!response.ok) throw new Error("Erro ao carregar notícia");
    const fet = await response.json();

    // Verifica se a resposta contém dados
    if (fet.data) {
      const news = fet.data; // Acessa o objeto de dados diretamente
      news.authors = formatAuthors(news.authors);
      news.badge = formatBadge(news.badge);
      post.value = news; // Atribui o objeto de dados ao post
    } else {
      throw new Error("Dados da notícia não encontrados");
    }
  } catch (err) {
    error.value = err.message || "Erro ao carregar notícia";
  } finally {
    isLoading.value = false;
  }
}

// Atualiza o SEO Meta quando o post é carregado
watch(post, (newPost) => {
  if (newPost) {
    useSeoMeta({
      title: newPost.title || 'Notícia',
      ogTitle: newPost.title || 'Notícia',
      description: newPost.description || 'Leia a notícia completa!',
      ogDescription: newPost.description || 'Leia a notícia completa!'
    });
  }
});

// Função para formatar data
const formatDate = (date: string | undefined): Date => {
  if (!date || isNaN(new Date(date).getTime())) {
    return new Date('2025-01-01');
  }
  return new Date(date);
}

onMounted(() => {
  fetchDataNews();
});
</script>

<template>
  <UContainer>
    <!-- Exibe mensagem de carregamento -->
    <div v-if="isLoading">Carregando notícia...</div>

    <!-- Exibe mensagem de erro -->
    <div v-else-if="error">Erro ao carregar notícia: {{ error }}</div>

    <!-- Exibe mensagem se o post não for encontrado -->
    <div v-else-if="!post">Notícia não encontrada.</div>

    <!-- Exibe o conteúdo do post -->
    <div v-else>
      <UPageHeader :title="post.title" :description="post.description">
        <template #headline>
          <UBadge v-bind="post.badge" variant="subtle" />
          <span class="text-gray-500 dark:text-gray-400">·</span>
          <time class="text-gray-500 dark:text-gray-400">
            {{ formatDate(post.date).toLocaleDateString('pt-BR', { year: 'numeric', month: 'short', day: 'numeric' }) }}
          </time>
        </template>

        <div class="flex flex-wrap items-center gap-3 mt-4">
          <UButton v-for="(author, index) in post.authors" :key="index" :to="author.to" color="white" target="_blank" size="sm">
            <UAvatar :src="author.avatar.src" :alt="author.name" size="2xs" />
            {{ author.name }}
          </UButton>
        </div>
      </UPageHeader>

      <UPage>
        <UPageBody prose>
          <div v-if="post.image" class="mb-4">
            <img :src="post.image" :alt="post.title" class="rounded-lg w-full max-w-3xl mx-auto" />
          </div>
          <div class="w-full text-base text-gray-500 dark:text-gray-400 mt-1">
            <div v-html="micromark(post.content_markdown)"></div>
          </div>
        </UPageBody>
      </UPage>
    </div>
  </UContainer>
</template>