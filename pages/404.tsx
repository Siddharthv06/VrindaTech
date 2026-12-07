import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>Page Not Found | Vrinda Tech Digital Solutions</title>
        <meta
          name="description"
          content="The page you requested could not be found on Vrinda Tech Digital Solutions."
        />
      </Head>
      <main
        className="section section--dark"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          className="wrap"
          style={{ maxWidth: 560, textAlign: 'center', display: 'grid', gap: 20 }}
        >
          <div
            className="brandmark__logo"
            style={{ width: 64, height: 64, margin: '0 auto' }}
          >
            <Image
              src="/logo/brand-logo.jpg"
              alt="Vrinda Tech Digital Solutions logo"
              width={64}
              height={64}
              className="h-full w-full object-cover scale-105"
            />
          </div>
          <p className="eyebrow">Error 404</p>
          <h1 style={{ fontSize: 'var(--t-section)' }}>
            This page doesn&apos;t <span className="serif coral">exist.</span>
          </h1>
          <p className="lead" style={{ margin: '0 auto' }}>
            The link may have moved or been mistyped. Return to the main Web &amp; App Design homepage to explore our work or send a brief.
          </p>
          <div style={{ paddingTop: 8 }}>
            <Link href="/" className="btn">
              Back to Homepage
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
