import Image from 'next/image'
import Link from 'next/link'
import type { PostSummary } from '@/lib/supabase'
import { formatPostDate, isOptimizableImage } from '@/lib/blog'

export function PostCard({ post, preload = false }: { post: PostSummary; preload?: boolean }) {
  const cover = post.cover_image_url

  return (
    <article className="group relative flex flex-col sm:flex-row overflow-hidden border border-white/10 rounded-lg hover:border-accent/30 hover:shadow-[var(--shadow-accent-card)] transition-all duration-150">
      {cover && (
        <div className="relative aspect-[16/9] sm:aspect-auto sm:w-56 md:w-64 shrink-0 overflow-hidden bg-white/5">
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 768px) 256px, (min-width: 640px) 224px, 100vw"
            preload={preload}
            unoptimized={!isOptimizableImage(cover)}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-col p-6 min-w-0">
        <time dateTime={post.published_at} className="text-xs text-zinc-600">
          {formatPostDate(post.published_at)}
        </time>
        <h2 className="text-lg font-semibold text-white mt-1 mb-2 group-hover:text-accent transition-colors">
          {/* Stretched link: the whole card is clickable, but only the title is announced as the link. */}
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
        <span aria-hidden="true" className="mt-4 text-sm text-accent">
          Read more →
        </span>
      </div>
    </article>
  )
}
