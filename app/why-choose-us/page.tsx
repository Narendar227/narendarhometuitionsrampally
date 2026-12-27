import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { WhyChooseUs } from '@/components/site/why-choose-us'

export const metadata: Metadata = {
  title: 'Why Choose Us',
  description:
    'Discover why Rampally families choose Narendar Home Tuitions — experienced tutors, one-to-one learning, flexible timings and fees discussed upfront.',
  alternates: {
    canonical: '/why-choose-us',
  },
}

export default function WhyChooseUsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="Why families trust Narendar Home Tuitions Rampally"
        description="We combine experienced tutors with a thoughtful learning process designed around each student's needs."
        breadcrumbItems={[{ label: 'Why Choose Us' }]}
      />
      <WhyChooseUs />
    </PageShell>
  )
}
