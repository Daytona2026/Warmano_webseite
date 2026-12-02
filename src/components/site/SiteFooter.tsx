import Link from 'next/link'
import { COMPANY, COMPANY_ADDRESS, FOOTER_LINKS } from '@/lib/site'
import CookieSettingsButton from '@/components/site/CookieSettingsButton'

const linkClass =
  'inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-ink hover:underline'

export default function SiteFooter() {
  return (
    <footer className="px-6 py-8 text-center text-fine-print text-pewter">
      <p>
        Warmano · eine Marke der {COMPANY}
        <span className="block md:inline">
          <span className="hidden md:inline"> · </span>
          {COMPANY_ADDRESS}
        </span>
      </p>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-5">
        {FOOTER_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <CookieSettingsButton className={linkClass} />
        </li>
      </ul>
    </footer>
  )
}
