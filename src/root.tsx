import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router';
import { Footer } from '~/components/layout/Footer';
import { Navbar } from '~/components/layout/Navbar';
import { useInstantPageChange } from '~/hooks/useInstantPageChange';
import { assetPath } from '~/utils/url';
import './styles/app.css';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script src={assetPath('theme-init.js')} />
        <link rel="icon" type="image/svg+xml" href={assetPath('icons/favicon.svg')} />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="btn btn-primary fixed top-2 left-2 z-30 -translate-y-20 focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  useInstantPageChange(useLocation().pathname);
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function ErrorBoundary() {
  return (
    <main id="main" className="container-page py-24">
      <h1 className="text-display">Something went wrong</h1>
      <p className="mt-5 text-lg text-muted">The page could not be shown.</p>
      <a href={assetPath('')} className="btn btn-primary mt-8">
        Go to the home page
      </a>
    </main>
  );
}
