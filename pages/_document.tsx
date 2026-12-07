import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/logo/brand-logo.jpg" />
        <meta name="theme-color" content="#261036" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
