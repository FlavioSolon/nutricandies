<script setup lang="ts">
import type { BlogPost } from '~/types'
import { ref, onMounted } from "vue";
const API_BASE_URL = process.env.API_BASE_URL || 'https://api.nutricandies.com/api';

const featuredNews = ref(null);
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

const fetchDataFeaturedNews  = async () => {
  const response = await fetch("https://api.nutricandies.com/api/featured-news");
  const fet = await response.json();
  fet["data"].forEach((news: any) => {
    news.authors = formatAuthors(news.authors);
    news.badge = formatBadge(news.badge);
  })
  featuredNews.value = fet["data"];
}

onMounted(() => {
  fetchDataFeaturedNews();
})
</script>

<template>
  <keep-alive>
    <UContainer class="py-10 px-4 bg-white dark:bg-[#48489c]">
      <h2 class="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
        Notícias em Destaque
      </h2>
      <div v-if="featuredNews && featuredNews.length > 0">
       <UBlogList :data="featuredNews">
          <UBlogPost
            v-for="(news, index) in featuredNews"
            :key="index"
            :to="`/noticias/${news.slug}`"
            :title="news.title"
            :description="news.description"
            :image="news.image"
            :date="new Date(news.date)"
            :authors="news.authors"
            :badge="news.badge"
            :orientation="'vertical'"
            class="text-gray-900 dark:text-white"
          />
        </UBlogList> 

        <div class="mt-6 text-center">
          <UButton
            to="/noticias"
            color="primary"
            size="lg"
            class="bg-primaria hover:bg-primaria dark:bg-primaria dark:hover:bg-primaria text-white dark:text-white p-2 md:p-3 rounded-full shadow-lg z-50 border-2 border-sec"
          >
            Ver mais notícias
          </UButton>
        </div>
      </div>
    </UContainer>
  </keep-alive>
</template>