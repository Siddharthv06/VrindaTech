import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const WORK_ITEMS = [
  { num: '01', name: 'Live Work Showcase', tag: 'PORTFOLIO', href: '#work' },
  { num: '02', name: 'Growth & Conversion Engine', tag: 'FEATURES', href: '#engine' },
  { num: '03', name: 'Our Process', tag: 'PROCESS', href: '#how' },
  { num: '04', name: 'Website vs Web App', tag: 'GUIDE', href: '#honest' },
  { num: '05', name: 'Why Vrinda Tech', tag: 'STUDIO', href: '#why-us' },
  { num: '06', name: 'Digital Marketing', tag: 'GROWTH', href: '#growth' },
  { num: '07', name: 'Start a Project', tag: 'CONTACT', href: '#start' },
];

export default function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleDocClick = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };

    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <header className={`head${stuck ? ' is-stuck' : ''}`} id="head">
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
              className="h-full w-full object-cover scale-105"
            />
          </span>
          <span>
            Vrinda <span className="n">T</span>ech
            <span className="bsub">Digital Solutions &middot; Web &amp; App</span>
          </span>
        </Link>

        <nav className="head__nav" aria-label="Primary">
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
              Our Work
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

            <div className="owk__menu" role="menu">
              {WORK_ITEMS.map((item) => (
                <a
                  key={item.num}
                  className="owk__i"
                  role="menuitem"
                  href={item.href}
                  target={undefined}
                  rel={undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="owk__n">{item.num}</span>
                  <span className="owk__nm">{item.name}</span>
                  <span className="owk__t">{item.tag}</span>
                </a>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
