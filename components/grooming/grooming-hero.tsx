import Image from 'next/image'
import Link from 'next/link'
import data from '@/lib/data.json'

export default function GroomingHero() {
  const { hero } = data.grooming

  return (
    <section className="relative pt-18 min-h-[65vh] flex items-end overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/grooming-hero.png"
          alt="A professional refining their executive presence"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-background/65" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-20 w-full">
        <div className="max-w-2xl flex flex-col gap-5">
          <span className="inline-flex items-center rounded-full border border-border bg-background/70 backdrop-blur-sm px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-[0.15em] text-muted-foreground w-fit">
            {hero.label}
          </span>
          <h1 className="font-serif text-5xl lg:text-6xl text-foreground leading-[1.05] text-balance">
            {hero.headline}
          </h1>
          <p className="font-sans text-lg text-muted-foreground leading-relaxed max-w-lg">
            {hero.body}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="#coaches"
              className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-sans font-medium hover:opacity-90 transition-opacity"
            >
              Book a Session
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-sm text-foreground px-7 py-3.5 text-sm font-sans font-medium hover:bg-background transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
