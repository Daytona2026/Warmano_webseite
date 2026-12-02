import Link from 'next/link'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'photo'

export const buttonBase =
  'inline-flex min-h-11 items-center justify-center rounded-sm px-5 py-3 text-center text-button transition-colors'

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'bg-ash text-graphite hover:bg-line-soft',
  // Nur über Fotos: heller Glas-Button
  photo: 'bg-button-on-photo text-graphite backdrop-blur-sm hover:bg-ash',
}

type ButtonLinkProps = {
  href: string
  variant?: ButtonVariant
  className?: string
  children: React.ReactNode
}

export default function ButtonLink({ href, variant = 'primary', className, children }: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(buttonBase, buttonVariants[variant], className)}>
      {children}
    </Link>
  )
}
