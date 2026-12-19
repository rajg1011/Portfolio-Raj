'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { ArrowDown, Download, Play, X } from 'lucide-react'
import { TypewriterText } from '@/components/ui/TypewriterText'
import { Modal } from '@/components/ui/Modal'

const heroStrings = [
  'Backend Engineering',
  'AI Product Engineering',
  'Event-Driven Systems',
  'API & Integration Work',
]

const YOUTUBE_VIDEO_ID = 'jUy0fmhWCiE'
const RESUME_DRIVE_ID = '1YD-CF2TtwU_V71oRArbu0fIYDzlXeP0E'

const btnPrimary =
  'inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#E8B84B] text-black text-[11px] tracking-[0.22em] uppercase font-semibold hover:bg-[#d4a43e] transition-colors'
const btnGhost =
  'inline-flex items-center justify-center gap-2 px-8 py-3 border border-white/30 text-white text-[11px] tracking-[0.22em] uppercase font-semibold hover:border-white hover:bg-white/5 transition-colors'

export function Hero() {
  const [modal, setModal] = useState<'video' | 'resume' | null>(null)
  const close = useCallback(() => setModal(null), [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-20"
    >
      {/* Background image */}
      <Image
        src="/ghibli-hero-section.png"
        alt="Raj Gupta"
        fill
        preload
        style={{ objectFit: 'contain', objectPosition: 'center center', filter: 'saturate(0.5) brightness(0.75)' }}
      />
      {/* Vignette overlay — darker at edges, lighter in center */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.75) 75%, rgba(0,0,0,0.92) 100%)' }} />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="text-[11px] tracking-[0.45em] uppercase text-zinc-400 mb-6">
          Raj Gupta - Full-Stack AI Engineer
        </p>

        <h1 className="font-[family-name:var(--font-playfair)] font-bold leading-[1.05] mb-8">
          <span className="block text-[clamp(3.5rem,10vw,7rem)] text-white">
            I build things
          </span>
          <span className="block text-[clamp(3.5rem,10vw,7rem)] text-white/60">
            for the web.
          </span>
        </h1>

        <p className="font-[family-name:var(--font-playfair)] text-[#E8B84B] text-xl md:text-2xl mb-4">
          <TypewriterText strings={heroStrings} />
        </p>

        <p className="text-sm md:text-[15px] text-zinc-400 mb-10 max-w-md mx-auto leading-relaxed">
           Software engineer working on backend systems and the LLM tooling on top of them.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button type="button" onClick={() => setModal('video')} className={btnPrimary}>
            <Play size={12} fill="currentColor" /> Watch Intro
          </button>
          <button type="button" onClick={() => setModal('resume')} className={btnGhost}>
            Resume
          </button>
        </div>
      </div>

      {/* Video modal — vertical 9:16, sized to fit both viewport width and height */}
      <Modal
        open={modal === 'video'}
        onClose={close}
        label="Intro video"
        className="aspect-[9/16] w-[min(92vw,calc(85dvh*9/16))] rounded-lg"
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
          title="Intro video"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
        <button
          type="button"
          onClick={close}
          aria-label="Close video"
          className="absolute top-2 right-2 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
        >
          <X size={18} />
        </button>
      </Modal>

      {/* Resume modal — preview with download & close */}
      <Modal
        open={modal === 'resume'}
        onClose={close}
        label="Resume"
        className="flex flex-col w-full max-w-4xl h-[90dvh] rounded-lg"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <span className="text-[11px] tracking-[0.3em] uppercase text-zinc-400">Resume</span>
          <div className="flex items-center gap-2">
            <a
              href={`https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`}
              className="inline-flex items-center gap-2 bg-[#E8B84B] px-4 py-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-black hover:bg-[#d4a43e]"
            >
              <Download size={14} /> <span className="hidden sm:inline">Download</span>
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Close resume"
              className="inline-flex items-center gap-2 border border-white/30 px-4 py-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-white hover:border-white"
            >
              <X size={14} /> <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>
        <iframe
          src={`https://drive.google.com/file/d/${RESUME_DRIVE_ID}/preview`}
          title="Resume preview"
          className="flex-1 w-full bg-white"
        />
      </Modal>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 hidden [@media(pointer:fine)]:flex flex-col items-center gap-2 text-zinc-500">
        <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  )
}
