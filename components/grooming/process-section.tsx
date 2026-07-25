import data from '@/lib/data.json'

export default function ProcessSection() {
  const { process } = data.grooming

  return (
    <section className="py-24 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-3 mb-14">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            The Process
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance max-w-xl">
            How we work together.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {process.map((step, i) => (
            <div key={step.step} className="relative flex flex-col gap-5">
              {/* Connector line (desktop only) */}
              {i < process.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(100%-0px)] w-full h-px bg-border z-10" style={{ left: 'calc(50% + 2rem)', width: 'calc(100% - 4rem)' }} />
              )}

              <div className="rounded-3xl bg-background border border-border p-8 flex flex-col gap-4">
                <span className="font-serif text-4xl text-border">{step.step}</span>
                <h3 className="font-serif text-2xl text-foreground">{step.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
