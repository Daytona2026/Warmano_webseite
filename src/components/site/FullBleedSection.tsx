import { getImageProps } from 'next/image'
import { hasImage } from '@/lib/images'
import { cn } from '@/lib/utils'

type FullBleedSectionProps = {
  id?: string
  // Dateinamen ohne Endung, z. B. „hero-day“ → hero-day-desktop.jpg / hero-day-mobile.jpg
  image: string
  alt: string
  tone: 'day' | 'night'
  priority?: boolean
  // Bildausschnitt auf Mobil (Hochformat), damit das Gerät im Bild bleibt, z. B. '65% center'
  mobilePosition?: string
  title: React.ReactNode
  titleAs?: 'h1' | 'h2'
  subline: React.ReactNode
  children: React.ReactNode
}

export default function FullBleedSection({
  id,
  image,
  alt,
  tone,
  priority = false,
  mobilePosition = 'center',
  title,
  titleAs: Title = 'h2',
  subline,
  children,
}: FullBleedSectionProps) {
  const desktopFile = `${image}-desktop.jpg`
  const mobileFile = `${image}-mobile.jpg`
  const hasPhoto = hasImage(desktopFile) && hasImage(mobileFile)

  return (
    <section
      id={id}
      className={cn(
        'relative flex h-svh min-h-160 flex-col overflow-hidden',
        tone === 'day' ? 'bg-placeholder-day text-ink' : 'bg-placeholder-night text-on-dark',
      )}
    >
      {hasPhoto && (
        <Photo
          desktop={desktopFile}
          mobile={mobileFile}
          alt={alt}
          priority={priority}
          mobilePosition={mobilePosition}
        />
      )}

      <div className="relative px-6 pt-[15svh] text-center">
        <Title className="text-hero-title-mobile md:text-hero-title">{title}</Title>
        <p className={cn('mt-1.5 text-hero-sub', tone === 'day' ? 'text-graphite' : 'text-on-dark-muted')}>{subline}</p>
      </div>

      <div className="relative mt-auto flex flex-col gap-4 px-6 pb-16 md:flex-row md:justify-center md:gap-6 md:[&>*]:min-w-60">
        {children}
      </div>
    </section>
  )
}

function Photo({
  desktop,
  mobile,
  alt,
  priority,
  mobilePosition,
}: {
  desktop: string
  mobile: string
  alt: string
  priority: boolean
  mobilePosition: string
}) {
  const common = {
    alt,
    fill: true,
    sizes: '100vw',
    ...(priority ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {}),
  }
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: `/images/${desktop}` })
  const { props: mobileProps } = getImageProps({ ...common, src: `/images/${mobile}` })

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes="100vw" />
      <img
        {...mobileProps}
        alt={alt}
        style={{ ...mobileProps.style, '--mobile-position': mobilePosition } as React.CSSProperties}
        className="object-cover [object-position:var(--mobile-position)] md:object-center"
      />
    </picture>
  )
}
