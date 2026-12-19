import type { Metadata } from 'next'
import { BlogIndex, blogDescription } from '@/components/blog/BlogIndex'
import { getPosts, type PostSummary } from '@/lib/supabase'
import { paginate, totalPages } from '@/lib/blog'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rajg.dev'

export const metadata: Metadata = {
  title: 'Blog',
  description: blogDescription,
  alternates: { canonical: `${siteUrl}/blog` },
  openGraph: {
    title: 'Blog | Raj Gupta',
    description: blogDescription,
    type: 'website',
    url: `${siteUrl}/blog`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Raj Gupta',
    description: blogDescription,
  },
}

export default async function BlogPage() {
  let posts: PostSummary[] = []
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    posts = await getPosts()
  }

  return <BlogIndex posts={paginate(posts, 1)} page={1} totalPages={totalPages(posts.length)} />
}
