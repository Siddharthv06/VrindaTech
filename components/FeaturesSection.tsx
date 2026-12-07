import { useEffect, useState } from 'react';

export default function FeaturesSection() {
  const [enquiries, setEnquiries] = useState(128);
  const [replySec, setReplySec] = useState(4);
  const [trackedPct, setTrackedPct] = useState(100);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const el = document.getElementById('engine');
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let frameId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const start = performance.now();
        const animate = (now: number) => {
          const t = Math.min(1, (now - start) / 1200);
          const ease = 1 - Math.pow(1 - t, 3);
          setEnquiries(Math.round(128 * ease));
          setReplySec(Math.max(1, Math.round(4 * ease)));
          setTrackedPct(Math.round(100 * ease));
          if (t < 1) {
            frameId = window.requestAnimationFrame(animate);
          }
        };
        frameId = window.requestAnimationFrame(animate);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="section" id="engine">
      <div className="wrap">
        <div className="shead center">
          <p className="eyebrow">Inside every build</p>
          <h2>
            Looking good gets you noticed. This gets you{' '}
            <span className="serif coral">paid.</span>
          </h2>
          <p className="sub">
            Every site we build is set up to bring in enquiries, reply in seconds, and track what works &mdash; found on Google <em>and</em> by AI.
          </p>
        </div>

        {/* Live Growth Dashboard Panel */}
        <div className="eng">
          <div className="eng__panel">
            <div className="eng__hd">
              <span className="eng__ttl">Your growth dashboard</span>
              <span className="eng__live">
                <i />
                Live
              </span>
            </div>

            <div className="eng__body">
              <div className="eng__feed">
                <span className="eng__k">New enquiries</span>
                <div className="eng__lead is-new">
                  <span className="av" />
                  <span className="tx">
                    <b>Priya Shah</b>
                    <span>Website enquiry &middot; just now</span>
                  </span>
                </div>
                <div className="eng__lead">
                  <span
                    className="av"
                    style={{ background: 'linear-gradient(135deg,#51236C,#C97808)' }}
                  />
                  <span className="tx">
                    <b>Rohan Mehta</b>
                    <span>Web app &middot; 6 min ago</span>
                  </span>
                </div>
                <span className="eng__reply">
                  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                    <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4.9 1 1-4.8-.3-.4A9.9 9.9 0 0 1 6.1 15c0-5.5 4.4-9.9 9.9-9.9s9.9 4.4 9.9 9.9-4.4 9.9-9.9 9.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
                  </svg>
                  WhatsApp auto-reply sent &middot; 4s
                </span>
              </div>

              <div className="eng__stats">
                <div className="eng__stat">
                  <span className="k">Enquiries / month</span>
                  <span className="v">
                    <span className="coral">{enquiries}</span>
                    <span className="up">&uarr; 38%</span>
                  </span>
                </div>
                <div className="eng__stat">
                  <span className="k">Avg reply time</span>
                  <span className="v">{replySec}s</span>
                </div>
                <div className="eng__stat wide">
                  <span className="k">Every enquiry tracked</span>
                  <span className="v">
                    {trackedPct}%<span className="up">GA4 &middot; CRM &middot; Pixel</span>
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
                  Someone asked AI <b>&ldquo;best web agency near me&rdquo;</b> &mdash; and the answer cited{' '}
                  <b>your business.</b>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Six Capabilities Grid */}
        <div className="caps">
          <div className="cap">
            <div className="cap__logos">
              <span className="lg lg--soft" title="On-site enquiry tools">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#51236C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 4h18l-7 8.5V20l-4 1v-8.5L3 4z" />
                </svg>
              </span>
            </div>
            <div className="cap__n">01</div>
            <h3>Ways to capture every enquiry</h3>
            <p>
              Forms, landing pages, callbacks, brochure downloads, event sign-ups &mdash; each one built to turn a visitor into an enquiry, not one general contact form.
            </p>
          </div>

          <div className="cap">
            <div className="cap__logos">
              <span className="lg" title="Google Analytics (GA4)">
                <svg viewBox="0 0 24 24" fill="#E37400" aria-hidden="true">
                  <path d="M22.84 2.9982v17.9987c.0086 1.6473-1.3197 2.9897-2.967 2.9984a2.9808 2.9808 0 01-.3677-.0208c-1.528-.226-2.6477-1.5558-2.6105-3.1V3.1204c-.0369-1.5458 1.0856-2.8762 2.6157-3.1 1.6361-.1915 3.1178.9796 3.3093 2.6158.014.1201.0208.241.0202.3619zM4.1326 18.0548c-1.6417 0-2.9726 1.331-2.9726 2.9726C1.16 22.6691 2.4909 24 4.1326 24s2.9726-1.3309 2.9726-2.9726-1.331-2.9726-2.9726-2.9726zm7.8728-9.0098c-.0171 0-.0342 0-.0513.0003-1.6495.0904-2.9293 1.474-2.891 3.1256v7.9846c0 2.167.9535 3.4825 2.3505 3.763 1.6118.3266 3.1832-.7152 3.5098-2.327.04-.1974.06-.3983.0593-.5998v-8.9585c.003-1.6474-1.33-2.9852-2.9773-2.9882z" />
                </svg>
              </span>
              <span className="lg" title="Google Search Console">
                <svg viewBox="0 0 24 24" fill="#458CF5" aria-hidden="true">
                  <path d="M8.548 1.156L6.832 2.872v1.682h1.716zm0 3.398v.035H6.832v-.035H3.386L0 7.844v3.577h2.826V8.94c0-.525.429-.954.954-.954h16.476c.525 0 .954.43.954.954v2.48h2.754V7.844l-3.386-3.29H17.3v.035h-1.717v-.035zm7.035 0H17.3V2.872l-1.717-1.716zM8.679 1.188V2.84h6.773V1.188zm11.471 7.07a.834.834 0 00-.132.01l-.543.002c-5.216.014-10.432-.008-15.648.01-.435-.063-.794.436-.716.883v2.264h17.812c-.016-.888.045-1.782-.034-2.666-.104-.342-.427-.502-.739-.502zm-15.422.634a.689.698 0 01.689.698.689.698 0 01-.689.697.689.698 0 01-.688-.697.689.698 0 01.688-.698zm2.134 0a.689.698 0 01.689.698.689.698 0 01-.689.697.689.698 0 01-.688-.697.689.698 0 01.688-.698zM.036 11.645v9.156c0 1.05.858 1.908 1.907 1.908h.883V11.645zm21.174 0v11.064h.882c1.05 0 1.908-.858 1.908-1.908v-9.156zM4.057 13.133v6.85h6.137v-6.85zm13.243.021v3.777l-1.708.977-1.708-.977v-3.758a4.006 4.006 0 000 7.23v2.441h3.457v-2.442a4.006 4.006 0 00-.041-7.248zm-13.243 8.26v1.43h7.925v-1.43z" />
                </svg>
              </span>
              <span className="lg" title="Meta Pixel">
                <svg viewBox="0 0 24 24" fill="#0866FF" aria-hidden="true">
                  <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z" />
                </svg>
              </span>
            </div>
            <div className="cap__n">02</div>
            <h3>Every enquiry tracked</h3>
            <p>
              GA4, Search Console and ad pixels set up in one simple dashboard &mdash; so you see what works, and no enquiry is ever re-typed by hand.
            </p>
          </div>

          <div className="cap">
            <div className="cap__logos">
              <span className="lg" title="ChatGPT">
                <svg viewBox="0 0 24 24" fill="#10A37F" aria-hidden="true">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
                </svg>
              </span>
              <span className="lg" title="Google Gemini">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <defs>
                    <linearGradient
                      id="cnvGem"
                      x1="2"
                      y1="3"
                      x2="22"
                      y2="21"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#4285F4" />
                      <stop offset=".52" stopColor="#9168C0" />
                      <stop offset="1" stopColor="#D96570" />
                    </linearGradient>
                  </defs>
                  <path
                    fill="url(#cnvGem)"
                    d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"
                  />
                </svg>
              </span>
              <span className="lg" title="Google">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </svg>
              </span>
            </div>
            <div className="cap__n">03</div>
            <h3>Found by AI, not just Google</h3>
            <p>
              Built the right way, so you&apos;re named in ChatGPT, Gemini and Google&apos;s AI answers &mdash; where about a third of searches now begin.
            </p>
          </div>

          <div className="cap">
            <div className="cap__logos">
              <span className="lg" title="WhatsApp Business">
                <svg viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </span>
              <span className="lg" title="Email / Gmail">
                <svg viewBox="0 0 24 24" fill="#EA4335" aria-hidden="true">
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                </svg>
              </span>
            </div>
            <div className="cap__n">04</div>
            <h3>A reply in seconds</h3>
            <p>
              WhatsApp Business and email set up with instant auto-replies, so a new enquiry gets an answer in seconds &mdash; and never waits until the next day.
            </p>
          </div>

          <div className="cap">
            <div className="cap__logos">
              <span className="lg lg--soft" title="Self-manage CMS">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8E5F18"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                </svg>
              </span>
            </div>
            <div className="cap__n">05</div>
            <h3>You control the content</h3>
            <p>
              Update text, images and whole pages yourself &mdash; a simple system your team runs without a developer, without waiting, and without paying for every small change.
            </p>
          </div>

          <div className="cap">
            <div className="cap__logos">
              <span className="lg lg--soft" title="SSL / HTTPS">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#51236C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </span>
              <span className="lg" title="Cloudflare">
                <svg viewBox="0 0 24 24" fill="#F38020" aria-hidden="true">
                  <path d="M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713c-.0283-.042-.0351-.0986-.021-.1553.0278-.084.1123-.1484.2036-.1562l8.7359-.1123c1.0351-.0489 2.1601-.8868 2.5537-1.9136l.499-1.3013c.0215-.0561.0293-.1128.0147-.168-.5625-2.5463-2.835-4.4453-5.5499-4.4453-2.5039 0-4.6284 1.6177-5.3876 3.8614-.4927-.3658-1.1187-.5625-1.794-.499-1.2026.119-2.1665 1.083-2.2861 2.2856-.0283.31-.0069.6128.0635.894C1.5683 13.171 0 14.7754 0 16.752c0 .1748.0142.3515.0352.5273.0141.083.0844.1475.1689.1475h15.9814c.0909 0 .1758-.0645.2032-.1553l.12-.4268zm2.7568-5.5634c-.0771 0-.1611 0-.2383.0112-.0566 0-.1054.0415-.127.0976l-.3378 1.1744c-.1475.5068-.0918.9707.1543 1.3164.2256.3164.6055.498 1.0625.5195l1.8437.1133c.0557 0 .1055.0263.1329.0703.0283.043.0351.1074.0214.1562-.0283.084-.1132.1485-.204.1553l-1.921.1123c-1.041.0488-2.1582.8867-2.5527 1.914l-.1406.3585c-.0283.0713.0215.1416.0986.1416h6.5977c.0771 0 .1474-.0489.169-.126.1122-.4082.1757-.837.1757-1.2803 0-2.6025-2.125-4.727-4.7344-4.727" />
                </svg>
              </span>
            </div>
            <div className="cap__n">06</div>
            <h3>Safe, backed-up, cared-for</h3>
            <p>
              SSL security, backups, fast loading and spam protection built in from the start &mdash; plus a real person available after launch, not a slow support queue.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
