import { createClient } from '@supabase/supabase-js'
import { cacheTag, cacheLife } from 'next/cache'
import { firstImageFromHtml } from '@/lib/blog'

export type Post = {
  id: string
  slug: string
  title: string
  excerpt: string
  content_html: string
  cover_image_url: string | null
  source_url: string
  published_at: string
  synced_at: string
  guid: string
}

export type PostSummary = Pick<Post, 'slug' | 'title' | 'excerpt' | 'published_at' | 'cover_image_url'>

function makeClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function getPosts(): Promise<PostSummary[]> {
  'use cache'
  cacheTag('blog-posts')
  cacheLife('days')
  const { data, error } = await makeClient()
    .from('posts')
    .select('slug, title, excerpt, published_at, cover_image_url, content_html')
    .order('published_at', { ascending: false })
  if (error) throw error
  // content_html is only read here to derive a cover image; it is not returned,
  // so the cached result stays small.
  return (data ?? []).map(({ content_html, ...post }) => ({
    ...post,
    cover_image_url: post.cover_image_url ?? firstImageFromHtml(content_html ?? ''),
  }))
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  'use cache'
  cacheTag('blog-posts')
  cacheLife('days')
  const { data, error } = await makeClient()
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .single()
  if (error?.code === 'PGRST116') return null
  if (error) throw error
  if (!data) return null
  return { ...data, cover_image_url: data.cover_image_url ?? firstImageFromHtml(data.content_html ?? '') }
}
