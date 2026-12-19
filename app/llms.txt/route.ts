import { bio, contact, projects, skills } from '@/data/content'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rajg.dev'

// llms.txt — a plain-markdown summary of the site for AI assistants and
// answer engines (ChatGPT, Claude, Perplexity, Google AI Overviews).
export async function GET() {
  let posts: { slug: string; title: string; excerpt: string }[] = []
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const { getPosts } = await import('@/lib/supabase')
    posts = await getPosts().catch(() => [])
  }

  const body = `# Raj Gupta

> Raj Gupta is a full-stack AI software engineer based in ${bio.currently.location}. He builds backend systems, event-driven services, and LLM tooling (MCP servers, RAG pipelines). Currently ${bio.experience[0].role} at ${bio.experience[0].company}. ${bio.currently.status}.

## About
${bio.paragraph.join(' ')}

## Experience
${bio.experience.map(e => `- ${e.role}, ${e.company} (${e.period}): ${e.detail}`).join('\n')}

## Education
- ${bio.education}

## Skills
${skills.map(s => s.name).join(', ')}

## Projects
${projects.map(p => `- ${p.name}: ${p.description}${'url' in p && p.url ? ` (${p.url})` : ''}`).join('\n')}

## Links
- [Portfolio](${siteUrl})
- [Blog](${siteUrl}/blog)
- [GitHub](${contact.github})
- [LinkedIn](${contact.linkedin})
- Email: ${contact.email}
${posts.length ? `\n## Blog posts\n${posts.map(p => `- [${p.title}](${siteUrl}/blog/${p.slug}): ${p.excerpt}`).join('\n')}\n` : ''}`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
