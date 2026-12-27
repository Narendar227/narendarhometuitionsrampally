import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Testimonials } from '@/components/site/testimonials'

export const metadata: Metadata = {
  title: 'Testimonials',
  description:
    'Verified parent, student and tutor feedback for Narendar Home Tuitions Rampally will be published here as it becomes available.',
  alternates: {
    canonical: '/testimonials',
  },
}

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Testimonials"
        title="Parent and student feedback"
        description="Verified feedback from families in Rampally learning with Narendar Home Tuitions will be shared here as it becomes available."
        breadcrumbItems={[{ label: 'Testimonials' }]}
      />
      <Testimonials />
    </PageShell>
  )
}
