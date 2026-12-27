import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { About } from '@/components/site/about'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Narendar Home Tuitions Rampally — a home tuition enquiry service in Rampally, Secunderabad connecting families with experienced home tutors.',
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="About Narendar Home Tuitions Rampally"
        description="Dedicated to helping every student in Rampally work towards their academic potential with experienced home tutors."
        breadcrumbItems={[{ label: 'About Us' }]}
      />
      <About />
    </PageShell>
  )
}
