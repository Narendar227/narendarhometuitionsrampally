import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { MapSection } from '@/components/site/map-section'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Narendar Home Tuitions Rampally. WhatsApp us or send a message to request a home tutor in Rampally, Secunderabad.',
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with us"
        description="Reach out and we’ll help you find a suitable tutor in Rampally. WhatsApp or send us a message."
        breadcrumbItems={[{ label: 'Contact Us' }]}
      />
      <MapSection />
    </PageShell>
  )
}
