import type { ParsedContent } from '@nuxt/content/dist/runtime/types'
import type { NuxtLinkProps } from 'nuxt/app'

interface Avatar {
  src: string
  alt?: string
}

export interface BlogPost extends ParsedContent {
  id: number
  title: string
  description: string
  date: string
  image?: string
  slug: string
  badge?: { label: string; color: string }
  authors?: ({ name: string; avatar: Avatar; to?: string | null } & NuxtLinkProps)[]
  content_markdown?: string
  is_featured?: boolean
  created_at?: string
  updated_at?: string
}
