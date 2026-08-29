import Link from 'next/link'
import Image from 'next/image'
import data from '@/lib/data.json'

export default function HeroSection() {
  const { hero } = data.home

  return (
    <section className="relative min-h-screen flex items-center pt-18 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="A confident young professional in a warm, minimalist workspace"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32 w-full">
        <div className="max-w-2xl flex flex-col gap-7">
          {/* Label */}
          <span className="inline-flex items-center rounded-full border border-border bg-background/70 backdrop-blur-sm px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-[0.15em] text-muted-foreground w-fit">
            Founder Wellness Platform
          </span>

          {/* Headline */}
          <h1 className="font-serif text-5xl lg:text-7xl text-foreground leading-[1.05] text-balance">
            {hero.headline}
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-lg text-muted-foreground leading-relaxed max-w-xl">
            {hero.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {/* <Link
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-sans font-medium hover:opacity-90 transition-opacity duration-200"
            >
              {hero.primaryCta.label}
            </Link> */}
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-sm text-foreground px-7 py-3.5 text-sm font-sans font-medium hover:bg-background transition-colors duration-200"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground">Scroll</span>
        <div className="w-px h-10 bg-border animate-pulse" />
      </div>
    </section>
  )
}
