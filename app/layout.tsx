import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://azur-yachts.vercel.app'),
  title: {
    default: 'Azur Yachts — Luxury Yacht Charter Dubai | Dubai by Sea',
    template: '%s | Azur Yachts Dubai',
  },
  description: 'Premium luxury yacht charter in Dubai Marina. Private sunset cruises, corporate events, overnight stays. 50+ yachts, 10+ years experience. Book your Dubai yacht today.',
  keywords: [
    'yacht charter dubai',
    'luxury yacht rental dubai',
    'yacht rental dubai marina',
    'private yacht dubai',
    'sunset cruise dubai',
    'yacht party dubai',
    'corporate yacht charter dubai',
    'boat rental dubai',
    'luxury boat charter dubai',
    'dubai marina yacht',
    'yacht hire dubai',
    'overnight yacht stay dubai',
    'birthday yacht dubai',
    'yacht cruise dubai',
  ],
  authors: [{ name: 'Azur Yachts', url: 'https://azur-yachts.vercel.app' }],
  creator: 'Azur Yachts',
  publisher: 'Azur Yachts',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://azur-yachts.vercel.app',
    title: 'Azur Yachts — Luxury Yacht Charter Dubai',
    description: 'Premium private yacht charters from Dubai Marina. Sunset cruises, corporate events, private parties. Book today.',
    siteName: 'Azur Yachts',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Azur Yachts — Luxury Yacht Charter Dubai',
    description: 'Premium private yacht charters from Dubai Marina. Sunset cruises, corporate events, private parties.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://azur-yachts.vercel.app',
  },
  category: 'travel',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#050F1A',
}

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://azur-yachts.vercel.app/#business',
  name: 'Azur Yachts',
  description: 'Premium luxury yacht charter service in Dubai Marina offering private cruises, corporate events, and overnight stays.',
  url: 'https://azur-yachts.vercel.app',
  telephone: '+971585324519',
  email: 'hello@webvanguard.co',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Dubai Marina',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '25.0772',
    longitude: '55.1390',
  },
  areaServed: {
    '@type': 'City',
    name: 'Dubai',
  },
  priceRange: 'AED 1,200 - AED 15,000/hour',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '22:00',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '312',
    bestRating: '5',
  },
}

const touristTripJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TouristTrip',
  name: 'Luxury Yacht Charter Dubai - Private Sunset Cruise',
  description: 'Experience Dubai from the water with a private luxury yacht charter. Depart from Dubai Marina and cruise past iconic landmarks.',
  touristType: 'Luxury Traveler',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Azur Yachts',
    url: 'https://azur-yachts.vercel.app',
  },
  offers: {
    '@type': 'Offer',
    price: '1200',
    priceCurrency: 'AED',
    availability: 'https://schema.org/InStock',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${playfair.variable}`}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {/* Google Analytics GA4 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PLACEHOLDER');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristTripJsonLd) }}
        />
      </head>
      <body className="overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
