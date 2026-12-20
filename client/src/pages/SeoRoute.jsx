import { lazy } from 'react';
import { useLocation } from 'react-router-dom';
import NotFound from './NotFound';

// Each page family loads its own code + data only when visited.
const AreaRoute = lazy(() => import('./AreaRoute'));
const LandingRoute = lazy(() => import('./LandingRoute'));
const ExtraRoute = lazy(() => import('./ExtraRoute'));

/** Catch-all for SEO landing pages; unknown paths get the 404 page. */
export default function SeoRoute() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/taxi-service-in-')) return <AreaRoute />;
  if (/^\/(airport-taxi-from|tempo-traveller-bangalore-to)-[a-z0-9-]+\/?$/.test(pathname)) return <ExtraRoute />;
  if (/^\/(bangalore-to-[a-z0-9-]+-cab|guides(\/[a-z0-9-]+)?|[a-z0-9-]+-bangalore)\/?$/.test(pathname)) return <LandingRoute />;
  return <NotFound />;
}
