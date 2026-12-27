import FARES from '../data/fares.json';
import { AIRPORT_AREAS, airportAreaPath } from '../data/airport-areas';
import { TEMPO_ROUTES, tempoRoutePath } from '../data/tempo-routes';
import { getArea } from './areas';
import { getDestination, roundTripDays, searchName } from './landing';
import { vehicleClass } from './fares';

/**
 * Two hand-written page families (meta here so the prerender and router share it):
 *   /airport-taxi-from-{area}           — data/airport-areas.js
 *   /tempo-traveller-bangalore-to-{dest} — data/tempo-routes.js
 */
export const fmtRange = ([a, b]) => {
  const f = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
  return a === b ? f(a) : `${f(a)} – ${f(b)}`.replace(/ min – (\d+) min/, '–$1 min');
};

// ---------------------------------------------------------------- airport ⇄ area
export const airportAreas = () => AIRPORT_AREAS
  .map((e) => ({ ...e, area: getArea(e.slug) }))
  .filter((e) => e.area);
export const getAirportArea = (slug) => airportAreas().find((e) => e.slug === slug) || null;
export const airportAreaFromPath = (pathname) => {
  const m = /^\/airport-taxi-from-([a-z0-9-]+)\/?$/.exec(pathname);
  return m ? getAirportArea(m[1]) : null;
};
export function airportAreaMeta(e) {
  const a = e.area;
  return {
    path: airportAreaPath(e.slug),
    title: `${e.titleName || a.name} to Bangalore Airport Taxi: ${a.airport.km} km | Fixed Fare KIA Cab 24×7`,
    description: `${a.name} to Kempegowda (Bangalore) Airport distance is ${a.airport.km} km by road: ${fmtRange(e.off)} at night, ${fmtRange(e.peak)} at peak. `
      + 'Fixed fare per car, sedan to Tempo Traveller, pickups both ways, 24×7. Call or WhatsApp.',
  };
}

// ---------------------------------------------------------------- tempo traveller × route
export const tempoCars = (cars) => cars
  .filter((c) => vehicleClass(c.name) === 'tempo' && c.price_per_km > 0 && c.available_categories?.includes('outstation'))
  .sort((a, b) => a.price_per_km - b.price_per_km);
export const tempoRoutes = () => TEMPO_ROUTES
  .map((r) => ({ ...r, dest: getDestination(r.slug) }))
  .filter((r) => r.dest);
export const getTempoRoute = (slug) => tempoRoutes().find((r) => r.slug === slug) || null;
export const tempoRouteFromPath = (pathname) => {
  const m = /^\/tempo-traveller-bangalore-to-([a-z0-9-]+)\/?$/.exec(pathname);
  return m ? getTempoRoute(m[1]) : null;
};
export function tempoMeta(r) {
  const d = r.dest;
  const name = searchName(d);
  const tt = tempoCars(FARES.fallbackCars)[0];
  const from = tt ? roundTripDays(tt, d.km, r.days[0]) : null;
  return {
    path: tempoRoutePath(r.slug),
    title: `Bangalore to ${name} Tempo Traveller: ${d.km} km | 12 Seater${from ? ` from ₹${from.toLocaleString('en-IN')}` : ' Round Trip'}`,
    description: `Bangalore to ${name} Tempo Traveller hire: ${d.km} km by road${from ? `, 12-seater round trip from ₹${from.toLocaleString('en-IN')}` : ''}, `
      + `driver allowance included, AC & non-AC. Group trip plan, stops and tips. Call 24×7.`,
  };
}
