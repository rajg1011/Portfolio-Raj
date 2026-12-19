import { Nav } from '@/components/ui/Nav'
import { Footer } from '@/components/ui/Footer'
import { PostCard } from '@/components/blog/PostCard'
import { Pagination, pageHref } from '@/components/blog/Pagination'
import type { PostSummary } from '@/lib/supabase'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rajg.dev'

export const blogDescription =
  'Articles by Raj Gupta on backend engineering, AI and LLM tooling, event-driven systems, and building for the web.'

type Props = { posts: PostSummary[]; page: number; totalPages: number }

export function BlogIndex({ posts, page, totalPages }: Props) {
  const url = `${siteUrl}${pageHref(page)}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${siteUrl}/blog#blog`,
    url,
    name: 'Blog | Raj Gupta',
    description: blogDescription,
    author: { '@id': `${siteUrl}/#person` },
    blogPost: posts.map(post => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.published_at,
      ...(post.cover_image_url ? { image: post.cover_image_url } : {}),
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Nav />
      <main className="min-h-screen bg-[#111113] pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="text-4xl font-bold text-white mb-3">
            Blog{page > 1 && <span className="text-zinc-600 text-2xl font-normal"> · Page {page}</span>}
          </h1>
          <p className="text-zinc-500 mb-12 text-sm">
            Writing on backend systems, AI tooling, and building for the web.
          </p>

          {posts.length === 0 ? (
            <p className="text-zinc-600 text-sm">No posts yet — check back soon.</p>
          ) : (
            <div className="flex flex-col gap-5">
              {posts.map((post, i) => (
                <PostCard key={post.slug} post={post} preload={i === 0} />
              ))}
            </div>
          )}

          <Pagination current={page} total={totalPages} />
        </div>
      </main>
      <Footer />
    </>
  )
}
