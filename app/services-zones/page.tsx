import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Service Zones',
  description:
    'Home tuition service zones around Rampally, Secunderabad — Rampally Dayara, Nagaram, Keesara, Dammaiguda, ECIL, A.S. Rao Nagar and nearby localities.',
  keywords: [
    'home tuition Rampally',
    'home tutors near Nagaram',
    'home tuition Dammaiguda',
    'home tuition ECIL',
    'home tuition A.S. Rao Nagar',
    'Rampally service zones',
    'Narendar Home Tuitions Rampally',
  ],
  alternates: {
    canonical: '/services-zones',
  },
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Home tuition service zones around Rampally"
        description="We welcome home tuition enquiries from families across Rampally and nearby Secunderabad localities. Share your locality, class and subjects to confirm current tutor coverage for your address."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}
