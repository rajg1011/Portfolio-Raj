import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { BlogIndex, blogDescription } from '@/components/blog/BlogIndex'
import { getPosts } from '@/lib/supabase'
import { paginate, totalPages } from '@/lib/blog'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rajg.dev'

type Props = { params: Promise<{ page: string }> }

// Pages 2..N are prerendered. Cache Components needs at least one param, so a
// lone '2' is returned when there is only one page — it resolves to notFound().
export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [{ page: '2' }]
  const total = totalPages((await getPosts()).length)
  if (total < 2) return [{ page: '2' }]
  return Array.from({ length: total - 1 }, (_, i) => ({ page: String(i + 2) }))
}

// Only digits; '/blog/page/01' or '/blog/page/abc' are 404s, not duplicates.
function parsePage(raw: string): number | null {
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).page)
  if (!page) return {}
  const url = `${siteUrl}/blog/page/${page}`
  return {
    title: `Blog – Page ${page}`,
    description: blogDescription,
    alternates: { canonical: url },
    openGraph: { title: `Blog – Page ${page} | Raj Gupta`, description: blogDescription, type: 'website', url },
  }
}

export default async function BlogPaginatedPage({ params }: Props) {
  const page = parsePage((await params).page)
  if (!page) notFound()
  if (page === 1) permanentRedirect('/blog')
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) notFound()

  const posts = await getPosts()
  const total = totalPages(posts.length)
  if (page > total) notFound()

  return <BlogIndex posts={paginate(posts, page)} page={page} totalPages={total} />
}
