import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Curriculum } from '@/components/site/curriculum'

export const metadata: Metadata = {
  title: 'Subjects',
  description:
    'Subjects and classes covered for home tuition in Rampally — Maths, Science, English, languages, commerce and computer science for CBSE, ICSE and Telangana State Board students.',
  alternates: {
    canonical: '/subjects',
  },
}

export default function SubjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Subjects"
        title="All subjects, all classes, all boards"
        description="Whatever the subject or grade, we help Rampally families find a tutor who fits the student’s class, board and learning goals."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Subjects' },
        ]}
      />
      <Curriculum />
    </PageShell>
  )
}
