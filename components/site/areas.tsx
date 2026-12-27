import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const AREAS = [
  'Rampally',
  'Rampally Dayara',
  'Nagaram',
  'Keesara',
  'Dammaiguda',
  'Ahmadguda',
  'Cherlapally',
  'ECIL',
  'NFC',
  'A.S. Rao Nagar',
  'Kapra',
  'Yapral',
  'Sainikpuri',
]

export function Areas({ isHomepage = true }: { isHomepage?: boolean }) {
  // Show 12 areas on the homepage, all on the dedicated page
  const displayAreas = isHomepage ? AREAS.slice(0, 12) : AREAS

  return (
    <section id="areas" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={isHomepage ? 'Service Zones' : 'Coverage Areas'}
          title={isHomepage ? 'Home tuition around Rampally' : 'Rampally and nearby localities'}
          description={
            isHomepage
              ? 'Explore home tuition enquiries across Rampally and nearby Secunderabad localities such as Nagaram, Dammaiguda, ECIL and A.S. Rao Nagar. Share the student’s class, subject, schedule and locality to check tutor availability.'
              : 'Our Rampally-focused service zones include Rampally Dayara, Nagaram, Keesara, Dammaiguda, Ahmadguda, Cherlapally, ECIL, NFC, A.S. Rao Nagar, Kapra, Yapral and Sainikpuri. Contact us to confirm current tutor coverage for your address.'
          }
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {displayAreas.map((area, i) => (
            <ScrollReveal
              key={area}
              delay={(i % 3) * 80}
              className="group flex items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold/20 text-gold-foreground transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <MapPin className="size-4" />
              </span>
              <span className="text-sm font-medium text-brand">{area}</span>
            </ScrollReveal>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          Tutor availability in each locality depends on the student’s class, subjects, board and preferred timings.
          Enquire with your details and we will confirm coverage for your address.
        </p>

        {isHomepage && (
          <ScrollReveal delay={200} className="mt-10 flex justify-center">
            <Button
              render={<Link href="/services-zones" />}
              className="h-12 gap-2 rounded-full bg-brand px-8 text-base font-semibold text-brand-foreground shadow-lg shadow-brand/20 hover:bg-brand/90"
            >
              Explore More Service Zones
              <ArrowRight className="size-5" />
            </Button>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
