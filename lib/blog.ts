export const POSTS_PER_PAGE = 10

// Hosts that next/image is allowed to optimize (keep in sync with
// images.remotePatterns in next.config.ts). Anything else renders unoptimized
// so an unexpected image host can never crash the page.
const OPTIMIZED_HOSTS = ['cdn-images-1.medium.com', 'miro.medium.com']

export function isOptimizableImage(src: string): boolean {
  try {
    return OPTIMIZED_HOSTS.includes(new URL(src).hostname)
  } catch {
    return false
  }
}

// First real image in a post's HTML: used as the cover when the RSS feed has
// no thumbnail. Skips Medium's 1x1 tracking pixel.
export function firstImageFromHtml(html: string): string | null {
  for (const match of html.matchAll(/<img\b[^>]*?\bsrc=["']([^"']+)["']/gi)) {
    const src = match[1]
    if (src.startsWith('https://') && !src.includes('/_/stat')) return src
  }
  return null
}

export function totalPages(postCount: number): number {
  return Math.max(1, Math.ceil(postCount / POSTS_PER_PAGE))
}

export function paginate<T>(items: T[], page: number): T[] {
  const start = (page - 1) * POSTS_PER_PAGE
  return items.slice(start, start + POSTS_PER_PAGE)
}

export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
