import { useEffect, useState } from 'react';
import BrowserMockup from './BrowserMockup';

const ROTOR_LINES = [
  'grow your business.',
  'tell your story.',
  'win you customers.',
  'get you found.',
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
            <p className="eyebrow">Web &amp; App Design </p>
            <h1 style={{ marginTop: 12 }}>Websites &amp; web apps that</h1>
            <div
              className="rotor"
              aria-label="grow your business, tell your story, win you customers, get you found"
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
              More than a good-looking page &mdash; a website built to bring you customers. Fast on every phone, easy to find on Google <em>and</em> AI, and built to turn visitors into enquiries.
            </p>
            <div className="hero__cta">
              <a className="btn" href="#start">
                Start your project
              </a>
              <a className="btn btn--ghost" href="#work">
                See what you get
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
