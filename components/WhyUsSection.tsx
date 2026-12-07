import { useEffect, useState } from 'react';

const EDGES = [
  {
    num: '01',
    title: 'One team, no handovers',
    body: 'Strategy, design, build and content — never passed between different companies.',
  },
  {
    num: '02',
    title: 'No middleman, no extra fees',
    body: 'You work with the people doing the work. Production-house prices, agency-level thinking.',
  },
  {
    num: '03',
    title: 'Photos, film & web, together',
    body: 'Your photos, films and website designed to work as one — rare, and you can see it.',
  },
  {
    num: '04',
    title: 'Built for ambitious businesses',
    body: 'Founder-led, detail-obsessed, accountable to you directly.',
  },
  {
    num: '05',
    title: 'We measure ourselves by your enquiries',
    body: 'We set the targets with you — enquiries a month, cost per enquiry — and report against them. A partner who owns the result, not a supplier who just hands over a site.',
  },
];

export default function WhyUsSection() {
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const startTime = performance.now();
    let rafId = 0;

    // Loops smoothly just like the reference section E timeline: staggered drop-in, hold, reset
    const tick = (now: number) => {
      const elapsed = ((now - startTime) % 6200) / 1000;
      if (elapsed < 0.25) setVisibleCount(1);
      else if (elapsed < 0.5) setVisibleCount(2);
      else if (elapsed < 0.75) setVisibleCount(3);
      else if (elapsed < 1.0) setVisibleCount(4);
      else if (elapsed < 5.3) setVisibleCount(5);
      else setVisibleCount(0);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      <section className="section section--dark" id="why-us">
        <div className="wrap why why__grid">
          <div>
            <p className="eyebrow">Why Vrinda Tech Digital Solutions</p>
            <h2 style={{ marginTop: 13 }}>
              Creative Agency Thinking.{' '}
              <span className="serif coral">Production House Execution.</span>
            </h2>
            <p className="lead">
              We&apos;re not just a website company. Vrinda Tech Digital Solutions combines creative visual storytelling with modern web and app engineering &mdash; strategy, design, content, and code, all built by one integrated team so everything works together.
            </p>
          </div>

          <div className="edges">
            {EDGES.map((edge, idx) => {
              const shown = idx < visibleCount;
              return (
                <div
                  key={edge.num}
                  className="edge"
                  style={{
                    opacity: shown ? 1 : 0,
                    transform: shown ? 'translateY(0)' : 'translateY(-18px)',
                  }}
                >
                  <b>{edge.num}</b>
                  <p>
                    {edge.title}
                    <span>{edge.body}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CROSS-LINK — build it -> grow it */}
      <section
        id="growth"
        className="section"
        style={{ paddingBlock: 'clamp(40px,6vh,74px)' }}
      >
        <div className="wrap">
          <a
            className="xlink"
            href="#start"
          >
            <span className="xlink__tx">
              <b>We build it. Then we grow it.</b>
              <span>
                A great site is step one. Vrinda Tech Digital Solutions turns it into a steady stream of enquiries &mdash; SEO, Google Ads and LinkedIn, from the same team.
              </span>
            </span>
            <span className="xlink__go">
              See Digital Marketing <span>&rarr;</span>
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
