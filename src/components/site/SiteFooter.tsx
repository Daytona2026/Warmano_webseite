import Link from 'next/link'
import { COMPANY, COMPANY_ADDRESS, FOOTER_LINKS } from '@/lib/site'

export default function SiteFooter() {
  return (
    <footer className="px-6 py-8 text-center text-fine-print text-pewter">
      <p>
        Warmano · eine Marke der {COMPANY} · {COMPANY_ADDRESS}
      </p>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-5">
        {FOOTER_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  )
}
