import { useState } from 'react';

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
    slug: 'seo-local-seo-generative-engine-optimization-guide',
    category: 'SEO & GEO',
    readTime: '5 min read',
    datePublished: '2026-12-01',
    title: 'SEO, Local SEO & Generative Engine Optimization (GEO): How Businesses Get Found in 2026',
    excerpt:
      'Learn how technical search engine optimization (SEO), local SEO map visibility, and generative engine optimization (GEO) help your website appear in Google search results and AI answers.',
    keywords: ['Search Engine Optimization (SEO)', 'Local SEO', 'Generative Engine Optimization (GEO)'],
    sections: [
      'Modern buyers search across both Google Search and AI assistants like ChatGPT and Google Gemini. Strong SEO starts with clean semantic HTML, fast mobile Core Web Vitals, canonical URLs, XML sitemaps, and clear heading hierarchy.',
      'Local SEO pairs location-specific service pages with accurate NAP (Name, Address, Phone) signals and structured JSON-LD schema so nearby customers find you first when searching for web design or digital marketing services.',
      'Generative Engine Optimization (GEO) goes a step further: structuring factual service descriptions, pricing clarity, and direct Q&A blocks so AI engines accurately summarize and recommend Vrinda Tech Digital Solutions.',
    ],
  },
  {
    slug: 'website-development-ui-ux-design-conversion-rate-optimization',
    category: 'Design & CRO',
    readTime: '4 min read',
    datePublished: '2026-11-24',
    title: 'Website Development & UI/UX Design Built for Conversion Rate Optimization (CRO)',
    excerpt:
      'Why responsive website development, intuitive UI/UX design, and e-commerce optimization outperform generic templates at turning mobile visitors into real enquiries.',
    keywords: ['Website Development', 'UI/UX Design', 'E-commerce Solutions', 'CRO'],
    sections: [
      'A visually polished homepage fails if mobile users wait 5 seconds for scripts to load or cannot find a clear call to action. Responsive UI/UX design puts thumb-friendly navigation, scannable value propositions, and fast image loading first.',
      'Combining custom website development and e-commerce architecture with Conversion Rate Optimization (CRO) ensures every headline, service comparison, and WhatsApp lead form removes friction between first click and confirmed enquiry.',
    ],
  },
  {
    slug: 'google-ads-funnel-marketing-whatsapp-lead-generation',
    category: 'Ads & Funnels',
    readTime: '4 min read',
    datePublished: '2026-11-18',
    title: 'Google Ads, Funnel Marketing & WhatsApp Automation for Consistent Lead Generation',
    excerpt:
      'How connecting Google Ads and performance marketing landing pages with WhatsApp marketing and email automation lowers cost per lead and speeds up replies.',
    keywords: ['Google Ads', 'Performance Marketing', 'Lead Generation', 'WhatsApp Marketing'],
    sections: [
      'Sending paid Google Ads traffic to a slow, unfocused homepage wastes ad budget. High-performing funnel marketing pairs intent-matched ad groups with dedicated landing pages, GA4 event tracking, and instant conversion cues.',
      'Once a visitor submits a brief or taps Hire Us, automated WhatsApp marketing, Truecaller brand visibility, and email follow-up sequences respond in seconds — turning clicks into real sales conversations.',
    ],
  },
  {
    slug: 'youtube-linkedin-tiktok-x-reddit-social-marketing-strategy',
    category: 'Social & Content',
    readTime: '5 min read',
    datePublished: '2026-11-10',
    title: 'YouTube, LinkedIn, TikTok, X & Reddit Ads: Choosing the Right Social Marketing Channels',
    excerpt:
      'A practical strategy consulting breakdown of content marketing, online reputation management (ORM), influencer marketing, and platform-specific social media management.',
    keywords: ['Social Media Marketing', 'YouTube & LinkedIn Marketing', 'Content & ORM'],
    sections: [
      'Not every business needs every platform at once. B2B companies generate high-value pipeline through LinkedIn marketing, YouTube explainer videos, and Reddit community placements, while consumer brands scale fast on TikTok, Instagram Reels, and X (Twitter) ads.',
      'Backing paid social campaigns with consistent content marketing, social media management, influencer collaborations, and proactive online reputation management (ORM) builds long-term brand authority that lowers acquisition costs across every channel.',
    ],
  },
];

export default function BlogSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(BLOG_POSTS[0].slug);

  return (
    <section className="section" id="blog">
      <div className="wrap">
        <div className="shead center">
          <p className="eyebrow">Insights &amp; SEO Knowledge Hub</p>
          <h2>
            Guides on web design, SEO &amp; <span className="serif coral">digital growth.</span>
          </h2>
          <p className="sub">
            Sample articles covering Search Engine Optimization (SEO), Local SEO, GEO, UI/UX design, Google Ads, and omnichannel marketing.
          </p>
        </div>

        <div className="blog-grid">
          {BLOG_POSTS.map((post) => {
            const isOpen = openSlug === post.slug;
            return (
              <article key={post.slug} className="blog-card">
                <div className="blog-card__meta">
                  <span>{post.category}</span>
                  <time dateTime={post.datePublished}>{post.readTime}</time>
                </div>

                <h3>{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>

                <div className="blog-tags" aria-label="SEO topics">
                  {post.keywords.map((kw) => (
                    <span key={kw}>{kw}</span>
                  ))}
                </div>

                {isOpen && (
                  <div className="blog-body" id={`blog-${post.slug}`}>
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
                  <a
                    href="#start"
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#51236c',
                    }}
                  >
                    Discuss Topic &rarr;
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
