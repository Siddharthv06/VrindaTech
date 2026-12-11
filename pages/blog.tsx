import Head from 'next/head';
import Navbar from '@/components/Navbar';
import BlogSection, { BLOG_POSTS } from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vrindatech.com';

export default function BlogPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Vrinda Tech Digital Solutions — Blog & SEO Knowledge Hub',
    url: `${SITE_URL}/blog`,
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.datePublished,
      keywords: post.keywords.join(', '),
      author: { '@type': 'Organization', name: 'Vrinda Tech Digital Solutions' },
    })),
  };

  return (
    <>
      <Head>
        <title>Blog — SEO, Web Design &amp; Digital Marketing | Vrinda Tech Digital Solutions</title>
        <meta
          name="description"
          content="Read practical guides on Website Development, UI/UX Design, E-commerce, SEO, Local SEO, GEO, CRO, Google Ads, WhatsApp & Social Media Marketing."
        />
        <link rel="canonical" href={`${SITE_URL}/blog`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main" style={{ paddingTop: 48 }}>
        <BlogSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
