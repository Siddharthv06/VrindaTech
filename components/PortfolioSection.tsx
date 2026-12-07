import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function PortfolioSection() {
  // Animated Phone A (PageSpeed Insights) loop state
  const [pfScore, setPfScore] = useState(99);
  const [pfOffset, setPfOffset] = useState(6);
  const [pfFcp, setPfFcp] = useState('0.8');
  const [pfLcp, setPfLcp] = useState('1.1');

  // Animated Phone B (Google SERP climb) loop state
  const [pgRank, setPgRank] = useState(1);
  const [pgClicks, setPgClicks] = useState(312);

  // Animated Phone C (Glow Studio conversion journey) step state (0..9)
  const [plStep, setPlStep] = useState(6);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    // Phone A + B continuous synchronized animation loop
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      // Phone A: 4.4s cycle (1.7s fill + 2.7s hold)
      const pfElapsed = ((now - startTime) % 4400) / 1000;
      const pfT = Math.min(1, pfElapsed / 1.7);
      const pfEase = 1 - Math.pow(1 - pfT, 2);
      setPfScore(Math.round(99 * pfEase));
      setPfOffset(251 - (251 - 6) * pfEase);
      setPfFcp((0.8 * Math.min(1, pfElapsed / 1.2)).toFixed(1));
      setPfLcp((1.1 * Math.min(1, pfElapsed / 1.35)).toFixed(1));

      // Phone B: 6.2s cycle synchronized with CSS @keyframes serpClimb
      const pgElapsed = ((now - startTime) % 6200) / 1000;
      if (pgElapsed < 0.74) {
        setPgRank(8);
        setPgClicks(38);
      } else if (pgElapsed < 3.22) {
        const climbT = (pgElapsed - 0.74) / (3.22 - 0.74);
        const smooth = climbT < 0.5 ? 2 * climbT * climbT : 1 - Math.pow(-2 * climbT + 2, 2) / 2;
        setPgRank(Math.max(1, Math.round(8 - 7 * smooth)));
        setPgClicks(Math.round(38 + (312 - 38) * smooth));
      } else {
        setPgRank(1);
        setPgClicks(312);
      }

      // Phone C: 10s multi-step conversion journey
      const plElapsed = ((now - startTime) % 10000) / 1000;
      if (plElapsed < 0.4) setPlStep(0); // blank canvas reset
      else if (plElapsed < 1.2) setPlStep(1); // kinetic headline words rise
      else if (plElapsed < 2.2) setPlStep(2); // menu + trust + offer appear
      else if (plElapsed < 3.1) setPlStep(3); // CTA pulse + tap ripple
      else if (plElapsed < 4.2) setPlStep(4); // booking sheet slides up
      else if (plElapsed < 5.4) setPlStep(5); // fields checked
      else if (plElapsed < 6.4) setPlStep(6); // booked confirmation
      else if (plElapsed < 8.8) setPlStep(7); // lead notification banner drops
      else setPlStep(0);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="shead center">
          <p className="eyebrow">What you actually get</p>
          <h2>
            Quality you can see. Value you can{' '}
            <span className="serif coral">measure.</span>
          </h2>
          <p className="sub">
            Everything that separates a world-class site from a pretty one &mdash; built in every time.
          </p>
        </div>

        <div className="show">
          {/* Two Live Work Laptop Previews */}
          <div className="show__laps">
            {/* L1 — AI Protect */}
            <div className="dunit">
              <div className="lap">
                <div className="lap__screen">
                  <div className="lap__bar">
                    <i />
                    <i />
                    <i />
                    <span className="lap__url">aiprotectinsurance.in</span>
                  </div>
                  <div className="lap__view">
                    <Image
                      className="d-site"
                      src="/images/aiprotect.jpg"
                      alt="AI Protect insurance website, designed and built by Vrinda Tech Digital Solutions"
                      width={1200}
                      height={3200}
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="lap__deck" />
              </div>
              <div className="dcap">
                <em>Live work &middot; Insurance</em>
                <b>AI Protect</b>
                <span>An insurance platform we designed, built &amp; host &mdash; live right now.</span>
              </div>
              <a
                className="dbtn"
                href="https://www.aiprotectinsurance.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                Experience it live
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
            </div>

            {/* L2 — A to Z Infratech */}
            <div className="dunit">
              <div className="lap">
                <div className="lap__screen">
                  <div className="lap__bar">
                    <i />
                    <i />
                    <i />
                    <span className="lap__url">atozinfratech.com</span>
                  </div>
                  <div className="lap__view">
                    <Image
                      className="d-site d-site--alt"
                      src="/images/atoz.jpg"
                      alt="A to Z Infratech real-estate website, built by Vrinda Tech Digital Solutions"
                      width={1200}
                      height={3200}
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="lap__deck" />
              </div>
              <div className="dcap">
                <em>Live work &middot; Real estate</em>
                <b>A to Z Infratech</b>
                <span>A real-estate consultancy site we built &mdash; live at atozinfratech.com.</span>
              </div>
              <a
                className="dbtn"
                href="https://atozinfratech.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Experience it live
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
            </div>
          </div>

          {/* Three Animated Showcase Phones */}
          <div className="show__phones">
            {/* Phone A — Lightning Fast (PageSpeed Insights) */}
            <div className="dunit">
              <div className="pm" aria-hidden="true">
                <span className="pm__notch" />
                <div className="pm__scr">
                  <div className="ps-top">
                    <span>9:41</span>
                    <span className="ps-bat" />
                  </div>
                  <div className="scene">
                    <div className="pf">
                      <div className="pf__hd">
                        <b />
                        PageSpeed Insights
                      </div>
                      <div className="pf__prev">
                        <Image
                          src="/images/aiprotect-m.jpg"
                          alt=""
                          width={480}
                          height={360}
                          loading="lazy"
                        />
                        <em>Your site &middot; Mobile</em>
                      </div>
                      <div className="pf__score">
                        <div className="pf__ring">
                          <svg viewBox="0 0 100 100">
                            <circle className="trk" cx="50" cy="50" r="40" />
                            <circle
                              className="val"
                              cx="50"
                              cy="50"
                              r="40"
                              style={{ strokeDashoffset: pfOffset }}
                            />
                          </svg>
                          <b>{pfScore}</b>
                        </div>
                        <div className="pf__sc">
                          <b>Performance</b>
                          <span>Core Web Vitals &mdash; Passed</span>
                        </div>
                      </div>
                      <div className="pf__grid">
                        <div className="pf__m">
                          <span>First Paint</span>
                          <b>
                            <i>{pfFcp}</i>s
                          </b>
                        </div>
                        <div className="pf__m">
                          <span>Largest Paint</span>
                          <b>
                            <i>{pfLcp}</i>s
                          </b>
                        </div>
                        <div className="pf__m">
                          <span>Blocking</span>
                          <b>
                            <i>0</i>ms
                          </b>
                        </div>
                        <div className="pf__m">
                          <span>Layout Shift</span>
                          <b>0</b>
                        </div>
                      </div>
                      <div className="pf__pass">&bull; Core Web Vitals &mdash; Passed</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dcap">
                <b>Lightning fast.</b>
                <span>Built to load in under a second &mdash; 90+ on PageSpeed.</span>
              </div>
            </div>

            {/* Phone B — Found first on Google */}
            <div className="dunit">
              <div className="pm" aria-hidden="true">
                <span className="pm__notch" />
                <div className="pm__scr">
                  <div className="ps-top">
                    <span>9:41</span>
                    <span className="ps-bat" />
                  </div>
                  <div className="scene">
                    <div className="pg">
                      <div className="pg__bar">
                        <span className="pg__g">G</span>
                        <span className="pg__q">insurance broker near me</span>
                        <span className="pg__mic" />
                      </div>
                      <div className="pg__stat">
                        <span>Your Google ranking</span>
                        <span>
                          <b>{pgClicks}</b> clicks / mo
                        </span>
                      </div>
                      <div className="pg__list">
                        <div className="pg__o">
                          <span className="u">competitor-one.in</span>
                          <div className="t">Other Provider &mdash; Home</div>
                          <i />
                        </div>
                        <div className="pg__o">
                          <span className="u">competitor-two.in</span>
                          <div className="t">Another Option &mdash; Services</div>
                          <i />
                        </div>
                        <div className="pg__o">
                          <span className="u">competitor-three.in</span>
                          <div className="t">A Third Choice &mdash; Plans</div>
                          <i />
                        </div>
                        <div className="pg__o">
                          <span className="u">competitor-four.in</span>
                          <div className="t">One More Provider &mdash; Quotes</div>
                          <i />
                        </div>

                        <div className="pg__you">
                          <div className="pg__badge">&#9650; #{pgRank}</div>
                          <div className="pg__site">
                            <span className="pg__fav">Y</span>Your Business
                            <span className="pg__url"> &middot; yourbusiness.in</span>
                          </div>
                          <div className="pg__title">
                            Your Business &mdash; Trusted Local Advisors
                          </div>
                          <div className="pg__rate">
                            <span className="pg__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                            4.9 &middot; 213 reviews
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dcap">
                <b>Found first on Google.</b>
                <span>Built to appear at the top of local searches.</span>
              </div>
            </div>

            {/* Phone C — Turns clicks into customers */}
            <div className="dunit">
              <div className="pm" aria-hidden="true">
                <span className="pm__notch" />
                <div className="pm__scr">
                  <div className="ps-top">
                    <span>9:41</span>
                    <span className="ps-bat" />
                  </div>
                  <div className="scene">
                    <div className="pl">
                      <div className="pl__site">
                        <div className="pl__nav">
                          Glow Studio
                          <span />
                        </div>

                        <div className="pl__h">
                          <span className="ln">
                            <span
                              className="w"
                              style={{
                                transform: plStep >= 1 ? 'translateY(0)' : 'translateY(118%)',
                                opacity: plStep >= 1 ? 1 : 0,
                              }}
                            >
                              Look your best.
                            </span>
                          </span>
                          <em className="ln">
                            <span
                              className="w"
                              style={{
                                transform: plStep >= 1 ? 'translateY(0)' : 'translateY(118%)',
                                opacity: plStep >= 1 ? 1 : 0,
                                transitionDelay: '120ms',
                              }}
                            >
                              Booked in seconds.
                            </span>
                          </em>
                        </div>

                        <div
                          className="pl__trust"
                          style={{
                            opacity: plStep >= 2 ? 1 : 0,
                            transform: plStep >= 2 ? 'translateY(0)' : 'translateY(8px)',
                          }}
                        >
                          <span className="pl__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                          4.9 &middot; 5,000+ happy clients
                        </div>

                        <div
                          className="pl__menu"
                          style={{ opacity: plStep >= 2 ? 1 : 0 }}
                        >
                          <div
                            className="pl__svc"
                            style={{
                              opacity: plStep >= 2 ? 1 : 0,
                              transform: plStep >= 2 ? 'translateX(0)' : 'translateX(-10px)',
                            }}
                          >
                            <span>Haircut &amp; Style</span>
                            <b>&#8377;499</b>
                          </div>
                          <div
                            className="pl__svc"
                            style={{
                              opacity: plStep >= 2 ? 1 : 0,
                              transform: plStep >= 2 ? 'translateX(0)' : 'translateX(-10px)',
                              transitionDelay: '80ms',
                            }}
                          >
                            <span>Signature Hair Spa</span>
                            <b>&#8377;1,299</b>
                          </div>
                          <div
                            className="pl__svc"
                            style={{
                              opacity: plStep >= 2 ? 1 : 0,
                              transform: plStep >= 2 ? 'translateX(0)' : 'translateX(-10px)',
                              transitionDelay: '160ms',
                            }}
                          >
                            <span>Luxe Facial</span>
                            <b>&#8377;899</b>
                          </div>
                          <div
                            className="pl__svc"
                            style={{
                              opacity: plStep >= 2 ? 1 : 0,
                              transform: plStep >= 2 ? 'translateX(0)' : 'translateX(-10px)',
                              transitionDelay: '240ms',
                            }}
                          >
                            <span>Bridal Glow Package</span>
                            <b>&#8377;4,999</b>
                          </div>
                        </div>

                        <div
                          className="pl__offer"
                          style={{
                            opacity: plStep >= 2 ? 1 : 0,
                            transform: plStep >= 2 ? 'scale(1)' : 'scale(0.82)',
                          }}
                        >
                          &#10024; 20% off your first visit
                        </div>

                        <div
                          className="pl__proof"
                          style={{
                            opacity: plStep >= 2 ? 1 : 0,
                            transform: plStep >= 2 ? 'translateY(0)' : 'translateY(8px)',
                          }}
                        >
                          <span className="d" />
                          Neha just booked a Hair Spa &middot; 2 min ago
                        </div>
                      </div>

                      <div
                        className="pl__cta"
                        style={{
                          transform: plStep === 3 ? 'scale(1.05)' : 'scale(1)',
                        }}
                      >
                        Book your slot &rarr;
                      </div>

                      <div
                        className="pl__tap"
                        style={{
                          opacity: plStep === 3 ? 0.9 : 0,
                          transform: plStep === 3 ? 'scale(1.35)' : 'scale(0.4)',
                        }}
                      />

                      <div
                        className="pl__sheet"
                        style={{
                          transform: plStep >= 4 ? 'translateY(0%)' : 'translateY(102%)',
                        }}
                      >
                        <div className="pl__grip" />
                        <div className="pl__sh">Book your free slot</div>
                        <div className="pl__field">
                          Priya Shah<em style={{ opacity: plStep >= 5 ? 1 : 0 }}>&#10003;</em>
                        </div>
                        <div className="pl__field">
                          Sat, 4:00 PM &middot; Hair spa
                          <em style={{ opacity: plStep >= 5 ? 1 : 0 }}>&#10003;</em>
                        </div>
                        <div
                          className="pl__confirm"
                          style={{
                            transform: plStep === 5 ? 'scale(0.96)' : 'scale(1)',
                          }}
                        >
                          Confirm booking
                        </div>
                      </div>

                      <div
                        className="pl__done"
                        style={{ opacity: plStep >= 6 ? 1 : 0 }}
                      >
                        <div className="pl__check">&#10003;</div>
                        <div className="pl__donetx">Booked! See you Sat, 4 PM</div>
                      </div>

                      <div
                        className="pl__lead"
                        style={{
                          opacity: plStep >= 7 ? 1 : 0,
                          transform: plStep >= 7 ? 'translateY(0)' : 'translateY(-12px)',
                        }}
                      >
                        <i />
                        <span className="tx">
                          <b>New booking captured</b>
                          <span>Priya &middot; Hair spa &middot; just now</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dcap">
                <b>Turns clicks into customers.</b>
                <span>Every visit can become a real enquiry.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
