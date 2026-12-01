import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import { getBlogPosts, type BlogPost } from '@/lib/odoo'

export const metadata: Metadata = {
  title: 'Ratgeber | Warmano',
  description: 'Wissenswertes rund um Wartung, Effizienz und Pflege von Wärmepumpen.',
}

export const revalidate = 300 // Beiträge kommen aus Odoo, alle 5 Minuten neu laden

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim()
}

function excerpt(content: string, maxLength = 160): string {
  const text = stripHtml(content)
  return text.length <= maxLength ? text : `${text.substring(0, maxLength).trim()} …`
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function BlogPage() {
  const result = await getBlogPosts(50, 0)
  const posts = result.posts || []

  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-180">
          <h1 className="text-section-title text-ink">Ratgeber</h1>
          <p className="mt-4 text-body-lg text-graphite">
            Wissenswertes rund um Wartung, Effizienz und Pflege von Wärmepumpen.
          </p>

          {posts.length > 0 ? (
            <ul className="mt-12 border-t border-line-soft">
              {posts.map((post) => (
                <PostItem key={post.id} post={post} />
              ))}
            </ul>
          ) : (
            <p className="mt-12 text-body-lg text-pewter">Hier erscheinen bald die ersten Beiträge.</p>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

function PostItem({ post }: { post: BlogPost }) {
  const date = post.published_date || post.create_date
  const meta = [formatDate(date), post.author_name, post.tag_ids?.map((tag) => tag.name).join(', ')]
    .filter(Boolean)
    .join(' · ')

  return (
    <li className="border-b border-line-soft">
      <Link href={`/blog/${post.slug}`} className="group block py-8">
        <p className="text-fine-print text-pewter">{meta}</p>
        <h2 className="mt-2 text-card-title text-ink underline-offset-4 group-hover:underline">{post.name}</h2>
        <p className="mt-2 text-body-lg text-graphite">
          {post.subtitle || post.website_meta_description || excerpt(post.content)}
        </p>
      </Link>
    </li>
  )
}
