import Image from 'next/image'
import data from '@/lib/data.json'

export default function AboutSection() {
  const { about } = data.home

  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden aspect-[4/3] relative">
            <Image
              src="/images/about.png"
              alt="Connecxions Wellness Club founder"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="flex flex-col gap-6">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
              About Us
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
              {about.headline}
            </h2>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              {about.story}
            </p>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              {about.mission}
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="font-serif text-2xl text-foreground mb-8 text-center">Prepare &rarr; Connect &rarr; Grow</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.timeline.map((item, i) => (
              <div key={item.step} className="flex flex-col gap-4 rounded-3xl bg-background border border-border p-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-sans text-xs font-bold">
                    {i + 1}
                  </div>
                  <span className="font-serif text-xl text-foreground">{item.step}</span>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="flex flex-col gap-3 mb-10">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
              Our Values
            </span>
            <h3 className="font-serif text-3xl text-foreground">What we stand for.</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {about.values.map((value) => (
              <div key={value.title} className="rounded-3xl bg-background border border-border p-7 flex flex-col gap-3">
                <span className="font-serif text-xl text-foreground">{value.title}</span>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
