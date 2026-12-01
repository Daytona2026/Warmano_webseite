'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Gift, Sparkles, ArrowRight, LogIn } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Wartung', href: '/#ablauf', isSection: false },
  { name: 'Pakete', href: '/#pakete', isSection: false },
  { name: 'Notdienst', href: '/#notdienst', isSection: false },
  { name: 'Blog', href: '/blog', isSection: false },
]

export default function Header() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  // Buchung liegt jetzt auf /buchen
  const scrollToBooking = () => {
    setIsOpen(false)
    router.push('/buchen')
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-warmano-black/95 backdrop-blur-lg border-b border-warmano-gray-800'
          : 'bg-transparent'
      )}
    >
      <Container>
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <span className="text-2xl font-bold text-warmano-white tracking-tight group-hover:text-warmano-orange transition-colors">
              WARMANO
              <span className="text-warmano-orange group-hover:text-warmano-white transition-colors">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              item.isSection ? (
                <button
                  key={item.name}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href)
                  }}
                  className="text-sm font-medium text-warmano-gray-400 hover:text-warmano-white transition-colors cursor-pointer"
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-warmano-gray-400 hover:text-warmano-white transition-colors"
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+498999951433"
              className="flex items-center gap-2 text-sm text-warmano-gray-400 hover:text-warmano-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>089 99 95 14-133</span>
            </a>
            <a
              href="https://warmano.odoo.com/web/login"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-warmano-gray-400 hover:text-warmano-orange transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </a>
            <Button size="sm" onClick={scrollToBooking} className="shadow-glow-orange hover:shadow-glow-orange-lg transition-shadow">
              Jetzt buchen
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 text-warmano-gray-400 hover:text-warmano-white transition-colors cursor-pointer"
            onClick={(e) => {
              e.preventDefault()
              setIsOpen(!isOpen)
            }}
            aria-label="Menü"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-warmano-black/95 backdrop-blur-lg border-b border-warmano-gray-800 overflow-hidden"
          >
            <Container className="py-4">
              <div className="flex flex-col gap-1">
                {navigation.map((item) => (
                  item.isSection ? (
                    <button
                      key={item.name}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(item.href)
                      }}
                      className="py-3 text-left text-warmano-gray-300 hover:text-warmano-white transition-colors cursor-pointer"
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="py-3 text-left text-warmano-gray-300 hover:text-warmano-white transition-colors"
                    >
                      {item.name}
                    </Link>
                  )
                ))}
                <hr className="my-2 border-warmano-gray-800" />
                <a
                  href="tel:+498999951433"
                  className="flex items-center gap-2 py-3 text-warmano-gray-400 hover:text-warmano-orange transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  089 99 95 14-133
                </a>
                <a
                  href="https://warmano.odoo.com/web/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-3 text-warmano-gray-400 hover:text-warmano-orange transition-colors"
                >
                  <LogIn className="w-5 h-5" />
                  Kundenportal Login
                </a>
                <Button className="mt-2 shadow-glow-orange" onClick={scrollToBooking}>
                  Jetzt buchen
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
