import { useEffect, useState } from 'react';
import Image from 'next/image';

type ServiceCategoryId =
  | 'design-dev'
  | 'seo-opt'
  | 'perf-ads'
  | 'content-brand'
  | 'marketing-channels'
  | 'social-platform';

interface ServiceDetail {
  name: string;
  summary: string;
  growthOutcome: string;
  previewUrl: string;
  imageSrc: string;
  mobileTitle: string;
  mobileAction: string;
}

interface ServiceCategory {
  id: ServiceCategoryId;
  code: string;
  title: string;
  tagline: string;
  description: string;
  growthLink: string;
  services: ServiceDetail[];
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'design-dev',
    code: 'A · 01',
    title: 'Design & Development',
    tagline: 'Custom interfaces and clean engineering — never generic templates.',
    description:
      'Bespoke UI/UX systems, fast websites, and high-converting e-commerce builds engineered under one roof.',
    growthLink:
      'Clear UX and fast engineering turn cold ad clicks and organic visits into trust in the first 5 seconds.',
    services: [
      {
        name: 'Website Development',
        summary: 'Fast, responsive, SEO-ready websites built for real mobile speed.',
        growthOutcome: 'Core Foundation',
        previewUrl: 'web-build.vrindatech.example',
        imageSrc: '/images/services/website-development.svg',
        mobileTitle: 'Responsive Mobile Site',
        mobileAction: 'Explore Build →',
      },
      {
        name: 'UI/UX Design',
        summary: 'Research-backed wireframes, interactive prototypes, and clean user flows.',
        growthOutcome: 'Higher Engagement',
        previewUrl: 'uiux-system.vrindatech.example',
        imageSrc: '/images/services/ui-ux-design.svg',
        mobileTitle: 'Interactive Prototype',
        mobileAction: 'View Flow →',
      },
      {
        name: 'E-commerce Solutions',
        summary: 'High-converting storefronts, smooth checkouts, and catalog architecture.',
        growthOutcome: 'Direct Online Sales',
        previewUrl: 'storefront.vrindatech.example',
        imageSrc: '/images/services/ecommerce-solutions.svg',
        mobileTitle: '1-Tap Mobile Cart',
        mobileAction: 'Shop Now →',
      },
    ],
  },
  {
    id: 'seo-opt',
    code: 'B · 02',
    title: 'SEO & Optimization',
    tagline: 'Found on Google, local maps, and AI search — then optimized to convert.',
    description:
      'Technical search architecture, local visibility, AI discoverability, and conversion rate testing working together.',
    growthLink:
      'Captures high-intent searchers on Google and AI assistants while raising the percentage who enquire.',
    services: [
      {
        name: 'Search Engine Optimization (SEO)',
        summary: 'Technical structure, semantic markup, and search-intent content.',
        growthOutcome: 'Organic Discovery',
        previewUrl: 'seo-audit.vrindatech.example',
        imageSrc: '/images/services/seo.svg',
        mobileTitle: 'Organic Search Snippet',
        mobileAction: 'See Structure →',
      },
      {
        name: 'Local SEO',
        summary: 'Location signals, local schema, and regional landing pages for nearby buyers.',
        growthOutcome: 'Local Calls & Visits',
        previewUrl: 'local-maps.vrindatech.example',
        imageSrc: '/images/services/local-seo.svg',
        mobileTitle: 'Near-Me Map Pack',
        mobileAction: 'Call / Directions →',
      },
      {
        name: 'Generative Engine Optimization (GEO)',
        summary: 'Structured entity data formatted for ChatGPT, Gemini & AI Overviews.',
        growthOutcome: 'AI Search Citations',
        previewUrl: 'ai-citations.vrindatech.example',
        imageSrc: '/images/services/geo.svg',
        mobileTitle: 'AI Answer Citation',
        mobileAction: 'View Source →',
      },
      {
        name: 'Conversion Rate Optimization (CRO)',
        summary: 'Sharper messaging, frictionless forms, and A/B tested landing funnels.',
        growthOutcome: 'More Leads / Visit',
        previewUrl: 'cro-funnel.vrindatech.example',
        imageSrc: '/images/services/cro.svg',
        mobileTitle: 'Split-Tested CTA',
        mobileAction: 'Book Slot →',
      },
    ],
  },
  {
    id: 'perf-ads',
    code: 'C · 03',
    title: 'Performance & Advertising',
    tagline: 'Targeted campaigns engineered around measurable leads and funnels.',
    description:
      'Paid traffic scales only when landing pages, tracking pixels, and ad targeting operate as one funnel.',
    growthLink:
      'Brings qualified demand immediately while tracking every click through to WhatsApp or brief submission.',
    services: [
      {
        name: 'Google Ads',
        summary: 'High-intent search, display, and remarketing matched to dedicated pages.',
        growthOutcome: 'Intent-Driven Clicks',
        previewUrl: 'google-ads.vrindatech.example',
        imageSrc: '/images/services/google-ads.svg',
        mobileTitle: 'Search Ad → Landing',
        mobileAction: 'Get Quote →',
      },
      {
        name: 'Performance Marketing',
        summary: 'ROI-focused media buying, pixel attribution, and creative iteration.',
        growthOutcome: 'Scalable Acquisition',
        previewUrl: 'perf-media.vrindatech.example',
        imageSrc: '/images/services/performance-marketing.svg',
        mobileTitle: 'ROAS Attribution',
        mobileAction: 'Track Event →',
      },
      {
        name: 'Lead Generation',
        summary: 'Dedicated offer pages and qualification flows built to fill your pipeline.',
        growthOutcome: 'Qualified Pipeline',
        previewUrl: 'lead-capture.vrindatech.example',
        imageSrc: '/images/services/lead-generation.svg',
        mobileTitle: '2-Step Lead Form',
        mobileAction: 'Send Brief →',
      },
      {
        name: 'Funnel Marketing',
        summary: 'Multi-step awareness-to-conversion sequences connecting ads and follow-ups.',
        growthOutcome: 'Predictable Conversion',
        previewUrl: 'funnel-map.vrindatech.example',
        imageSrc: '/images/services/funnel-marketing.svg',
        mobileTitle: 'Retargeting Step',
        mobileAction: 'Claim Offer →',
      },
    ],
  },
  {
    id: 'content-brand',
    code: 'D · 04',
    title: 'Content & Branding',
    tagline: 'Authority, clear positioning, and a trustworthy digital reputation.',
    description:
      'Buyers verify you before messaging. We align editorial storytelling, online reviews, and digital strategy.',
    growthLink:
      'Builds lasting brand trust so prospects choose you on credibility instead of price alone.',
    services: [
      {
        name: 'Content Marketing',
        summary: 'Editorial storytelling, landing copy, and search-aligned brand assets.',
        growthOutcome: 'Compounding Authority',
        previewUrl: 'editorial-hub.vrindatech.example',
        imageSrc: '/images/services/content-marketing.svg',
        mobileTitle: 'Storytelling Feed',
        mobileAction: 'Read Guide →',
      },
      {
        name: 'Online Reputation Management',
        summary: 'Review workflows, brand trust signals, and search-result stewardship.',
        growthOutcome: 'Buyer Confidence',
        previewUrl: 'reputation.vrindatech.example',
        imageSrc: '/images/services/online-reputation-management.svg',
        mobileTitle: 'Verified Trust Card',
        mobileAction: 'See Reviews →',
      },
      {
        name: 'Strategy Consulting',
        summary: 'Honest roadmaps covering positioning, channel mix, and budget focus.',
        growthOutcome: 'Clear Direction',
        previewUrl: 'roadmap.vrindatech.example',
        imageSrc: '/images/services/strategy-consulting.svg',
        mobileTitle: '90-Day Growth Plan',
        mobileAction: 'Book Audit →',
      },
    ],
  },
  {
    id: 'marketing-channels',
    code: 'E · 05',
    title: 'Marketing Channels',
    tagline: 'Reach customers directly on the messaging and media channels they check daily.',
    description:
      'Connect your website directly to WhatsApp, Email, Truecaller, Social, and Creator touchpoints.',
    growthLink:
      'Turns one-time visitors into ongoing conversations and repeat business across direct channels.',
    services: [
      {
        name: 'Social Media Marketing',
        summary: 'Audience campaigns designed to spark engagement and site visits.',
        growthOutcome: 'Brand Reach',
        previewUrl: 'social-campaigns.vrindatech.example',
        imageSrc: '/images/services/social-media-marketing.svg',
        mobileTitle: 'Social Promo Card',
        mobileAction: 'Visit Bio →',
      },
      {
        name: 'Email Marketing',
        summary: 'Automated welcome flows, newsletters, and retention sequences.',
        growthOutcome: 'Repeat Revenue',
        previewUrl: 'email-flows.vrindatech.example',
        imageSrc: '/images/services/email-marketing.svg',
        mobileTitle: 'Welcome Drip Email',
        mobileAction: 'Open Offer →',
      },
      {
        name: 'WhatsApp Marketing',
        summary: 'Instant conversation starters, broadcasts, and automated lead routing.',
        growthOutcome: 'Fast Conversations',
        previewUrl: 'whatsapp-flow.vrindatech.example',
        imageSrc: '/images/services/whatsapp-marketing.svg',
        mobileTitle: 'WhatsApp Auto-Reply',
        mobileAction: 'Chat Now →',
      },
      {
        name: 'Truecaller Marketing',
        summary: 'High-visibility mobile reach and verified caller-brand presence.',
        growthOutcome: 'Mobile Recall',
        previewUrl: 'truecaller-ads.vrindatech.example',
        imageSrc: '/images/services/truecaller-marketing.svg',
        mobileTitle: 'Verified Brand Card',
        mobileAction: 'Tap Banner →',
      },
      {
        name: 'Influencer Marketing',
        summary: 'Creator collaborations built for category trust and trackable referrals.',
        growthOutcome: 'Borrowed Trust',
        previewUrl: 'creator-collab.vrindatech.example',
        imageSrc: '/images/services/influencer-marketing.svg',
        mobileTitle: 'Creator Reel Link',
        mobileAction: 'View Drop →',
      },
      {
        name: 'Digital Marketing',
        summary: 'Full-spectrum digital execution uniting organic, paid, and lifecycle media.',
        growthOutcome: 'Unified Growth',
        previewUrl: 'omnichannel.vrindatech.example',
        imageSrc: '/images/services/digital-marketing.svg',
        mobileTitle: 'All-Channel Sync',
        mobileAction: 'Start Growth →',
      },
    ],
  },
  {
    id: 'social-platform',
    code: 'F · 06',
    title: 'Social & Platform Marketing',
    tagline: 'Platform-native campaigns tailored to how each social network works.',
    description:
      'Tailored creative and ad management across YouTube, LinkedIn, TikTok, X, Reddit, and daily social feeds.',
    growthLink:
      'Meets your ideal buyers — from B2B executives on LinkedIn to high-intent communities on YouTube and Reddit.',
    services: [
      {
        name: 'YouTube Marketing',
        summary: 'Video ad funnels and channel optimization built for storytelling and search.',
        growthOutcome: 'Video Authority',
        previewUrl: 'youtube-ads.vrindatech.example',
        imageSrc: '/images/services/youtube-marketing.svg',
        mobileTitle: 'In-Stream Video Ad',
        mobileAction: 'Watch & Visit →',
      },
      {
        name: 'LinkedIn Marketing',
        summary: 'B2B thought leadership, executive targeting, and decision-maker leads.',
        growthOutcome: 'B2B Pipeline',
        previewUrl: 'linkedin-b2b.vrindatech.example',
        imageSrc: '/images/services/linkedin-marketing.svg',
        mobileTitle: 'Sponsored B2B Post',
        mobileAction: 'Download PDF →',
      },
      {
        name: 'TikTok Marketing',
        summary: 'Short-form creative hooks and discovery campaigns for modern brands.',
        growthOutcome: 'Viral Reach',
        previewUrl: 'tiktok-hooks.vrindatech.example',
        imageSrc: '/images/services/tiktok-marketing.svg',
        mobileTitle: 'Short-Form Ad Hook',
        mobileAction: 'Shop Video →',
      },
      {
        name: 'X (Twitter) Ads',
        summary: 'Real-time conversation targeting, launches, and niche audience reach.',
        growthOutcome: 'Targeted Awareness',
        previewUrl: 'x-campaigns.vrindatech.example',
        imageSrc: '/images/services/x-twitter-ads.svg',
        mobileTitle: 'Promoted Thread',
        mobileAction: 'Learn More →',
      },
      {
        name: 'Reddit Ads',
        summary: 'Community-aligned placements reaching high-research buyers in-thread.',
        growthOutcome: 'Niche Intent',
        previewUrl: 'reddit-ads.vrindatech.example',
        imageSrc: '/images/services/reddit-ads.svg',
        mobileTitle: 'In-Thread Placement',
        mobileAction: 'Try Demo →',
      },
      {
        name: 'Social Media Management',
        summary: 'Consistent calendars, visual direction, replies, and monthly reporting.',
        growthOutcome: 'Always-On Presence',
        previewUrl: 'social-calendar.vrindatech.example',
        imageSrc: '/images/services/social-media-management.svg',
        mobileTitle: 'Monthly Grid & Reels',
        mobileAction: 'Follow Brand →',
      },
    ],
  },
];

export default function FeaturesSection() {
  const [activeId, setActiveId] = useState<ServiceCategoryId>('design-dev');
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);

  useEffect(() => {
    const handleSelect = (event: Event) => {
      const custom = event as CustomEvent<ServiceCategoryId>;
      if (custom.detail) {
        setActiveId(custom.detail);
        setSelectedServiceIdx(0);
      }
    };
    window.addEventListener('vrinda:select-service', handleSelect);
    return () => window.removeEventListener('vrinda:select-service', handleSelect);
  }, []);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeId) ?? SERVICE_CATEGORIES[0];
  const activeService =
    activeCategory.services[selectedServiceIdx] ?? activeCategory.services[0];

  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="shead center">
          <p className="eyebrow">Our 6 Service Pillars &middot; 26 Capabilities</p>
          <h2>
            We design it, build it, and <span className="serif coral">grow it.</span>
          </h2>
          <p className="sub">
            Select any category and click a service to inspect its dedicated laptop and mobile mockup.
          </p>
        </div>

        {/* Interactive 6-Category Service Explorer (All 26 PDF Services + Unique Laptop & Mobile Mockups) */}
        <div className="svc-exp" id="engine">
          <div className="svc-tabs" role="tablist" aria-label="Service Categories">
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${cat.id}`}
                  id={`tab-${cat.id}`}
                  className={`svc-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveId(cat.id);
                    setSelectedServiceIdx(0);
                  }}
                >
                  <span className="svc-tab__code">{cat.code}</span>
                  <span className="svc-tab__name">{cat.title}</span>
                </button>
              );
            })}
          </div>

          <div
            key={activeCategory.id}
            className="svc-panel"
            role="tabpanel"
            id={`panel-${activeCategory.id}`}
            aria-labelledby={`tab-${activeCategory.id}`}
          >
            {/* Left: Category Overview + Service-Specific Laptop & Mobile Mockup */}
            <div className="svc-panel__intro">
              <p className="eyebrow">
                {activeCategory.code} &middot; {activeCategory.services.length} Services
              </p>
              <h3>{activeCategory.title}</h3>
              <p>{activeCategory.description}</p>

              {/* Laptop + Overlapping Mobile Mockup with Service-Specific Image */}
              <div className="svc-mock" aria-label={`Concept mockup for ${activeService.name}`}>
                <div className="lap">
                  <div className="lap__screen">
                    <div className="lap__bar">
                      <i />
                      <i />
                      <i />
                      <span className="lap__url">{activeService.previewUrl}</span>
                    </div>
                    <div className="lap__view">
                      <Image
                        key={activeService.imageSrc}
                        className="svc-mock__lap-img"
                        src={activeService.imageSrc}
                        alt={`${activeService.name} desktop interface concept preview`}
                        width={800}
                        height={480}
                      />
                    </div>
                  </div>
                  <div className="lap__deck" />
                </div>

                <div className="pm" aria-hidden="true">
                  <span className="pm__notch" />
                  <div className="pm__scr">
                    <div className="ps-top">
                      <span>9:41</span>
                      <span className="ps-bat" />
                    </div>
                    <div className="scene">
                      <div className="svc-mock__mob-body">
                        <div className="svc-mock__mob-shot">
                          <Image
                            src={activeService.imageSrc}
                            alt=""
                            width={800}
                            height={480}
                          />
                        </div>
                        <span>{activeService.growthOutcome}</span>
                        <b>{activeService.mobileTitle}</b>
                        <div className="svc-mock__mob-cta">{activeService.mobileAction}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="svc-panel__link">
                <b>How this drives business growth</b>
                {activeCategory.growthLink}
              </div>
              <div style={{ marginTop: 20 }}>
                <a className="btn" href="#start">
                  Discuss {activeService.name}
                </a>
              </div>
            </div>

            {/* Right: Clickable Services Grid (updates Laptop + Mobile Mockup images live) */}
            <div className="svc-items">
              {activeCategory.services.map((svc, idx) => {
                const selected = idx === selectedServiceIdx;
                return (
                  <button
                    key={svc.name}
                    type="button"
                    className={`svc-item${selected ? ' is-selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedServiceIdx(idx)}
                  >
                    <h4>{svc.name}</h4>
                    <p>{svc.summary}</p>
                    <span>&rarr; {svc.growthOutcome}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Illustrative Omnichannel Growth Dashboard */}
        <div className="eng">
          <div className="eng__panel">
            <div className="eng__hd">
              <span className="eng__ttl">
                Illustrative Growth &amp; Attribution View (Sample UI)
              </span>
              <span className="eng__live">
                <i />
                Workflow Demo
              </span>
            </div>

            <div className="eng__body">
              <div className="eng__feed">
                <span className="eng__k">Omnichannel Lead Capture (Sample)</span>
                <div className="eng__lead is-new">
                  <span className="av" />
                  <span className="tx">
                    <b>Sample Lead · Google Ads + Landing Page</b>
                    <span>Routed to WhatsApp &amp; CRM &middot; Instant auto-reply</span>
                  </span>
                </div>
                <div className="eng__lead">
                  <span
                    className="av"
                    style={{ background: 'linear-gradient(135deg,#51236C,#C97808)' }}
                  />
                  <span className="tx">
                    <b>Sample Lead · Organic SEO + UI/UX Audit</b>
                    <span>Tagged with source &amp; service category</span>
                  </span>
                </div>
                <span className="eng__reply">
                  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                    <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4.9 1 1-4.8-.3-.4A9.9 9.9 0 0 1 6.1 15c0-5.5 4.4-9.9 9.9-9.9s9.9 4.4 9.9 9.9-4.4 9.9-9.9 9.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
                  </svg>
                  WhatsApp, Email &amp; Truecaller ready
                </span>
              </div>

              <div className="eng__stats">
                <div className="eng__stat">
                  <span className="k">Service Pillars</span>
                  <span className="v">
                    <span className="coral">6</span>
                    <span className="up">Design &rarr; Growth</span>
                  </span>
                </div>
                <div className="eng__stat">
                  <span className="k">Channels</span>
                  <span className="v">26</span>
                </div>
                <div className="eng__stat wide">
                  <span className="k">Measurement &amp; Funnel Stack</span>
                  <span className="v">
                    100%<span className="up">GA4 &middot; GSC &middot; Ads &middot; CRO</span>
                  </span>
                  <div className="eng__spark" aria-hidden="true">
                    <i style={{ height: '30%' }} />
                    <i style={{ height: '44%' }} />
                    <i style={{ height: '38%' }} />
                    <i style={{ height: '56%' }} />
                    <i style={{ height: '50%' }} />
                    <i style={{ height: '70%' }} />
                    <i style={{ height: '64%' }} />
                    <i style={{ height: '84%' }} />
                    <i style={{ height: '76%' }} />
                    <i style={{ height: '100%' }} />
                  </div>
                </div>
              </div>

              <div className="eng__ai">
                <span className="bot">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="7" width="16" height="12" rx="3" />
                    <path d="M12 7V4M9 13h.01M15 13h.01" />
                  </svg>
                </span>
                <span className="tx">
                  Built with <b>SEO + Local SEO + GEO</b> so customers find you across Google search, maps, and AI assistants.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
