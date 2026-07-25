import Link from 'next/link'
import { Calendar, Clock, MapPin } from 'lucide-react'
import data from '@/lib/data.json'

const typeColors: Record<string, string> = {
  Mastermind: 'bg-sage-light text-sage',
  Workshop: 'bg-[oklch(0.92_0.04_230)] text-dusty-blue',
  Networking: 'bg-[oklch(0.93_0.04_45)] text-terracotta',
}

export default function FeaturedEventsSection() {
  const { featuredEvents } = data.home

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
              Coming Up
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1]">
              Featured Events
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            View all events <span>&rarr;</span>
          </Link>
        </div>

        {/* Event cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <div
              key={event.id}
              className="rounded-3xl border border-border bg-card overflow-hidden flex flex-col group hover:shadow-lg transition-shadow duration-300"
            >
              {/* Type badge */}
              <div className="px-6 pt-6 pb-0">
                <span className={`inline-flex rounded-full px-3.5 py-1 text-xs font-sans font-semibold ${typeColors[event.type] || 'bg-secondary text-muted-foreground'}`}>
                  {event.type}
                </span>
              </div>

              <div className="p-6 flex flex-col gap-4 flex-1">
                <h3 className="font-serif text-2xl text-foreground leading-snug">{event.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">
                  {event.description}
                </p>

                {/* Meta */}
                <div className="flex flex-col gap-2 pt-2 border-t border-border">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar size={14} strokeWidth={1.5} />
                    <span className="font-sans text-xs">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock size={14} strokeWidth={1.5} />
                    <span className="font-sans text-xs">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin size={14} strokeWidth={1.5} />
                    <span className="font-sans text-xs">{event.location}</span>
                  </div>
                </div>

                <Link
                  href="/events"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-background text-foreground px-5 py-2.5 text-sm font-sans font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                >
                  Reserve Spot
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
