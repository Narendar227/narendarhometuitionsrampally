import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Services } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Home tuition services in Rampally: one-to-one home tuition, experienced home tutors, CBSE, ICSE and Telangana State Board coaching, Maths, Science and English tuition.',
  alternates: {
    canonical: '/services',
  },
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Complete home tuition solutions in Rampally"
        description="From everyday homework help to board exam preparation, we offer the right support for every learning goal for Rampally families."
        breadcrumbItems={[{ label: 'Services' }]}
      />
      <Services />
      <HowItWorks />
    </PageShell>
  )
}
