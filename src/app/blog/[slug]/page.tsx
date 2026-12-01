import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import ButtonLink from '@/components/site/ButtonLink'
import { getBlogPost, getBlogPosts } from '@/lib/odoo'

export const revalidate = 300 // Beiträge kommen aus Odoo, alle 5 Minuten neu laden

interface PageProps {
  params: Promise<{ slug: string }>
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim()
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

function readTime(content: string): number {
  return Math.max(1, Math.ceil(stripHtml(content).split(/\s+/).length / 200))
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params
  const result = await getBlogPost(slug)

  if (!result.success || !result.post) {
    return { title: 'Beitrag nicht gefunden | Warmano' }
  }

  const post = result.post
  const description = post.website_meta_description || stripHtml(post.content).substring(0, 160)

  return {
    title: `${post.website_meta_title || post.name} | Warmano`,
    description,
    openGraph: {
      title: post.website_meta_title || post.name,
      description,
      type: 'article',
      publishedTime: post.published_date || post.create_date,
      modifiedTime: post.write_date,
    },
  }
}

export async function generateStaticParams() {
  const result = await getBlogPosts(100, 0)
  if (!result.success || !result.posts) return []
  return result.posts.map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage(props: PageProps) {
  const { slug } = await props.params
  const result = await getBlogPost(slug)

  if (!result.success || !result.post) {
    notFound()
  }

  const post = result.post
  const url = `https://warmano.de/blog/${post.slug}`
  const meta = [
    formatDate(post.published_date || post.create_date),
    post.author_name,
    `${readTime(post.content)} Min. Lesezeit`,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <article className="mx-auto max-w-180">
          <Link href="/blog" className="text-body text-pewter underline-offset-4 hover:text-ink hover:underline">
            Ratgeber
          </Link>
          <h1 className="mt-4 text-section-title text-ink">{post.name}</h1>
          {post.subtitle && <p className="mt-4 text-body-lg text-graphite">{post.subtitle}</p>}
          <p className="mt-4 text-fine-print text-pewter">{meta}</p>

          {/* Inhalt aus Odoo (gepflegt im Odoo-Website-Blog) */}
          <div
            className="prose-warmano mt-10 border-t border-line-soft pt-10"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <p className="mt-12 text-body text-pewter">
            Teilen:{' '}
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline-offset-4 hover:underline"
            >
              LinkedIn
            </a>{' '}
            ·{' '}
            <a
              href={`mailto:?subject=${encodeURIComponent(post.name)}&body=${encodeURIComponent(url)}`}
              className="text-ink underline-offset-4 hover:underline"
            >
              E-Mail
            </a>
          </p>
        </article>

        <section className="mx-auto mt-16 flex max-w-180 flex-col items-center rounded-sm bg-ash px-6 py-12 text-center">
          <h2 className="text-section-title text-ink">Wärmepumpen-Wartung</h2>
          <p className="mt-2 text-hero-sub text-graphite">Ab 249 € im Jahr · Termin in 1 bis 10 Tagen · Alle Marken</p>
          <ButtonLink href="/#pakete" className="mt-6 w-full md:w-auto md:min-w-60">
            Mitglied werden
          </ButtonLink>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
