import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Faq } from '@/components/site/faq'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about home tuition in Rampally — tutors, classes, boards, subjects, service zones and how to request a home tutor.',
  alternates: {
    canonical: '/faq',
  },
}

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Everything you need to know about home tuition with Narendar Home Tuitions Rampally."
        breadcrumbItems={[{ label: 'FAQ' }]}
      />
      <Faq />
    </PageShell>
  )
}
