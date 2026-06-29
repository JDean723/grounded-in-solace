import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Fx from '@/components/Fx';
import BookingModal from '@/components/BookingModal';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.groundedinsolace.com'),
  title: 'Grounded in Solace | Therapy in Chicago, Rooted in Strength',
  description:
    'Grounded in Solace is a Chicago therapy practice for people who carry a great deal. Considered, evidence based care from two distinct clinicians. Most major insurance accepted.',
  openGraph: {
    title: 'Grounded in Solace | Therapy in Chicago',
    description: 'A Chicago therapy practice, considered down to the last detail. Rooted in strength, rising with purpose.',
    url: 'https://www.groundedinsolace.com',
    siteName: 'Grounded in Solace',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#243021',
};

const schema = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'ProfessionalService'],
  name: 'Grounded in Solace',
  description:
    'Warm, evidence based therapy in Chicago specializing in trauma, anxiety, life transitions, grief, identity, and relationships. Most major insurance accepted.',
  url: 'https://www.groundedinsolace.com',
  telephone: '+1-312-210-0087',
  email: 'Hello@GroundedinSolace.com',
  slogan: 'Rooted in strength, rising with purpose.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '680 N Lake Shore Dr, Suite 110',
    addressLocality: 'Chicago',
    addressRegion: 'IL',
    postalCode: '60611',
    addressCountry: 'US',
  },
  areaServed: [{ '@type': 'State', name: 'Illinois' }],
  employee: [
    { '@type': 'Person', name: 'Jenique Dean', honorificSuffix: 'PhD, LCSW, CADC', jobTitle: 'Founder and Clinical Director' },
    { '@type': 'Person', name: 'Antanet Roberts', honorificSuffix: 'LCSW', jobTitle: 'Therapist' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="progress" id="progress" aria-hidden="true"></div>
        <Nav />
        {children}
        <Footer />
        <BookingModal />
        <Fx />
      </body>
    </html>
  );
}
