import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import PortfolioSection from '@/components/PortfolioSection';
import FeaturesSection from '@/components/FeaturesSection';
import ProcessSection from '@/components/ProcessSection';
import ComparisonSection from '@/components/ComparisonSection';
import WhyUsSection from '@/components/WhyUsSection';
import BlogSection, { BLOG_POSTS } from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vrindatech.com';
const CANONICAL_URL = `${SITE_URL}/`;
const PAGE_TITLE =
  'Vrinda Tech Digital Solutions — Website Development, UI/UX, SEO, GEO & Digital Marketing';
const PAGE_DESCRIPTION =
  'Vrinda Tech Digital Solutions designs, builds, and grows businesses with Website Development, UI/UX Design, E-commerce Solutions, SEO, Local SEO, GEO, CRO, Google Ads, Performance Marketing, Content Marketing, ORM, WhatsApp & Social Platform Marketing.';

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Vrinda Tech Digital Solutions',
      url: CANONICAL_URL,
      description: PAGE_DESCRIPTION,
    },
    {
      '@type': 'ProfessionalService',
      name: 'Vrinda Tech Digital Solutions',
      url: CANONICAL_URL,
      image: `${SITE_URL}/logo/brand-logo.jpg`,
      description: PAGE_DESCRIPTION,
      serviceType: [
        'Website Development',
        'UI/UX Design',
        'E-commerce Solutions',
        'Search Engine Optimization (SEO)',
        'Local SEO',
        'Generative Engine Optimization (GEO)',
        'Conversion Rate Optimization (CRO)',
        'Google Ads',
        'Performance Marketing',
        'Lead Generation & Funnel Marketing',
        'Content Marketing & Online Reputation Management',
        'Strategy Consulting',
        'Social Media, Email, WhatsApp, Truecaller & Influencer Marketing',
        'YouTube, LinkedIn, TikTok, X (Twitter) & Reddit Marketing',
      ],
    },
    {
      '@type': 'Blog',
      name: 'Vrinda Tech Digital Solutions SEO & Growth Insights',
      url: `${CANONICAL_URL}#blog`,
      blogPost: BLOG_POSTS.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.datePublished,
        keywords: post.keywords.join(', '),
        author: { '@type': 'Organization', name: 'Vrinda Tech Digital Solutions' },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What services does Vrinda Tech Digital Solutions offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Vrinda Tech Digital Solutions provides 26 services across 6 pillars: Design & Development (Website Development, UI/UX Design, E-commerce), SEO & Optimization (SEO, Local SEO, GEO, CRO), Performance & Advertising (Google Ads, Performance Marketing, Lead Generation, Funnel Marketing), Content & Branding, Marketing Channels (WhatsApp, Email, Truecaller, Influencer), and Social & Platform Marketing (YouTube, LinkedIn, TikTok, X, Reddit).',
          },
        },
        {
          '@type': 'Question',
          name: 'How do SEO, Local SEO, and Generative Engine Optimization (GEO) work together?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'SEO optimizes technical site speed, structure, and metadata for Google Search; Local SEO builds regional visibility; and GEO structures clear factual answers and JSON-LD schema so AI engines like ChatGPT and Gemini can cite your business.',
          },
        },
      ],
    },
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
        <meta
          name="keywords"
          content="Website Development, UI/UX Design, E-commerce Solutions, Search Engine Optimization, SEO, Local SEO, Generative Engine Optimization, GEO, Conversion Rate Optimization, CRO, Google Ads, Performance Marketing, Lead Generation, Funnel Marketing, Content Marketing, Online Reputation Management, Strategy Consulting, Social Media Marketing, Email Marketing, WhatsApp Marketing, Truecaller Marketing, Influencer Marketing, Digital Marketing, YouTube Marketing, LinkedIn Marketing, TikTok Marketing, X Ads, Reddit Ads, Social Media Management, Vrinda Tech Digital Solutions"
        />
        <meta name="author" content="Vrinda Tech Digital Solutions" />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={CANONICAL_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Vrinda Tech Digital Solutions" />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={CANONICAL_URL} />
        <meta property="og:image" content={`${SITE_URL}/logo/brand-logo.jpg`} />
        <meta
          property="og:image:alt"
          content="Vrinda Tech Digital Solutions — Web Design, Development, SEO & Digital Marketing"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE_URL}/logo/brand-logo.jpg`} />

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
        <BlogSection />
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
