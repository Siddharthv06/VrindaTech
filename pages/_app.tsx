import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { JetBrains_Mono, Playfair_Display, Poppins } from 'next/font/google';
import Lenis from 'lenis';
import '@/styles/globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add(
      poppins.variable,
      jetbrainsMono.variable,
      playfairDisplay.variable
    );

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
    });

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;
      if (rawHref.startsWith('/#') && window.location.pathname !== '/') return;

      const href = rawHref.startsWith('/#') ? rawHref.slice(1) : rawHref;
      if (href.length < 2) return;

      const section = document.querySelector(href);
      if (section instanceof HTMLElement) {
        event.preventDefault();
        lenis.scrollTo(section, { offset: -70 });
        window.history.pushState(null, '', href);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      className={`${poppins.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} app-shell`}
    >
      <Component {...pageProps} />
    </div>
  );
}
