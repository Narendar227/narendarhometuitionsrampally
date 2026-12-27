import {
  Award,
  BadgeCheck,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  IndianRupee,
  UserRound,
  Users,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FEATURES = [
  {
    icon: Award,
    title: 'Experienced Tutors',
    desc: 'Subject-wise educators with school and home-tuition experience across CBSE, ICSE and State Board curricula.',
  },
  {
    icon: BadgeCheck,
    title: 'Reviewed Tutor Profiles',
    desc: 'Tutor profiles are reviewed and discussed with you before classes begin, so you can decide with confidence.',
  },
  {
    icon: UserRound,
    title: 'Exclusive One-to-One',
    desc: 'Complete undivided attention with teaching paced to your child’s learning style.',
  },
  {
    icon: CalendarClock,
    title: 'Schedule Flexibility',
    desc: 'Classes at times that suit your family routine and your child’s comfort.',
  },
  {
    icon: IndianRupee,
    title: 'Fees Discussed Upfront',
    desc: 'Share your requirement and we will discuss the fee structure clearly before you confirm a tutor.',
  },
  {
    icon: BrainCircuit,
    title: 'Deep Concept Mastery',
    desc: 'Building strong foundations and genuine understanding instead of superficial memorization.',
  },
  {
    icon: ClipboardCheck,
    title: 'Progress Feedback',
    desc: 'Periodic reviews and parent feedback so you can follow your child’s learning progress.',
  },
  {
    icon: Users,
    title: 'Personalized Learning Plans',
    desc: 'A study plan shaped around each student’s strengths, gaps and academic goals.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Rampally families choose Narendar Home Tuitions"
          description="A thoughtful approach to home tutoring in Rampally — experienced tutors, focused one-to-one attention and clear communication with parents."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <ScrollReveal
              key={feature.title}
              delay={(i % 4) * 80}
              className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-xl hover:shadow-brand/5"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <feature.icon className="size-6" />
              </span>
              <h3 className="mb-1.5 text-lg font-semibold text-brand">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
