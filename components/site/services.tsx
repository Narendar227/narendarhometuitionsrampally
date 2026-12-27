import {
  BookOpenCheck,
  GraduationCap,
  Home,
  PencilRuler,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const SERVICES = [
  {
    icon: Home,
    title: 'Home Tuition in Rampally',
    desc: 'One-to-one home tuition for families in Rampally and nearby localities such as Nagaram, Keesara, Dammaiguda, ECIL and A.S. Rao Nagar. Share your requirement to check tutor availability for your address.',
  },
  {
    icon: UserRound,
    title: 'One-to-One Home Tuition',
    desc: 'Focused sessions at your home where lessons move at your child’s pace, with doubts cleared as they arise and attention that stays on the student.',
  },
  {
    icon: GraduationCap,
    title: 'Experienced Home Tutors',
    desc: 'Subject-wise tutor options matched to the student’s class, board, subjects and learning goals before classes begin.',
  },
  {
    icon: BookOpenCheck,
    title: 'CBSE, ICSE & State Board Tuition',
    desc: 'Curriculum-aligned teaching for CBSE, ICSE and Telangana State Board students, covering textbook lessons, notes and exam-oriented practice.',
  },
  {
    icon: PencilRuler,
    title: 'Maths, Science & English Tuition',
    desc: 'Dedicated support for Mathematics, Physics, Chemistry, Biology, Science and English — step-by-step problem solving, reading and writing practice, and concept clarity.',
  },
  {
    icon: TrendingUp,
    title: 'Primary, Secondary & Intermediate Tuition',
    desc: 'Concept clarity and foundation building for primary classes, high school and Intermediate students, with structured board exam preparation and personalized academic support.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Home tuition services for Rampally families"
          description="Narendar Home Tuitions offers one-to-one home tuition in Rampally, Secunderabad — from primary classes to Intermediate, across CBSE, ICSE and Telangana State Board."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ScrollReveal
              key={service.title}
              delay={(i % 3) * 100}
              className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-xl hover:shadow-brand/5"
            >
              <span
                className="absolute right-5 top-5 font-serif text-5xl font-semibold text-secondary transition-colors group-hover:text-gold/30"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand/80 text-brand-foreground shadow-lg shadow-brand/20">
                <service.icon className="size-7" />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-brand">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
