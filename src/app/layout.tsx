import type { Metadata } from 'next';
import './globals.css';
import TopBar from '@/components/TopBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactStrip from '@/components/ContactStrip';
import { ConsultationProvider } from '@/context/ConsultationContext';
import ConsultationModal from '@/components/ConsultationModal';

// Route scan trigger

export const metadata: Metadata = {
  title: {
    default: 'SKS Accountax | Accounting, Tax Planning & Business Advisory UK',
    template: '%s | SKS Accountax',
  },
  description:
    'SKS Accountax provide reliable accounting, proactive tax planning, and practical business advisory to businesses and individuals across London and the UK.',
  keywords: [
    'Accountants London',
    'Tax Planning UK',
    'Business Advisory',
    'Corporation Tax',
    'Bookkeeping Services',
    'SKS Accountax',
    'VAT Returns',
    'Payroll Services',
  ],
  authors: [{ name: 'SKS Accountax' }],
  metadataBase: new URL('https://sksaccountax.com'),
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://sksaccountax.com',
    siteName: 'SKS Accountax',
    title: 'SKS Accountax | Accounting, Tax Planning & Business Advisory',
    description:
      'We take the complexity out of accounting and taxation, providing reliable accounting, proactive tax planning and practical business advice.',
    images: [
      {
        url: '/images/trusted-partner-collage.png',
        width: 1200,
        height: 630,
        alt: 'SKS Accountax Partner for Business Growth',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-blue-600 selection:text-white">
        {/* Structured Data (Schema.org) for Google Local Business Ranking */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'AccountingService',
              name: 'SKS Accountax',
              image: 'https://sksaccountax.com/images/logo.png',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '60 Tottenham Court Road, Office 1709, Fitzrovia',
                addressLocality: 'London',
                postalCode: 'W1T 2EW',
                addressCountry: 'GB',
              },
              telephone: '+44-7449-300369',
              email: 'info@sksaccountax.com',
              url: 'https://sksaccountax.com',
              priceRange: '££',
              openingHours: 'Mo-Fr 09:00-17:30',
            }),
          }}
        />

        <ConsultationProvider>
          {/* Global Top Contact Bar */}
          <TopBar />

          {/* Global Sticky Navigation */}
          <Navbar />

          {/* Main Page Content */}
          <main className="flex-1">{children}</main>

          {/* Universal Contact Strip */}
          <ContactStrip />

          {/* Universal Footer */}
          <Footer />

          {/* Global Consultation Modal */}
          <ConsultationModal />
        </ConsultationProvider>
      </body>
    </html>
  );
}
