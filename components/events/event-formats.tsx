import { Brain, Lightbulb, Zap, Coffee } from 'lucide-react'
import data from '@/lib/data.json'

const iconMap: Record<string, React.ReactNode> = {
  brain: <Brain size={20} strokeWidth={1.5} />,
  lightbulb: <Lightbulb size={20} strokeWidth={1.5} />,
  zap: <Zap size={20} strokeWidth={1.5} />,
  coffee: <Coffee size={20} strokeWidth={1.5} />,
}

export default function EventFormats() {
  const { formats } = data.events

  return (
    <section className="py-24 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-3 mb-12">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Event Formats
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
            Four ways to learn and connect.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {formats.map((format) => (
            <div
              key={format.id}
              className="rounded-3xl bg-background border border-border p-7 flex flex-col gap-5"
            >
              <div className="w-10 h-10 rounded-2xl bg-sage-light flex items-center justify-center text-sage">
                {iconMap[format.icon]}
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="font-serif text-xl text-foreground leading-snug">{format.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{format.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
