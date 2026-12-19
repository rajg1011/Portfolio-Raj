import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function pageHref(page: number) {
  return page <= 1 ? '/blog' : `/blog/page/${page}`
}

// 1 … 4 5 [6] 7 8 … 20 — always show first, last, and two either side of current.
function pageList(current: number, total: number): (number | 'gap')[] {
  const pages: (number | 'gap')[] = []
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - current) <= 2) {
      pages.push(p)
    } else if (pages[pages.length - 1] !== 'gap') {
      pages.push('gap')
    }
  }
  return pages
}

const base = 'inline-flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm transition-colors'

export function Pagination({ current, total }: { current: number; total: number }) {
  if (total <= 1) return null

  return (
    <nav aria-label="Blog pages" className="mt-12 flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
      {current > 1 ? (
        <Link href={pageHref(current - 1)} rel="prev" className={`${base} gap-1 text-zinc-300 hover:bg-white/5 hover:text-white`}>
          <ChevronLeft size={16} /> <span className="hidden sm:inline">Prev</span>
        </Link>
      ) : (
        <span className={`${base} gap-1 text-zinc-700`} aria-disabled="true">
          <ChevronLeft size={16} /> <span className="hidden sm:inline">Prev</span>
        </span>
      )}

      {pageList(current, total).map((p, i) =>
        p === 'gap' ? (
          <span key={`gap-${i}`} className="px-1 text-zinc-600">…</span>
        ) : p === current ? (
          <span key={p} aria-current="page" className={`${base} bg-accent font-semibold text-black`}>
            {p}
          </span>
        ) : (
          <Link key={p} href={pageHref(p)} aria-label={`Page ${p}`} className={`${base} text-zinc-300 hover:bg-white/5 hover:text-white`}>
            {p}
          </Link>
        )
      )}

      {current < total ? (
        <Link href={pageHref(current + 1)} rel="next" className={`${base} gap-1 text-zinc-300 hover:bg-white/5 hover:text-white`}>
          <span className="hidden sm:inline">Next</span> <ChevronRight size={16} />
        </Link>
      ) : (
        <span className={`${base} gap-1 text-zinc-700`} aria-disabled="true">
          <span className="hidden sm:inline">Next</span> <ChevronRight size={16} />
        </span>
      )}
    </nav>
  )
}
