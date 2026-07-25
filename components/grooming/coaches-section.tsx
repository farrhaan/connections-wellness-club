import data from '@/lib/data.json'

export default function CoachesSection() {
  const { coaches } = data.grooming

  return (
    <section id="coaches" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-3 mb-14">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            1-on-1 Coaching
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
            Work with our coaches.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {coaches.map((coach) => (
            <div
              key={coach.id}
              className="rounded-3xl bg-background border border-border p-8 flex flex-col gap-5"
            >
              {/* Avatar placeholder */}
              <div className="w-16 h-16 rounded-full bg-secondary border border-border flex items-center justify-center">
                <span className="font-serif text-2xl text-foreground">{coach.name[0]}</span>
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-xl text-foreground">{coach.name}</h3>
                <span className="font-sans text-xs text-muted-foreground uppercase tracking-[0.12em]">{coach.title}</span>
              </div>

              <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">{coach.bio}</p>

              {/* Specialties */}
              <div className="flex flex-wrap gap-2">
                {coach.specialties.map((s) => (
                  <span key={s} className="inline-flex rounded-full bg-sage-light text-sage px-3 py-1 text-xs font-sans font-medium">
                    {s}
                  </span>
                ))}
              </div>

              <button className="inline-flex items-center justify-center rounded-full border border-border text-foreground px-5 py-2.5 text-sm font-sans font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200">
                Book Session
              </button>
            </div>
          ))}
        </div>

        {/* Booking placeholder */}
        <div className="rounded-3xl bg-secondary border border-border p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-lg">
            <h3 className="font-serif text-3xl text-foreground leading-snug">Ready to begin?</h3>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              Book a complimentary discovery call and we&apos;ll match you with the right coach for your goals.
            </p>
          </div>
          <div className="flex flex-col gap-3 items-start lg:items-end shrink-0">
            <div className="rounded-2xl bg-background border border-border px-6 py-4 text-center">
              <span className="font-sans text-xs text-muted-foreground uppercase tracking-[0.12em] block mb-1">Sessions from</span>
              <span className="font-serif text-3xl text-foreground">$150</span>
            </div>
            <button className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-sans font-medium hover:opacity-90 transition-opacity">
              View Calendar &amp; Book
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
