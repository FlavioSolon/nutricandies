<script setup lang="ts">
import type { BlogPost } from '~/types'
import { ref, computed, onMounted } from "vue";

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.nutricandies.com/api';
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
const formatBadge = (badge: any): BlogPost['badge'] => {
  if (typeof badge === 'string') {
    return { label: badge, color: 'gray' }
  }
  return badge
}
const posts = ref(null)
const fetchDataNews = async () => {
  const response = await fetch("https://api.nutricandies.com/api/news");
  const fet = await response.json();
  fet["data"].forEach((news: any) => {
    news.authors = formatAuthors(news.authors);
    news.badge = formatBadge(news.badge);
  })
  posts.value = fet["data"];
}

useSeoMeta({
  title: 'Notícias',
  ogTitle: 'Notícias',
  description: 'Fique por dentro das últimas novidades!',
  ogDescription: 'Fique por dentro das últimas novidades!'
})

const searchQuery = ref('')

// Filtrar posts com base no título
const filteredPosts = computed(() => {
  if (!posts.value) return []
  if (!searchQuery.value) return posts.value
  return posts.value.filter(post =>
    post.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const formatDate = (date: string | undefined): Date => {
  if (!date || isNaN(new Date(date).getTime())) {
    return new Date('2025-01-01')
  }
  return new Date(date)
}

const formatSlug = (slug: string): string => {
  return slug.replace(/\s+/g, '-').toLowerCase()
}

onMounted(() => {
  fetchDataNews();
})
</script>

<template>
  <UContainer class="py-10 px-4 bg-white dark:bg-[#5253ae] min-h-screen" v-if="posts && posts.length > 0">
    <!-- Cabeçalho Minimalista com Barra de Pesquisa no Canto Direito -->
    <div class="relative bg-gray-100 dark:bg-[#48489c] rounded-lg shadow-sm overflow-hidden mb-10">
      <div class="relative z-10 p-6 md:p-8">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
          <UPageHeader
            title="Últimas Notícias"
            description="Fique por dentro das últimas novidades!"
            class="text-center md:text-left text-gray-900 dark:text-white mb-6 md:mb-0"
          />
          <div class="w-full md:w-auto max-w-md dark:bg-[#48489c]">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Pesquisar por título..."
                class="w-full p-3 pr-10 text-gray-900 dark:text-gray-200 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-500 transition"
              />
              <span class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Corpo com Notícias -->
    <UPageBody>
      <div v-if="filteredPosts.length === 0" class="text-center text-gray-900 dark:text-white">
        Nenhuma notícia encontrada para busca "{{ searchQuery }}".
      </div>
      <div v-if="posts && posts.length > 0">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <UBlogPost
            v-for="(post, index) in filteredPosts"
            :key="post.id"
            :to="`/noticias/${formatSlug(post.slug)}`"
            :title="post.title"
            :description="post.description"
            :image="post.image"
            :date="formatDate(post.date)"
            :authors="post.authors"
            :badge="post.badge"
            :orientation="index === 0 ? 'horizontal' : 'vertical'"
            :class="[
              index === 0 ? 'lg:col-span-3' : 'lg:col-span-1',
              'bg-gray-100 dark:bg-[#48489c] rounded-lg shadow-md p-4 text-gray-900 dark:text-white hover:shadow-lg transition-shadow duration-300'
            ]"
            :ui="{ description: 'line-clamp-2' }"
          />
        </div>
      </div>
    </UPageBody>
  </UContainer>
</template>
