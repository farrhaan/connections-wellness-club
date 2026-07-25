import { Smile, Shield, Wind, Leaf, Heart, BookOpen } from 'lucide-react'
import data from '@/lib/data.json'

const iconMap: Record<string, React.ReactNode> = {
  smile: <Smile size={22} strokeWidth={1.5} />,
  shield: <Shield size={22} strokeWidth={1.5} />,
  wind: <Wind size={22} strokeWidth={1.5} />,
  leaf: <Leaf size={22} strokeWidth={1.5} />,
  heart: <Heart size={22} strokeWidth={1.5} />,
  book: <BookOpen size={22} strokeWidth={1.5} />,
}

const iconBg = [
  'bg-sage-light text-sage',
  'bg-[oklch(0.92_0.04_230)] text-dusty-blue',
  'bg-[oklch(0.93_0.04_45)] text-terracotta',
  'bg-sage-light text-sage',
  'bg-[oklch(0.93_0.04_45)] text-terracotta',
  'bg-[oklch(0.92_0.04_230)] text-dusty-blue',
]

export default function WellnessPillars() {
  const { pillars } = data.mindset

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-3 mb-14">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Wellness Pillars
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance max-w-xl">
            Six pillars of founder wellbeing.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.id}
              className="rounded-3xl bg-secondary border border-border p-8 flex flex-col gap-5 group hover:shadow-md transition-shadow duration-300"
            >
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${iconBg[i % iconBg.length]}`}>
                {iconMap[pillar.icon]}
              </div>
              <h3 className="font-serif text-2xl text-foreground leading-snug">{pillar.title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
