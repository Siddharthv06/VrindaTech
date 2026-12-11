import { useState } from 'react';
import Link from 'next/link';

export interface BlogPost {
  slug: string;
  category: string;
  readTime: string;
  datePublished: string;
  title: string;
  excerpt: string;
  keywords: string[];
  sections: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'website-development-ui-ux-ecommerce-guide',
    category: 'Design & Dev',
    readTime: '4 min read',
    datePublished: '2026-12-08',
    title: 'Website Development, UI/UX Design & E-commerce Solutions Built to Convert',
    excerpt:
      'Simple rules for fast website development, intuitive UI/UX design, and mobile-first e-commerce storefronts that earn buyer trust in seconds.',
    keywords: ['Website Development', 'UI/UX Design', 'E-commerce Solutions', 'Core Web Vitals'],
    sections: [
      'Great website development starts with speed and clarity. When mobile visitors land on your page, clean UI/UX design guides their eye from your headline straight to your services and enquiry button without clutter.',
      'For online stores, e-commerce solutions paired with fast product pages and 1-tap mobile checkouts reduce cart drop-offs and turn casual browsers into paying customers.',
    ],
  },
  {
    slug: 'seo-local-seo-generative-engine-optimization',
    category: 'SEO & GEO',
    readTime: '5 min read',
    datePublished: '2026-12-05',
    title: 'SEO, Local SEO & Generative Engine Optimization (GEO): Get Found on Google & AI',
    excerpt:
      'How Search Engine Optimization (SEO), Local SEO map signals, Generative Engine Optimization (GEO), and CRO help customers find your business first.',
    keywords: ['Search Engine Optimization (SEO)', 'Local SEO', 'GEO', 'CRO'],
    sections: [
      'Search Engine Optimization (SEO) combines clean semantic HTML, fast page loads, and keyword-focused service pages so Google understands exactly what you offer.',
      'Local SEO puts nearby customers in touch through regional pages and structured schema, while Generative Engine Optimization (GEO) formats clear facts so ChatGPT, Gemini, and AI search cite your brand directly. Conversion Rate Optimization (CRO) then converts that traffic into real leads.',
    ],
  },
  {
    slug: 'google-ads-performance-marketing-lead-generation',
    category: 'Ads & Funnels',
    readTime: '4 min read',
    datePublished: '2026-12-02',
    title: 'Google Ads, Performance Marketing & Funnel Marketing for Reliable Lead Generation',
    excerpt:
      'Stop sending Google Ads clicks to generic homepages. Connect paid search, retargeting funnels, and conversion tracking to grow qualified leads.',
    keywords: ['Google Ads', 'Performance Marketing', 'Lead Generation', 'Funnel Marketing'],
    sections: [
      'Smart Google Ads and performance marketing match every search keyword to a focused landing page with fast mobile forms and clear WhatsApp enquiry options.',
      'Structured funnel marketing follows up with warm visitors through retargeting and email touchpoints, making lead generation measurable from first click to closed deal.',
    ],
  },
  {
    slug: 'content-marketing-online-reputation-strategy',
    category: 'Content & ORM',
    readTime: '4 min read',
    datePublished: '2026-11-28',
    title: 'Content Marketing, Online Reputation Management (ORM) & Strategy Consulting',
    excerpt:
      'How helpful content marketing, proactive online reputation management, and digital strategy consulting build authority before a buyer even calls.',
    keywords: ['Content Marketing', 'Online Reputation Management', 'Strategy Consulting'],
    sections: [
      'Content marketing answers real buyer questions with practical guides and service breakdowns that keep bringing organic SEO traffic month after month.',
      'Pairing content with Online Reputation Management (ORM) and clear strategy consulting ensures prospects see strong brand trust signals wherever they search your name.',
    ],
  },
  {
    slug: 'whatsapp-email-truecaller-influencer-channels',
    category: 'Channels',
    readTime: '4 min read',
    datePublished: '2026-11-22',
    title: 'WhatsApp Marketing, Email, Truecaller & Influencer Marketing: Direct Growth Channels',
    excerpt:
      'Reach customers where they actually reply using WhatsApp marketing automation, email sequences, Truecaller brand visibility, and creator trust.',
    keywords: ['WhatsApp Marketing', 'Email Marketing', 'Truecaller Marketing', 'Influencer Marketing'],
    sections: [
      'Connecting website forms with WhatsApp marketing and automated email marketing lets you reply to new enquiries in seconds instead of losing warm leads overnight.',
      'Adding Truecaller marketing for verified mobile brand recall and targeted influencer marketing expands reach across high-trust digital marketing touchpoints.',
    ],
  },
  {
    slug: 'youtube-linkedin-tiktok-x-reddit-social-marketing',
    category: 'Social Platforms',
    readTime: '5 min read',
    datePublished: '2026-11-15',
    title: 'YouTube, LinkedIn, TikTok, X & Reddit Ads: Simple Social Media Management Guide',
    excerpt:
      'Pick the right mix of YouTube marketing, LinkedIn B2B leads, TikTok short video, X (Twitter) ads, Reddit ads, and consistent social media management.',
    keywords: ['YouTube Marketing', 'LinkedIn Marketing', 'TikTok Marketing', 'X & Reddit Ads'],
    sections: [
      'Each social platform serves a distinct buyer mood: LinkedIn marketing reaches B2B decision-makers, YouTube marketing builds deep video trust, and TikTok, X (Twitter) ads, and Reddit ads capture niche communities and fast discovery.',
      'Consistent social media management ties your website, creative visuals, and paid social campaigns into one recognizable brand voice.',
    ],
  },
];

const BLOG_CATEGORIES = ['All', ...BLOG_POSTS.map((p) => p.category)];

export default function BlogSection() {
  const [topic, setTopic] = useState('All');
  const [openSlug, setOpenSlug] = useState<string | null>(BLOG_POSTS[0].slug);

  const visiblePosts =
    topic === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === topic);

  const handleSelectTopic = (cat: string) => {
    setTopic(cat);
    const nextList =
      cat === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === cat);
    setOpenSlug(nextList[0]?.slug ?? null);
  };

  const stepArticle = (currentSlug: string, dir: -1 | 1) => {
    const idx = visiblePosts.findIndex((p) => p.slug === currentSlug);
    if (idx === -1 || visiblePosts.length < 2) return;
    const next = visiblePosts[(idx + dir + visiblePosts.length) % visiblePosts.length];
    setOpenSlug(next.slug);
    document.getElementById(next.slug)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section className="section" id="blog">
      <div className="wrap">
        <div className="shead center">
          <p className="eyebrow">Insights &amp; SEO Knowledge Hub</p>
          <h2>
            Simple guides on web, SEO &amp; <span className="serif coral">digital growth.</span>
          </h2>
          <p className="sub">
            Practical articles covering every Vrinda Tech Digital Solutions service &mdash; Website Development, UI/UX, SEO, Local SEO, GEO, Google Ads, WhatsApp &amp; Social Marketing.
          </p>

          <div className="work-filters" role="group" aria-label="Filter blog topics">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`work-filter${topic === cat ? ' is-active' : ''}`}
                aria-pressed={topic === cat}
                onClick={() => handleSelectTopic(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="blog-grid">
          {visiblePosts.map((post) => {
            const isOpen = openSlug === post.slug;
            return (
              <article
                key={post.slug}
                id={post.slug}
                className="blog-card"
                itemScope
                itemType="https://schema.org/BlogPosting"
              >
                <div className="blog-card__meta">
                  <span itemProp="articleSection">{post.category}</span>
                  <time dateTime={post.datePublished} itemProp="datePublished">
                    {post.readTime}
                  </time>
                </div>

                <h3 itemProp="headline">{post.title}</h3>
                <p className="blog-card__excerpt" itemProp="description">
                  {post.excerpt}
                </p>

                <div className="blog-tags" aria-label="SEO topics">
                  {post.keywords.map((kw) => (
                    <span key={kw} itemProp="keywords">
                      {kw}
                    </span>
                  ))}
                </div>

                {isOpen && (
                  <div className="blog-body" id={`blog-${post.slug}`} itemProp="articleBody">
                    {post.sections.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                )}

                <div className="blog-card__foot">
                  <button
                    type="button"
                    className="blog-toggle"
                    aria-expanded={isOpen}
                    aria-controls={`blog-${post.slug}`}
                    onClick={() => setOpenSlug(isOpen ? null : post.slug)}
                  >
                    {isOpen ? 'Close Article' : 'Read Article'}
                  </button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {isOpen && visiblePosts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => stepArticle(post.slug, 1)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: 'var(--mono)',
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'var(--earth)',
                        }}
                      >
                        Next &rarr;
                      </button>
                    )}
                    <Link
                      href="/#start"
                      style={{
                        fontFamily: 'var(--mono)',
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#51236c',
                      }}
                    >
                      Discuss &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
