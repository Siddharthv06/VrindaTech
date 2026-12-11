import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+917700920633';

const NAV_PAGES = [
  { label: 'Home', href: '/#top' },
  { label: 'Portfolio', href: '/#work' },
  { label: 'About Us', href: '/#why-us' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contact Us', href: '/#start' },
];

const SERVICE_MENU = [
  { id: 'design-dev', num: '01', name: 'Design & Development', tag: 'WEB & UI/UX' },
  { id: 'seo-opt', num: '02', name: 'SEO & Optimization', tag: 'SEO · GEO · CRO' },
  { id: 'perf-ads', num: '03', name: 'Performance & Ads', tag: 'ADS & LEADS' },
  { id: 'content-brand', num: '04', name: 'Content & Branding', tag: 'BRAND & ORM' },
  { id: 'marketing-channels', num: '05', name: 'Marketing Channels', tag: 'OMNICHANNEL' },
  { id: 'social-platform', num: '06', name: 'Social & Platform Marketing', tag: 'PLATFORMS' },
];

export default function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const mobWrapRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const mobBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open && !mobileOpen) return;

    const handleDocClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(target)) {
        setOpen(false);
      }
      if (mobWrapRef.current && !mobWrapRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (open) {
          setOpen(false);
          btnRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobBtnRef.current?.focus();
        }
      }
    };

    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, mobileOpen]);

  const handleSelectService = (categoryId: string) => {
    setOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    window.dispatchEvent(
      new CustomEvent('vrinda:select-service', { detail: categoryId })
    );
  };

  const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Hi Vrinda Tech Digital Solutions, I'd like to hire your team for web design, development, or digital marketing."
  )}`;

  return (
    <header className={`head${stuck ? ' is-stuck' : ''}`} id="head">
      <div className="wrap head__row">
        <Link
          href="/#top"
          className="brandmark"
          aria-label="Vrinda Tech Digital Solutions — Home"
        >
          <span className="brandmark__logo">
            <Image
              src="/logo/brand-logo.jpg"
              alt="Vrinda Tech Digital Solutions logo"
              width={38}
              height={38}
              priority
            />
          </span>
          <span>
            Vrinda <span className="n">T</span>ech
            <span className="bsub">Digital Solutions &middot; Web &amp; Growth</span>
          </span>
        </Link>

        <nav className="head__nav head__main-nav" aria-label="Primary">
          {NAV_PAGES.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.label}
            </Link>
          ))}

          <a
            className="head__wa"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hire Us on WhatsApp"
          >
            <MessageCircle size={15} aria-hidden="true" />
            Hire Us
          </a>

          {/* Desktop Services Dropdown */}
          <div
            className={`owk owk--desktop${open ? ' is-open' : ''}`}
            ref={wrapRef}
            data-open={open ? '' : undefined}
          >
            <button
              ref={btnRef}
              className="owk__btn"
              type="button"
              aria-expanded={open}
              aria-haspopup="menu"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((prev) => !prev);
              }}
            >
              Services
              <svg className="owk__car" viewBox="0 0 10 6" aria-hidden="true">
                <path
                  d="M1 1l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="owk__menu" role="menu" aria-label="Service Categories">
              {SERVICE_MENU.map((item) => (
                <Link
                  key={item.id}
                  className="owk__i"
                  role="menuitem"
                  href="/#services"
                  onClick={() => handleSelectService(item.id)}
                >
                  <span className="owk__n">{item.num}</span>
                  <span className="owk__nm">{item.name}</span>
                  <span className="owk__t">{item.tag}</span>
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile View Dropdown Menu (shown when main navbar is hidden) */}
        <div
          className={`owk owk--mobile${mobileOpen ? ' is-open' : ''}`}
          ref={mobWrapRef}
          data-open={mobileOpen ? '' : undefined}
        >
            <button
              ref={mobBtnRef}
              type="button"
              className="owk__btn"
              aria-expanded={mobileOpen}
              aria-haspopup="menu"
              aria-controls="mobile-dropdown-menu"
              onClick={(e) => {
                e.stopPropagation();
                setMobileOpen((prev) => !prev);
              }}
            >
              Menu
              <svg className="owk__car" viewBox="0 0 10 6" aria-hidden="true">
                <path
                  d="M1 1l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div
              id="mobile-dropdown-menu"
              className="owk__menu"
              role="menu"
              aria-label="Mobile Navigation Menu"
            >
              <Link
                className="owk__i"
                role="menuitem"
                href="/#top"
                onClick={() => setMobileOpen(false)}
              >
                <span className="owk__nm">Home</span>
                <span className="owk__t">&rarr;</span>
              </Link>

              <button
                type="button"
                className="owk__i owk__subbtn"
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-sublist"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileServicesOpen((prev) => !prev);
                }}
              >
                <span className="owk__nm">Services (26)</span>
                <span className="owk__t" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  PILLARS
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    style={{
                      transform: mobileServicesOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </span>
              </button>

              {mobileServicesOpen && (
                <div id="mobile-services-sublist" className="owk__sublist">
                  {SERVICE_MENU.map((item) => (
                    <Link
                      key={item.id}
                      className="owk__i"
                      role="menuitem"
                      href="/#services"
                      onClick={() => handleSelectService(item.id)}
                    >
                      <span className="owk__n">{item.num}</span>
                      <span className="owk__nm">{item.name}</span>
                    </Link>
                  ))}
                </div>
              )}

              {NAV_PAGES.filter((p) => p.href !== '/#top').map((page) => (
                <Link
                  key={page.href}
                  className="owk__i"
                  role="menuitem"
                  href={page.href}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="owk__nm">{page.label}</span>
                  <span className="owk__t">&rarr;</span>
                </Link>
              ))}

              <a
                className="owk__i"
                role="menuitem"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{ borderTop: '1px solid rgba(240, 196, 108, 0.16)', marginTop: 4 }}
              >
                <span className="owk__nm" style={{ color: '#25d366' }}>
                  Hire Us on WhatsApp
                </span>
                <span className="owk__t" style={{ color: '#25d366' }}>
                  CHAT
                </span>
              </a>
            </div>
          </div>
      </div>
    </header>
  );
}
