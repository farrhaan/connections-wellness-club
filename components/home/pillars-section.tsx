import Link from 'next/link'
import { Star, Heart, Users } from 'lucide-react'
import data from '@/lib/data.json'

const iconMap: Record<string, React.ReactNode> = {
  star: <Star size={22} strokeWidth={1.5} />,
  heart: <Heart size={22} strokeWidth={1.5} />,
  users: <Users size={22} strokeWidth={1.5} />,
}

const cardColors = [
  { bg: 'bg-sage-light', icon: 'text-sage', label: 'text-sage' },
  { bg: 'bg-[oklch(0.92_0.04_230)]', icon: 'text-dusty-blue', label: 'text-dusty-blue' },
  { bg: 'bg-[oklch(0.93_0.04_45)]', icon: 'text-terracotta', label: 'text-terracotta' },
]

export default function PillarsSection() {
  const { pillars } = data.home

  return (
    <section className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-14 max-w-xl">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            The Three Pillars
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
            Three paths. One destination.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const colors = cardColors[i]
            return (
              <div
                key={pillar.id}
                className={`${colors.bg} rounded-3xl p-8 lg:p-10 flex flex-col gap-6 group`}
              >
                {/* Icon + label */}
                <div className="flex items-center gap-3">
                  <div className={`${colors.icon}`}>{iconMap[pillar.icon]}</div>
                  <span className={`font-sans text-xs uppercase tracking-[0.18em] font-semibold ${colors.label}`}>
                    {pillar.label}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-3 flex-1">
                  <h3 className="font-serif text-2xl lg:text-3xl text-foreground leading-tight">{pillar.title}</h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                </div>

                {/* CTA */}
                <Link
                  href={pillar.cta.href}
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-foreground hover:gap-3 transition-all duration-200 group/link"
                >
                  {pillar.cta.label}
                  <span className="transition-transform group-hover/link:translate-x-1">&rarr;</span>
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
