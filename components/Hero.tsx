import { useEffect, useState } from 'react';
import BrowserMockup from './BrowserMockup';

const ROTOR_LINES = [
  'grow your business.',
  'design your brand.',
  'build your platform.',
  'scale your leads.',
];

export default function Hero() {
  const [rotorIdx, setRotorIdx] = useState(0);
  const [statDevices, setStatDevices] = useState(100);
  const [statSpeed, setStatSpeed] = useState(90);
  const [statUptime, setStatUptime] = useState('99.9');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const rotorTimer = window.setInterval(() => {
      setRotorIdx((prev) => (prev + 1) % ROTOR_LINES.length);
    }, 2800);

    const start = performance.now();
    const duration = 1200;
    let frameId = 0;

    const animateStats = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStatDevices(Math.round(100 * eased));
      setStatSpeed(Math.round(90 * eased));
      setStatUptime((99.9 * eased).toFixed(1));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(animateStats);
      }
    };

    frameId = window.requestAnimationFrame(animateStats);

    return () => {
      window.clearInterval(rotorTimer);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="section hero" id="top">
      <div className="wrap">
        <div className="hero__grid">
          <div className="hero-enter">
            <p className="eyebrow">
              Design &middot; Development &middot; Growth 
            </p>
            <h1 style={{ marginTop: 12 }}>We design it, build it, and</h1>
            <div
              className="rotor"
              aria-label="grow your business, design your brand, build your platform, scale your leads"
            >
              {ROTOR_LINES.map((line, idx) => {
                const prevIdx = (rotorIdx - 1 + ROTOR_LINES.length) % ROTOR_LINES.length;
                const stateClass =
                  idx === rotorIdx
                    ? 'is-active'
                    : idx === prevIdx
                      ? 'is-above'
                      : 'is-below';
                return (
                  <span key={line} className={`rotor__i ${stateClass}`}>
                    {line}
                  </span>
                );
              })}
            </div>
            <p className="lead">
              Not just a marketing agency &mdash; Vrinda Tech Digital Solutions designs user interfaces, engineers websites and e-commerce stores, and drives SEO, GEO, Google Ads, and omnichannel growth under one roof.
            </p>
            <div className="hero__cta">
              <a className="btn" href="#start">
                Let&apos;s Connect
              </a>
              <a className="btn btn--ghost" href="#services">
                Explore 26 services
              </a>
            </div>
          </div>

          <BrowserMockup />
        </div>

        <div className="stats">
          <div className="stat">
            <div className="v">
              <span className="coral">{statDevices}</span>%
            </div>
            <div className="k">Works on every device</div>
          </div>
          <div className="stat">
            <div className="v">
              <span className="coral">{statSpeed}</span>+
            </div>
            <div className="k">Google speed score</div>
          </div>
          <div className="stat">
            <div className="v">
              <span className="coral">{statUptime}</span>%
            </div>
            <div className="k">Always online</div>
          </div>
        </div>
      </div>
    </section>
  );
}
