import { Check } from 'lucide-react'
import data from '@/lib/data.json'

const bgColors = [
  'bg-sage-light',
  'bg-[oklch(0.92_0.04_230)]',
  'bg-[oklch(0.93_0.04_45)]',
  'bg-secondary',
  'bg-sage-light',
  'bg-[oklch(0.92_0.04_230)]',
]

export default function ServicesSection() {
  const { services } = data.grooming

  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-3 mb-14">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            What We Offer
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance max-w-xl">
            Six dimensions of professional presence.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`${bgColors[i % bgColors.length]} rounded-3xl p-8 flex flex-col gap-6`}
            >
              <h3 className="font-serif text-2xl text-foreground leading-snug">{service.title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">
                {service.description}
              </p>
              <ul className="flex flex-col gap-2">
                {service.details.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check size={14} className="text-primary mt-0.5 shrink-0" strokeWidth={2} />
                    <span className="font-sans text-sm text-foreground">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
