export default function BrowserMockup() {
  return (
    <div className="showcase" aria-hidden="true">
      <div className="browser">
        <div className="browser__bar">
          <i />
          <i />
          <i />
          <span className="browser__url">yourbrand.com</span>
        </div>

        <div className="site">
          <div className="site__scroll">
            <div className="site__nav">
              <span className="site__logo">
                your<b>brand</b>
              </span>
              <span className="site__links">
                <span>Work</span>
                <span>About</span>
                <span>Contact</span>
              </span>
            </div>

            <div className="site__hero">
              <div className="site__copy">
                <div className="site__h">
                  Made for
                  <br />
                  <em>your</em> story.
                </div>
                <div className="site__sub">
                  Beautiful pages that turn visitors into enquiries.
                </div>
                <span className="site__btn">Get started &rarr;</span>
              </div>

              <div className="site__shot">
                <div className="shot__top">
                  <span className="shot__lbl">Enquiries</span>
                  <span className="shot__pill">&uarr; 38%</span>
                </div>
                <div className="shot__chart">
                  <i style={{ height: '34%' }} />
                  <i style={{ height: '46%' }} />
                  <i style={{ height: '40%' }} />
                  <i style={{ height: '60%' }} />
                  <i style={{ height: '78%' }} />
                  <i style={{ height: '100%' }} />
                </div>
                <div className="shot__foot">
                  <span className="shot__num">128</span>
                  <span className="shot__cap">enquiries this month</span>
                </div>
              </div>
            </div>

            <div className="site__cards">
              <div className="site__card">
                <b>Design</b>
                <span>Brand-true visuals</span>
              </div>
              <div className="site__card">
                <b>Build</b>
                <span>Fast, secure pages</span>
              </div>
              <div className="site__card">
                <b>Grow</b>
                <span>More enquiries</span>
              </div>
            </div>

            <div className="site__panel">
              <div className="shot__top">
                <span className="shot__lbl">Traffic</span>
                <span className="shot__pill">&uarr; 2.4&times;</span>
              </div>
              <div className="site__metrics">
                <div className="site__metric">
                  <b>2,480</b>
                  <span>visitors / mo</span>
                </div>
                <div className="site__metric">
                  <b>4.9&#9733;</b>
                  <span>average rating</span>
                </div>
              </div>
            </div>

            <div className="site__quote">
              &ldquo;They turned our website into our best salesperson.&rdquo;
            </div>

            <div className="site__cards">
              <div className="site__card">
                <b>SEO</b>
                <span>Found on Google</span>
              </div>
              <div className="site__card">
                <b>Speed</b>
                <span>Loads in ~1s</span>
              </div>
              <div className="site__card">
                <b>Care</b>
                <span>We maintain it</span>
              </div>
            </div>

            <div className="site__ftr">
              <span className="site__logo">
                your<b>brand</b>
              </span>
              <span className="site__links">
                <span>Privacy</span>
                <span>Terms</span>
              </span>
            </div>
          </div>
        </div>

        <div className="sc-toast">
          <span className="ic">&#9993;</span>
          <span>
            New enquiry &mdash; <b>Priya</b>
          </span>
        </div>
      </div>

      {/* Overlapping Mobile Preview */}
      <div className="phone">
        <div className="phone__screen">
          <div className="phone__status">
            <span>9:41</span>
            <span className="sig">
              <i />
              <i />
              <i />
              <b />
            </span>
          </div>

          <div className="phone__view">
            <div className="phone__scroll">
              <div className="phone__nav">
                <span>
                  your<b>brand</b>
                </span>
                <span className="phone__burger">
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <div className="phone__shot">
                <div className="pshot__top">
                  <span className="pshot__lbl">Enquiries</span>
                  <span className="pshot__pill">&uarr;38%</span>
                </div>
                <div className="pshot__chart">
                  <i style={{ height: '42%' }} />
                  <i style={{ height: '56%' }} />
                  <i style={{ height: '48%' }} />
                  <i style={{ height: '72%' }} />
                  <i style={{ height: '100%' }} />
                </div>
              </div>

              <div className="phone__h">
                Made for <em>you.</em>
              </div>
              <div className="phone__sub">Your site, perfect on every phone.</div>
              <span className="phone__btn">Start &rarr;</span>

              <div className="phone__cards">
                <span className="phone__c">
                  <b>Design</b>
                  <span>On-brand</span>
                </span>
                <span className="phone__c">
                  <b>Grow</b>
                  <span>More leads</span>
                </span>
              </div>

              <div className="phone__panel">
                <div className="pshot__top">
                  <span className="pshot__lbl">Traffic</span>
                  <span className="pshot__pill">&uarr;2.4&times;</span>
                </div>
                <div className="phone__metric">
                  <b>2,480</b>
                  <span>visitors / mo</span>
                </div>
              </div>

              <div className="phone__quote">&ldquo;Best decision for our business.&rdquo;</div>

              <div className="phone__cards">
                <span className="phone__c">
                  <b>SEO</b>
                  <span>Top of Google</span>
                </span>
                <span className="phone__c">
                  <b>Care</b>
                  <span>Always on</span>
                </span>
              </div>

              <div className="phone__ftr">
                your<b>brand</b>
              </div>
            </div>
          </div>

          <div className="phone__home" />
        </div>
      </div>
    </div>
  );
}
