import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import PortfolioSection from '@/components/PortfolioSection';
import FeaturesSection from '@/components/FeaturesSection';
import ProcessSection from '@/components/ProcessSection';
import ComparisonSection from '@/components/ComparisonSection';
import WhyUsSection from '@/components/WhyUsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vrindatech.com';
const CANONICAL_URL = `${SITE_URL}/web-app`;
const PAGE_TITLE = 'Web & App Design — Vrinda Tech Digital Solutions';
const PAGE_DESCRIPTION =
  'Vrinda Tech Digital Solutions designs and builds world-class websites and web apps for ambitious businesses — fast, bespoke, and wired to convert.';

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Vrinda Tech Digital Solutions — Web & App Design',
  url: CANONICAL_URL,
  description: PAGE_DESCRIPTION,
  serviceType: [
    'Website Design',
    'Web Application Development',
    'Progressive Web Apps',
    'SEO & Generative Engine Optimization',
  ],
};

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+917700920633';

export default function HomePage() {
  const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, '');
  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={CANONICAL_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Vrinda Tech Digital Solutions" />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={CANONICAL_URL} />
        <meta property="og:image" content={`${SITE_URL}/logo/brand-logo.jpg`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </Head>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <ProblemSection />
        <PortfolioSection />
        <FeaturesSection />
        <ProcessSection />
        <ComparisonSection />
        <WhyUsSection />
        <ContactSection />
      </main>

      <Footer />

      <a
        className="wa-float"
        href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
          "Hi Vrinda Tech Digital Solutions, I'd like to discuss a website or web app"
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
      >
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4.9 1 1-4.8-.3-.4A9.9 9.9 0 0 1 6.1 15c0-5.5 4.4-9.9 9.9-9.9s9.9 4.4 9.9 9.9-4.4 9.9-9.9 9.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
        </svg>
        WhatsApp us
      </a>
    </>
  );
}
