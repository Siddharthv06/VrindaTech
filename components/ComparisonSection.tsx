export default function ComparisonSection() {
  return (
    <section className="section" id="honest">
      <div className="wrap">
        <div className="shead">
          <p className="eyebrow">Website, web app, or phone app?</p>
          <h2>
            We&apos;ll tell you the <span className="serif coral">honest answer.</span>
          </h2>
          <p className="sub">
            Most businesses don&apos;t need a phone app. They need a fast site or a web app that does what they need &mdash; at a much lower cost.
          </p>
        </div>

        <div className="three">
          <div className="opt">
            <div className="opt__k">Website</div>
            <h3>Tells your story.</h3>
            <p>Pages people read in a browser &mdash; how the world first sees you.</p>
            <p className="for">
              <b>Best for:</b> marketing, brand, information.
            </p>
            <div className="tag build">
              We build this <span className="ar">&rarr;</span>
            </div>
          </div>

          <div className="opt opt--star">
            <span className="opt__pop">The smart choice</span>
            <div className="opt__k">Web app &amp; PWA</div>
            <h3>Does the work.</h3>
            <p>
              Software that runs in the browser &mdash; and can be installed to the home screen like an app, with no app store.
            </p>
            <p className="for">
              <b>Best for:</b> bookings, dashboards, e-commerce, tools &mdash; most &ldquo;apps&rdquo; you picture.
            </p>
            <div className="tag build">
              We build this <span className="ar">&rarr;</span>
            </div>
          </div>

          <div className="opt">
            <div className="opt__k">Phone app (native)</div>
            <h3>Lives in the store.</h3>
            <p>
              Installed from the App Store &mdash; deepest access to the phone, and the highest cost to build and maintain.
            </p>
            <p className="for">
              <b>Best for:</b> daily-use consumer apps that need the phone&apos;s hardware.
            </p>
            <div className="tag advise">
              We advise &mdash; &amp; partner when it&apos;s truly right
            </div>
          </div>
        </div>

        <p className="honest-note">
          If a phone app is genuinely right for you, we&apos;ll say so. And if a fast website or a web app will serve you better at a much lower cost &mdash;{' '}
          <b>we&apos;ll say that too.</b>
        </p>

        <div className="guide-cta">
          <p className="guide-cta__line">
            Want the full picture &mdash; with real examples, real numbers, and the costs shown clearly?{' '}
            <b>We wrote the honest guide.</b>
          </p>
          <a
            className="guide3d"
            href="#start"
            aria-label="Request the full guide — Website vs Web App vs Phone App"
          >
            <span className="guide3d__tag">Free PDF</span>
            <span className="guide3d__face">
              <span className="guide3d__ic">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                  <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z" />
                  <path d="M9 13h6M9 17h4" />
                </svg>
              </span>
              <span className="guide3d__tx">
                <b>Read the full guide</b>
                <em>Website vs web app vs phone app, explained</em>
              </span>
              <span className="guide3d__ar">&rarr;</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
