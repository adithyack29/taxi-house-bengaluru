import { lazy } from 'react';
import { useLocation } from 'react-router-dom';
import NotFound from './NotFound';

import { EXTRA_AIRPORT_AREA_SLUGS } from '../data/seo/extra-airport-areas';

// Each page family loads its own code + data only when visited.
const AreaRoute = lazy(() => import('./AreaRoute'));
const LandingRoute = lazy(() => import('./LandingRoute'));
const ExtraRoute = lazy(() => import('./ExtraRoute'));
const ProgrammaticSeoPage = lazy(() => import('./ProgrammaticSeoPage'));

const EXTRA_AIRPORT_SET = new Set(EXTRA_AIRPORT_AREA_SLUGS);
const PROGRAMMATIC_RE = /^\/(routes-directory|bus-rental-bangalore-to-[a-z0-9-]+|innova-crysta-bangalore-to-[a-z0-9-]+|bangalore-airport-to-[a-z0-9-]+-cab|taxi-at-[a-z0-9-]+|taxi-to-[a-z0-9-]+|(bus-rental|21-seater-mini-bus-rental|40-seater-bus-rental|50-seater-bus-rental|wedding-bus-rental|corporate-bus-rental|school-college-trip-bus-rental|kia-carens-rental|innova-rental|swift-dzire-rental|toyota-etios-rental|maruti-ertiga-rental|outstation-suv-rental|family-tour-cab-packages|pilgrimage-cab-packages|weekend-cab-packages|employee-transport-cab-service|railway-station-taxi|tech-park-taxi|hospital-taxi)-bangalore|bangalore-to-(karnataka|tamil-nadu|kerala|andhra-pradesh)-cabs|(hill-station|temple-tour|beach-trip|wildlife-safari|heritage-tour|one-day-trip)-cabs-from-bangalore|waterfall-trips-from-bangalore|bangalore-to-(mysore-ooty-coorg-tour|dharmasthala-kukke-subramanya|udupi-murudeshwar-gokarna|belur-halebidu-shravanabelagola|tirupati-srikalahasti-kanipakam|kodaikanal-munnar-tour|hampi-badami-aihole-pattadakal|chikmagalur-kemmangundi-tour)-cab|(ksr-bengaluru-majestic-railway-station|yeshwanthpur-railway-station|smvt-baiyappanahalli-railway-station|kr-puram-railway-station|bengaluru-cantonment-railway-station|kengeri-railway-station|whitefield-railway-station|majestic-bus-stand-kempegowda|shantinagar-bus-stand|madiwala-bus-stand)-taxi)\/?$/;
const COMBO_OR_REVERSE_RE = /^\/(?!bangalore-)[a-z0-9-]+-to-[a-z0-9-]+-cab\/?$/;

/** Catch-all for SEO landing pages; unknown paths get the 404 page. */
export default function SeoRoute() {
  const { pathname } = useLocation();
  const clean = pathname.replace(/\/$/, '');
  if (clean.startsWith('/airport-taxi-from-') && EXTRA_AIRPORT_SET.has(clean.slice(19))) return <ProgrammaticSeoPage />;
  if (PROGRAMMATIC_RE.test(clean) || COMBO_OR_REVERSE_RE.test(clean)) return <ProgrammaticSeoPage />;
  if (pathname.startsWith('/taxi-service-in-')) return <AreaRoute />;
  if (/^\/(airport-taxi-from|tempo-traveller-bangalore-to)-[a-z0-9-]+\/?$/.test(pathname)) return <ExtraRoute />;
  if (/^\/(bangalore-to-[a-z0-9-]+-cab|guides(\/[a-z0-9-]+)?|[a-z0-9-]+-bangalore)\/?$/.test(pathname)) return <LandingRoute />;
  return <NotFound />;
}
