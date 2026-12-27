'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

export const FAQS = [
  {
    q: 'How can I find a home tutor in Rampally?',
    a: 'Share the student’s class, board, subjects, preferred timings and locality in Rampally through our parent enquiry form or WhatsApp. We review the requirement and discuss suitable tutor options for your home.',
  },
  {
    q: 'Which classes do you provide home tuition for?',
    a: 'We accept enquiries from LKG and UKG through Classes 1–10, Intermediate and Degree-level students. Tell us the class and subjects so we can check suitable tutor options.',
  },
  {
    q: 'Do you provide CBSE, ICSE and Telangana State Board tuition?',
    a: 'Yes. We can discuss home tuition requirements for CBSE, ICSE and Telangana State Board students and match the request with tutor options who have relevant subject and curriculum experience.',
  },
  {
    q: 'Do you provide one-to-one home tuition?',
    a: 'Yes. Our focus is one-to-one home tuition, where the tutor teaches a single student at your home and paces lessons according to the student’s understanding.',
  },
  {
    q: 'Which subjects are available?',
    a: 'Commonly requested subjects include Mathematics, Science, Physics, Chemistry, Biology, English, Hindi, Telugu, Social Studies, Computer Science, Accounts, Commerce and Economics. Availability depends on the specific class and requirement.',
  },
  {
    q: 'Do you provide home tuition near Nagaram and Dammaiguda?',
    a: 'We receive enquiries from Nagaram, Dammaiguda and nearby localities. Share the exact location, class and subject, and we will check whether a suitable tutor is available for your schedule.',
  },
  {
    q: 'Do you provide tutors near ECIL and A.S. Rao Nagar?',
    a: 'ECIL and A.S. Rao Nagar are included in our Rampally-area service-zone enquiries. Contact us with the student’s requirement to confirm current tutor coverage for your address.',
  },
  {
    q: 'How can parents request a home tutor?',
    a: 'Use the “Join as Parent” form on this website or WhatsApp us. Include the student’s class, board, subjects, locality in Rampally and preferred timings so we can respond clearly.',
  },
  {
    q: 'How does your tutor-matching process work?',
    a: 'We first understand the student’s learning goals, subjects, board, schedule and locality. We then discuss an appropriate tutor profile with you before classes begin, so you can decide if the match feels right.',
  },
  {
    q: 'How can I contact Narendar Home Tuitions Rampally?',
    a: 'WhatsApp us or use the enquiry form on the contact page. Include a preferred response time and the student’s tuition requirement so we can respond clearly.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
      >
        <span className="text-base font-semibold text-brand">{q}</span>
        <span
          className={cn(
            'inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors',
            open ? 'bg-brand text-brand-foreground' : 'bg-secondary text-brand',
          )}
        >
          {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>
      <div
        className={cn(
          'grid transition-all duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section id="faq" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions about home tuition in Rampally"
          description="Answers to common questions from parents and students looking for a home tutor in Rampally, Secunderabad."
          className="mx-auto"
        />

        <div className="mt-12 flex flex-col gap-4">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={faq.q} delay={(i % 4) * 60}>
              <FaqItem q={faq.q} a={faq.a} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
