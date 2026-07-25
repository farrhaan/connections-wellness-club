import data from '@/lib/data.json'

export default function BenefitsGrid() {
  const { benefits } = data.grooming

  return (
    <section className="py-24 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-3 mb-14">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            What You Gain
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance max-w-xl">
            The outcomes that matter.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.title}
              className={`rounded-3xl p-8 lg:p-10 flex flex-col gap-4 ${i % 2 === 0 ? 'bg-secondary border border-border' : 'bg-sage-light'}`}
            >
              <h3 className="font-serif text-2xl lg:text-3xl text-foreground">{benefit.title}</h3>
              <p className="font-sans text-base text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
