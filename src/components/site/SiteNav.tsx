'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

const SCROLL_THRESHOLD = 80

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 text-ink transition-colors',
          scrolled ? 'bg-glass backdrop-blur-lg' : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-14 max-w-350 items-center justify-between px-6 md:px-8">
          <Link href="/" className="text-lg font-semibold tracking-[6px]" aria-label="Warmano Startseite">
            WARMANO
          </Link>

          <nav aria-label="Hauptnavigation" className="hidden md:block">
            <ul className="flex gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-sm px-3.5 text-nav transition-colors hover:bg-ink/6"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-sm md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Menü öffnen"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menü"
          className="fixed inset-0 z-50 flex flex-col bg-canvas md:hidden"
        >
          <div className="flex h-14 items-center justify-end px-6">
            <button
              type="button"
              className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-sm"
              aria-label="Menü schließen"
              onClick={() => setMenuOpen(false)}
              autoFocus
            >
              <X size={24} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <nav aria-label="Hauptnavigation mobil" className="px-6 pt-4">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-12 items-center rounded-sm px-3 text-body-lg font-medium text-ink transition-colors hover:bg-ink/6"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  )
}
