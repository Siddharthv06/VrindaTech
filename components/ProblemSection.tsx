import { useEffect, useState } from 'react';

function MiniTemplatePhone({
  brandName,
  accent,
  heroTitle = (
    <>
      Welcome to
      <br />
      our business
    </>
  ),
  heroSub = 'Trusted local experts since 2009.',
  btnLabel = 'Get a Quote',
  showReviews = true,
}: {
  brandName: string;
  accent?: string;
  heroTitle?: React.ReactNode;
  heroSub?: string;
  btnLabel?: string;
  showReviews?: boolean;
}) {
  return (
    <div
      className="mini"
      style={accent ? ({ '--ac': accent } as React.CSSProperties) : undefined}
    >
      <div className="mini__hdr">
        <span className="mini__logo" />
        <span className="mini__name">{brandName}</span>
        <span className="mini__menu">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="mini__hero">
        <div className="mini__h">{heroTitle}</div>
        <div className="mini__sub">{heroSub}</div>
        <span className="mini__btn">{btnLabel}</span>
      </div>
      <div className="mini__feat">
        <span className="mini__card">
          <i />
          <b />
        </span>
        <span className="mini__card">
          <i />
          <b />
        </span>
        <span className="mini__card">
          <i />
          <b />
        </span>
      </div>
      <div className="mini__about">
        <span className="mini__ah">Why choose us</span>
        <span className="mini__al" />
        <span className="mini__al" style={{ width: '82%' }} />
      </div>
      {showReviews && (
        <div className="mini__rev">
          <span className="mini__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          <span className="mini__q">&ldquo;Great local service.&rdquo;</span>
        </div>
      )}
    </div>
  );
}

export default function ProblemSection() {
  const [visitors, setVisitors] = useState(1240);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const timer = window.setInterval(() => {
      setVisitors((prev) => prev + 1);
    }, 1400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section section--dark" id="problem">
      <div className="wrap prob">
        <div>
          <p className="eyebrow">The problem</p>
          <h2 style={{ marginTop: 13 }}>
            Most websites just <span className="serif coral">sit there.</span>
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            You paid for a website. It looks fine. But it loads slowly on a phone, looks like a template anyone could buy, and hasn&apos;t brought you a single enquiry. A website should be an asset that works for you &mdash; not a brochure that no one reads.
          </p>
        </div>

        <div className="prob__phones">
          {/* 01 — same template, three different businesses cross-fading */}
          <div className="pcol">
            <div className="pm" aria-hidden="true">
              <span className="pm__notch" />
              <div className="pm__scr">
                <div className="ps-top">
                  <span>9:41</span>
                  <span className="ps-bat" />
                </div>
                <div className="scene">
                  <div className="s1v s1v--a">
                    <MiniTemplatePhone brandName="Sharma & Co." />
                  </div>
                  <div className="s1v s1v--b">
                    <MiniTemplatePhone brandName="Apex Realty" />
                  </div>
                  <div className="s1v s1v--c">
                    <MiniTemplatePhone brandName="City Dental" />
                  </div>
                </div>
              </div>
            </div>
            <div className="pcap">
              <b>
                <span className="pcap__no">01</span>Looks like everyone else.
              </b>
              The same template ten other businesses already use &mdash; nothing says why it should be you.
            </div>
          </div>

          {/* 02 — stuck half-loaded */}
          <div className="pcol">
            <div className="pm" aria-hidden="true">
              <span className="pm__notch" />
              <div className="pm__scr">
                <div className="ps-top">
                  <span>9:41</span>
                  <span className="ps-bat" />
                </div>
                <div className="scene">
                  <MiniTemplatePhone brandName="Your Business" accent="#51236C" />
                  <div className="s2-prog" />
                  <div className="s2-load">
                    <div className="s2-spin" />
                    <div className="s2-txt">Loading&hellip;</div>
                    <div className="s2-time">
                      4.9<span>s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pcap">
              <b>
                <span className="pcap__no">02</span>Slow on a phone.
              </b>
              Most visits are mobile. Every slow second quietly costs you a customer.
            </div>
          </div>

          {/* 03 — visitors climb, enquiries stay at 0 */}
          <div className="pcol">
            <div className="pm" aria-hidden="true">
              <span className="pm__notch" />
              <div className="pm__scr">
                <div className="ps-top">
                  <span>9:41</span>
                  <span className="ps-bat" />
                </div>
                <div className="scene">
                  <MiniTemplatePhone
                    brandName="Your Business"
                    accent="#C97808"
                    heroTitle={
                      <>
                        Get a quote
                        <br />
                        today
                      </>
                    }
                    heroSub="We'd love to hear from you."
                    btnLabel="Contact Us"
                    showReviews={false}
                  />
                  <div className="s3-tap" />
                  <div className="s3-bye">&#10005; left, no enquiry</div>
                  <div className="s3-an">
                    <div className="s3-an__c">
                      <span className="s3-an__k">Visitors</span>
                      <b className="s3-an__v up">
                        <span>{visitors.toLocaleString('en-IN')}</span>
                        <small>&uarr;</small>
                      </b>
                    </div>
                    <div className="s3-an__c">
                      <span className="s3-an__k">Enquiries</span>
                      <b className="s3-an__v zero">0</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pcap">
              <b>
                <span className="pcap__no">03</span>Brings no enquiries.
              </b>
              Plenty of visitors come &mdash; and leave without a single enquiry.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
