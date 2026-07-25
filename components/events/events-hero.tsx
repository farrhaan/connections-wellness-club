import Image from 'next/image'
import data from '@/lib/data.json'

export default function EventsHero() {
  const { hero } = data.events

  return (
    <section className="relative pt-18 min-h-[60vh] flex items-end overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/events-hero.png"
          alt="Founders connecting at a Connections event"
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
        </div>
      </div>
    </section>
  )
}
