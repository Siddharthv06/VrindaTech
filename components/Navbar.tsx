import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+917700920633';

const NAV_PAGES = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#why-us' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact Us', href: '#start' },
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
  const headerRef = useRef<HTMLElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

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
      if (mobileOpen && headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setMobileOpen(false);
        btnRef.current?.focus();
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
    <header
      ref={headerRef}
      className={`head${stuck ? ' is-stuck' : ''}${mobileOpen ? ' is-open' : ''}`}
      id="head"
    >
      <div className="wrap head__row">
        <Link
          href="#top"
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

        <nav className="head__nav" aria-label="Primary">
          {NAV_PAGES.map((page) => (
            <a key={page.href} href={page.href}>
              {page.label}
            </a>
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

          <div className="owk" ref={wrapRef} data-open={open ? '' : undefined}>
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
                <a
                  key={item.id}
                  className="owk__i"
                  role="menuitem"
                  href="#services"
                  onClick={() => handleSelectService(item.id)}
                >
                  <span className="owk__n">{item.num}</span>
                  <span className="owk__nm">{item.name}</span>
                  <span className="owk__t">{item.tag}</span>
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="head__mob-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={(e) => {
              e.stopPropagation();
              setMobileOpen((prev) => !prev);
            }}
          >
            {mobileOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" className="head__drawer" aria-label="Mobile Navigation">
          <a href="#top" onClick={() => setMobileOpen(false)}>
            <span>Home</span>
            <span aria-hidden="true">&rarr;</span>
          </a>

          <button
            type="button"
            className="mob-dd__btn"
            aria-expanded={mobileServicesOpen}
            aria-controls="mobile-services-dropdown"
            onClick={() => setMobileServicesOpen((prev) => !prev)}
          >
            <span>Services (26)</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              style={{
                transform: mobileServicesOpen ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s ease',
              }}
            />
          </button>

          {mobileServicesOpen && (
            <div id="mobile-services-dropdown" className="mob-dd__list">
              <a href="#services" onClick={() => setMobileOpen(false)}>
                <span>All 6 Service Pillars</span>
                <span>VIEW ALL</span>
              </a>
              {SERVICE_MENU.map((item) => (
                <a
                  key={item.id}
                  href="#services"
                  onClick={() => handleSelectService(item.id)}
                >
                  <span>
                    {item.num}. {item.name}
                  </span>
                  <span>{item.tag}</span>
                </a>
              ))}
            </div>
          )}

          {NAV_PAGES.filter((p) => p.href !== '#top').map((page) => (
            <a
              key={page.href}
              href={page.href}
              onClick={() => setMobileOpen(false)}
            >
              <span>{page.label}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          ))}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            style={{ color: '#14532d' }}
          >
            <span>Hire Us on WhatsApp</span>
            <span aria-hidden="true">&nearr;</span>
          </a>
        </nav>
      )}
    </header>
  );
}
