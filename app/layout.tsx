import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'
const defaultTitle = 'Narendar Home Tuitions Rampally | Home Tutors in Rampally, Secunderabad'
const defaultDescription =
  'Narendar Home Tuitions Rampally helps families enquire about one-to-one home tuition in Rampally, Secunderabad for school classes, core subjects and CBSE, ICSE or Telangana State Board learning needs.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: '%s | Narendar Home Tuitions Rampally',
  },
  description: defaultDescription,
  keywords: [
    'home tuition in Rampally',
    'home tutors in Rampally',
    'best home tuition in Rampally',
    'private tutors in Rampally',
    'CBSE home tuition Rampally',
    'ICSE home tuition Rampally',
    'maths tuition Rampally',
    'science tuition Rampally',
    'home tutors near Nagaram',
    'home tuition near Dammaiguda',
    'home tuition near ECIL',
    'home tuition A.S. Rao Nagar',
    'Narendar Home Tuitions Rampally',
  ],
  authors: [{ name: 'Narendar Home Tuitions Rampally' }],
  creator: 'Narendar Home Tuitions Rampally',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions Rampally',
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Narendar Home Tuitions Rampally logo — Learn, Practice, Excel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/rampally-icon.png', sizes: '512x512', type: 'image/png' },
      { url: '/rampally-icon.png', sizes: 'any', type: 'image/png' },
    ],
    shortcut: '/rampally-icon.png',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#012567',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions Rampally',
  alternateName: 'Narendar Home Tuitions',
  image: `${siteUrl}/og-image.png`,
  logo: `${siteUrl}/rampally-logo.png`,
  url: siteUrl,
  slogan: 'Learn • Practice • Excel',
  description:
    'Home tuition enquiries for families in Rampally, Secunderabad, Telangana, including nearby localities such as Nagaram, Keesara, Dammaiguda, ECIL and A.S. Rao Nagar.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rampally',
    addressLocality: 'Secunderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 17.4741875,
    longitude: 78.6376875,
  },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=FJFQ%2BM3+Secunderabad%2C+Telangana',
  areaServed: [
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
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
