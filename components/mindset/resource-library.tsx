import { FileText, Headphones, CheckSquare, BookOpen } from 'lucide-react'
import data from '@/lib/data.json'

const typeIcons: Record<string, React.ReactNode> = {
  'Audio Guide': <Headphones size={16} strokeWidth={1.5} />,
  'PDF': <FileText size={16} strokeWidth={1.5} />,
  'Checklist': <CheckSquare size={16} strokeWidth={1.5} />,
  'Journal': <BookOpen size={16} strokeWidth={1.5} />,
}

export default function ResourceLibrary() {
  const { resources } = data.mindset

  return (
    <section id="resources" className="py-24 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-3 mb-14">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Resource Library
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance max-w-xl">
            Tools for every moment.
          </h2>
          <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-md">
            Practical resources designed to support your preparation, mindset, and growth.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="rounded-3xl bg-background border border-border p-7 flex flex-col gap-5 relative overflow-hidden"
            >
              {/* Coming soon overlay */}
              <div className="absolute top-5 right-5">
                <span className="inline-flex rounded-full bg-beige border border-border px-3 py-1 text-xs font-sans font-medium text-muted-foreground">
                  {resource.status}
                </span>
              </div>

              {/* Type icon */}
              <div className="w-10 h-10 rounded-2xl bg-sage-light flex items-center justify-center text-sage">
                {typeIcons[resource.type] || <FileText size={16} strokeWidth={1.5} />}
              </div>

              <div className="flex flex-col gap-2 flex-1">
                <span className="font-sans text-xs text-muted-foreground uppercase tracking-[0.12em]">{resource.type}</span>
                <h3 className="font-serif text-xl text-foreground leading-snug">{resource.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{resource.description}</p>
              </div>

              <button
                disabled
                className="inline-flex items-center justify-center rounded-full border border-border text-muted-foreground px-5 py-2.5 text-sm font-sans font-medium opacity-50 cursor-not-allowed"
              >
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
