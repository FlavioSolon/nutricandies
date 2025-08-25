import { useFetch } from 'nuxt/app'
import type { BlogPost } from '~/types'

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.nutricandies.com/api'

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

export function useNews() {
  const fetchNews = async (): Promise<BlogPost[]> => {
    console.log('Iniciando fetch para:', `${API_BASE_URL}/news`)
    const { data, error } = await useFetch<{ data: BlogPost[] }>(`${API_BASE_URL}/news`, {
      method: 'GET',
      timeout: 10000,
      retry: 2
    })

    if (error.value) {
      console.error('Erro detalhado:', error.value)
      throw new Error('Erro ao buscar notícias: ' + error.value.message)
    }

    console.log('Dados brutos da API (lista):', data.value)
    const newsData = data.value && 'data' in data.value ? data.value.data : data.value || []

    if (!Array.isArray(newsData)) {
      console.warn('Resposta da API não é um array:', newsData)
      return []
    }

    return newsData.map(news => ({
      ...news,
      image: news.image ? news.image : undefined,
      authors: news.authors ? formatAuthors(news.authors) : undefined,
      badge: news.badge ? formatBadge(news.badge) : undefined,
      date: news.date ?? '2025-01-01'
    }))
  }

  const fetchNewsBySlug = async (slug: string): Promise<BlogPost | null> => {
    console.log('Iniciando fetch para slug:', `${API_BASE_URL}/news/${slug}`)
    const { data, error } = await useFetch<{ data: BlogPost }>(`${API_BASE_URL}/news/${slug}`, {
      method: 'GET',
      timeout: 10000,
      retry: 2
    })

    if (error.value) {
      console.error('Erro ao buscar notícia por slug:', error.value)
      throw new Error('Erro ao buscar notícia: ' + error.value.message)
    }

    if (!data.value || !data.value.data) {
      console.warn('Notícia não encontrada para slug:', slug)
      return null
    }

    const news = data.value.data
    // console.log('Dados brutos da notícia (slug):', news)
    return {
      ...news,
      image: news.image ? news.image : undefined,
      authors: news.authors ? formatAuthors(news.authors) : undefined,
      badge: news.badge ? formatBadge(news.badge) : undefined,
      date: news.date ?? '2025-01-01'
    }
  }

  const fetchFeaturedNews = async (): Promise<BlogPost[]> => {
    console.log('Iniciando fetch para notícias em destaque:', `${API_BASE_URL}/featured-news`)
    const { data, error } = await useFetch<{ data: BlogPost[] }>(`${API_BASE_URL}/featured-news`, {
      method: 'GET',
      timeout: 10000,
      retry: 2
    })

    if (error.value) {
      console.error('Erro ao buscar notícias em destaque:', error.value)
      throw new Error('Erro ao buscar notícias em destaque: ' + error.value.message)
    }

    console.log('Dados brutos da API (destaques):', data.value)
    const newsData = data.value && 'data' in data.value ? data.value.data : data.value || []

    if (!Array.isArray(newsData)) {
      console.warn('Resposta da API (destaques) não é um array:', newsData)
      return []
    }

    return newsData.map(news => ({
      ...news,
      image: news.image ? news.image : undefined,
      authors: news.authors ? formatAuthors(news.authors) : undefined,
      badge: news.badge ? formatBadge(news.badge) : undefined,
      date: news.date ?? '2025-01-01'
    }))
  }

  return { fetchNews, fetchNewsBySlug, fetchFeaturedNews }
}
