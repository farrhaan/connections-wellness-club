'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Calendar, Clock, MapPin, Users } from 'lucide-react'
import data from '@/lib/data.json'

const categoryColors: Record<string, string> = {
  Mastermind: 'bg-sage-light text-sage',
  Workshop: 'bg-[oklch(0.92_0.04_230)] text-dusty-blue',
  Networking: 'bg-[oklch(0.93_0.04_45)] text-terracotta',
  'Speed Collaboration': 'bg-[oklch(0.93_0.03_280)] text-[oklch(0.45_0.08_280)]',
}

const eventImages: Record<string, string> = {
  e1: '/images/event-mastermind.png',
  e2: '/images/event-workshop.png',
  e3: '/images/event-mixer.png',
  e4: '/images/event-workshop.png',
  e5: '/images/event-mixer.png',
  e6: '/images/event-mastermind.png',
}

export default function UpcomingEvents() {
  const { upcomingEvents, filters } = data.events
  const [active, setActive] = useState('All')

  // const filtered = upcomingEvents.filter((e) => {
  //   if (active === 'All') return true
  //   return e.format === active || e.category === active
  // })

  const filtered: any[] = []

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-3 mb-10">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Upcoming Events
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1]">
            Find your next opportunity.
          </h2>
        </div>

        {/* Filter chips */}
        {filtered.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`rounded-full px-5 py-2 text-sm font-sans font-medium border transition-all duration-200 ${active === f
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground border-border hover:border-foreground hover:text-foreground'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>)}

        {/* Event grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((event) => (
            <div
              key={event.id}
              className="rounded-3xl border border-border bg-card overflow-hidden flex flex-col group hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={eventImages[event.id] || '/images/events-hero.png'}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex rounded-full px-3.5 py-1 text-xs font-sans font-semibold backdrop-blur-sm ${categoryColors[event.category] || 'bg-secondary text-muted-foreground'}`}>
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col gap-4 flex-1">
                <h3 className="font-serif text-2xl text-foreground leading-snug">{event.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">
                  {event.description}
                </p>

                {/* Meta */}
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar size={13} strokeWidth={1.5} />
                    <span className="font-sans text-xs">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock size={13} strokeWidth={1.5} />
                    <span className="font-sans text-xs">{event.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin size={13} strokeWidth={1.5} />
                    <span className="font-sans text-xs">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Users size={13} strokeWidth={1.5} />
                    <span className="font-sans text-xs">{event.capacity}</span>
                  </div>
                </div>

                <button className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-sans font-medium hover:opacity-90 transition-opacity">
                  Register
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-sans text-muted-foreground">{"More Events Coming Soon!"}</p>
          </div>
        )}
      </div>
    </section>
  )
}
