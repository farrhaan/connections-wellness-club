import data from '@/lib/data.json'

export default function TestimonialsSection() {
  const { testimonials } = data.home

  return (
    <section className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-3 mb-14 max-w-xl">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Founder Stories
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
            What founders say.
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-3xl bg-background border border-border p-8 lg:p-10 flex flex-col gap-6"
            >
              {/* Quote mark */}
              <span className="font-serif text-5xl text-sage leading-none select-none">&ldquo;</span>

              <p className="font-sans text-base text-foreground leading-relaxed flex-1">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <span className="font-serif text-sm text-foreground">{t.name[0]}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-sm font-semibold text-foreground">{t.name}</span>
                  <span className="font-sans text-xs text-muted-foreground">{t.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
