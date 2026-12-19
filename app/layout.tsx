import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google'
import { bio, contact, skills } from '@/data/content'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })
const playfair = Playfair_Display({ variable: '--font-playfair', subsets: ['latin'] })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rajg.dev'
const title = 'Raj Gupta - Full-Stack AI Software Engineer'
const description =
  'Raj Gupta is a full-stack AI software engineer building backend systems, event-driven services, and LLM tooling (MCP servers, RAG pipelines) with Node.js, Next.js, Kafka, PostgreSQL, and AWS.'

export const metadata: Metadata = {
  title: {
    default: title,
    template: '%s | Raj Gupta',
  },
  description,
  keywords: [
    'Raj Gupta',
    'Raj Gupta software engineer',
    'Raj Gupta developer',
    'full-stack engineer',
    'AI engineer',
    'backend engineer',
    'MCP server developer',
    'RAG pipelines',
    'Node.js developer',
    'Next.js developer',
    'software engineer India',
  ],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: siteUrl },
  authors: [{ name: 'Raj Gupta', url: siteUrl }],
  creator: 'Raj Gupta',
  publisher: 'Raj Gupta',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    title,
    description,
    type: 'website',
    url: siteUrl,
    siteName: 'Raj Gupta',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#111113',
  colorScheme: 'dark',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Raj Gupta',
      url: siteUrl,
      jobTitle: 'Full-Stack AI Software Engineer',
      description,
      email: `mailto:${contact.email}`,
      image: `${siteUrl}/opengraph-image`,
      sameAs: [contact.github, contact.linkedin],
      knowsAbout: skills.map(s => s.name),
      worksFor: { '@type': 'Organization', name: bio.experience[0].company },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Chitkara University' },
      address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Raj Gupta',
      description,
      publisher: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en',
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-[#111113] text-white"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  )
}
