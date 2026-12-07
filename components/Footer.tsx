import Image from 'next/image';

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@vrindatech.com';
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+917700920633';

export default function Footer() {
  const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, '');

  return (
    <footer className="foot">
      <div className="foot__top">
        <div className="foot__brand">
          <div className="bm">
            <span className="brandmark__logo" style={{ width: 46, height: 46 }}>
              <Image
                src="/logo/brand-logo.jpg"
                alt="Vrinda Tech Digital Solutions logo"
                width={46}
                height={46}
                className="h-full w-full object-cover scale-105"
              />
            </span>
            <span>
              <span className="bm__cn">
                Vrinda <span className="bm__n">T</span>ech
              </span>
              <span className="bm__fr">
                DIGITAL SOLUT<span className="bm__e">I</span>ONS
              </span>
            </span>
          </div>
          <p>
            Creative Agency Thinking. Production House Execution. Visuals, websites, web apps &amp; digital growth &mdash; built under one roof by Vrinda Tech Digital Solutions.
          </p>
        </div>

        <div className="foot__col">
          <h4>Explore</h4>
          <a href="#top">Home</a>
          <a href="#work">Our Work</a>
          <a href="#engine">What&apos;s Included</a>
          <a href="#how">Process</a>
          <a href="#honest">Web vs App</a>
          <a href="#why-us">Why Us</a>
          <a href="#start">Contact</a>
        </div>

        <div className="foot__col">
          <h4>Reach us</h4>
          <a
            className="foot-wa"
            href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
              "Hi Vrinda Tech Digital Solutions, I'd like to discuss a website or web app"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4.9 1 1-4.8-.3-.4A9.9 9.9 0 0 1 6.1 15c0-5.5 4.4-9.9 9.9-9.9s9.9 4.4 9.9 9.9-4.4 9.9-9.9 9.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
            </svg>
            WhatsApp
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>

        <div className="foot__col">
          <h4>Social</h4>
          <a
            href="https://www.instagram.com/vrindatechdigitalsolutions"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/company/vrinda-tech-digital-solutions"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="foot__bottom">
        <span>&copy; 2026 Vrinda Tech Digital Solutions</span>
        <span>Web &amp; App Design &middot; Designed &amp; built in-house</span>
      </div>
    </footer>
  );
}
