import data from '@/lib/data.json'

export default function WhyDifferentSection() {
  const { whyDifferent } = data.home

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-accent font-medium">
              {whyDifferent.label}
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
              {whyDifferent.headline}
            </h2>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              {whyDifferent.body}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {whyDifferent.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl bg-secondary border border-border p-8 flex flex-col gap-2"
              >
                <span className="font-serif text-4xl lg:text-5xl text-foreground">{stat.value}</span>
                <span className="font-sans text-sm text-muted-foreground leading-snug">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
