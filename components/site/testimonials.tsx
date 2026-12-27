import { Quote } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const TESTIMONIALS = [
  {
    name: 'Parent testimonial',
    role: 'Placeholder — awaits verified feedback',
    quote:
      'Verified parent feedback for Narendar Home Tuitions Rampally will be published here once it is received with permission.',
    initials: 'PT',
  },
  {
    name: 'Student testimonial',
    role: 'Placeholder — awaits verified feedback',
    quote:
      'A verified student learning story for Narendar Home Tuitions Rampally will be published here once it is received with permission.',
    initials: 'ST',
  },
  {
    name: 'Tutor testimonial',
    role: 'Placeholder — awaits verified feedback',
    quote:
      'Verified tutor feedback for Narendar Home Tuitions Rampally will be published here once it is received with permission.',
    initials: 'TT',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Stories from the Rampally community"
          description="Verified feedback from parents, students and tutors in Rampally will be added here as it becomes available."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal
              key={t.name}
              delay={(i % 3) * 100}
              className="flex h-full flex-col rounded-3xl border border-dashed border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <div className="flex items-start justify-between gap-3">
                <Quote className="size-8 text-orange" />
                <span className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Placeholder
                </span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">“{t.quote}”</p>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand font-semibold text-brand-foreground">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          We publish only genuine, permission-based feedback from our Rampally families — no invented reviews or
          ratings.
        </p>
      </div>
    </section>
  )
}
