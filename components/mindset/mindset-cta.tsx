export default function MindsetCTA() {
  return (
    <section id="cta" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="rounded-3xl bg-sage-light overflow-hidden">
          <div className="px-10 py-16 lg:px-16 lg:py-20 flex flex-col lg:flex-row items-start lg:items-center gap-10 justify-between">
            <div className="flex flex-col gap-5 max-w-xl">
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
                Your mind is your most important tool.
              </h2>
              <p className="font-sans text-base text-muted-foreground leading-relaxed">
                Work one-on-one with a mindset coach to build the calm confidence, resilience, and emotional intelligence that turns opportunities into outcomes.
              </p>
            </div>

            <div className="flex flex-col gap-4 shrink-0">
              <button className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-8 py-4 text-sm font-sans font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
                Book a Mindset Session
              </button>
              {/* <p className="font-sans text-xs text-muted-foreground text-center">
                Complimentary 20-min discovery call included
              </p> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
