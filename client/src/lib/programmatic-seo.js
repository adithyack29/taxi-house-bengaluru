import FARES from '../data/fares.json';
import { getArea } from './areas';
import { getDestination, oneWayFare, outstationCars, roundTripDays, searchName } from './landing';
import { vehicleClass } from './fares';
import {
  BUS_SERVICES, STATE_HUBS, THEME_HUBS, TOUR_PACKAGES, USE_CASE_PAGES, VEHICLE_PAGES,
} from '../data/seo/bus-and-vehicles';
import { HOSPITALS, TECH_PARKS, TRANSIT_HUBS } from '../data/seo/transit-tech-hospitals';
import { EXTRA_AIRPORT_AREA_SLUGS, ZONE_AIRPORT_VIA } from '../data/seo/extra-airport-areas';
import {
  AIRPORT_TO_DEST_SLUGS, BUS_ROUTE_SLUGS, COMBO_AREA_SLUGS, COMBO_ROUTE_SLUGS, INNOVA_ROUTE_SLUGS,
} from '../data/seo/route-configs';
import { allDestinations } from './landing';

/**
 * Unified registry & metadata builder for all programmatic SEO landing pages.
 * Keeps every existing page, route, and style untouched while adding ~585 high-intent,
 * data-verified, prerendered pages to dist/ and sitemap.xml.
 */

const trim = (s, max) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const sp = cut.lastIndexOf(' ');
  return `${(sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[|,–—·:;-]+$/, '')}…`;
};

const busCarsAll = () => FARES.fallbackCars
  .filter((c) => vehicleClass(c.name) === 'bus')
  .sort((a, b) => a.seats - b.seats || a.price_per_km - b.price_per_km);

export const filterBuses = (cars, filter) => {
  const buses = cars.filter((c) => vehicleClass(c.name) === 'bus');
  if (!filter || filter === 'all') return buses.sort((a, b) => a.seats - b.seats || a.price_per_km - b.price_per_km);
  return buses.filter((c) => String(c.seats) === String(filter)).sort((a, b) => a.price_per_km - b.price_per_km);
};

export const crystaCars = (cars) => cars
  .filter((c) => vehicleClass(c.name) === 'crysta' && c.available_categories?.includes('outstation'))
  .sort((a, b) => (a.price_per_km || 0) - (b.price_per_km || 0));

const minOwSedan = () => {
  const c = outstationCars(FARES.fallbackCars)
    .filter((x) => vehicleClass(x.name) === 'sedan' && x.price_per_km_one_way > 0)
    .sort((a, b) => a.price_per_km_one_way - b.price_per_km_one_way)[0];
  return c || null;
};

const minRtBus = (filter = 'all') => {
  const list = filterBuses(FARES.fallbackCars, filter);
  return list.length ? Math.min(...list.map((b) => b.price_per_km)) : null;
};

const daysForKm = (km) => {
  if (km <= 160) return [1, 2];
  if (km <= 350) return [2, 3];
  if (km <= 550) return [3, 4];
  return [4, 5];
};

const estimateOffPeak = (km) => {
  const lo = Math.max(15, Math.round(km * 1.45 / 5) * 5);
  const hi = Math.max(lo + 10, Math.round(km * 1.9 / 5) * 5);
  return [lo, hi];
};

const estimatePeak = (km, zone) => {
  const mult = zone === 'north' ? [2.1, 2.8] : zone === 'east' ? [2.6, 3.6] : zone === 'south' ? [2.8, 3.9] : [2.4, 3.4];
  const lo = Math.max(25, Math.round(km * mult[0] / 5) * 5);
  const hi = Math.max(lo + 15, Math.round(km * mult[1] / 5) * 5);
  return [lo, hi];
};

// ---------------------------------------------------------------- build unified page list
let CACHE = null;

function buildAllPages() {
  if (CACHE) return CACHE;
  const sedanOw = minOwSedan();
  const busMin = minRtBus('all');
  const crystaMin = crystaCars(FARES.fallbackCars)[0];
  const devanahalli = getArea('devanahalli');
  const list = [];

  // 1. Bus rental service & hub pages (7)
  for (const s of BUS_SERVICES) {
    list.push({
      type: 'bus-service',
      path: `/${s.slug}`,
      title: trim(s.title, 68),
      description: trim(s.description, 158),
      data: s,
    });
  }

  // 2. Bus rental outstation route pages (25)
  for (const slug of BUS_ROUTE_SLUGS) {
    const dest = getDestination(slug);
    if (!dest) continue;
    const name = searchName(dest);
    const days = daysForKm(dest.km);
    const b21 = busCarsAll()[0];
    const fromFare = b21 ? roundTripDays(b21, dest.km, days[0]) : null;
    const tFull = `Bangalore to ${name} Bus Rental: 21, 40 & 50 Seater (${dest.km} km)`;
    const tShort = `Bangalore to ${name} Bus Rental: 21–50 Seater (${dest.km} km)`;
    list.push({
      type: 'bus-route',
      path: `/bus-rental-bangalore-to-${slug}`,
      title: tFull.length <= 68 ? tFull : tShort,
      description: trim(
        `Hire 21, 40 or 50 seater bus from Bangalore to ${name} (${dest.km} km). AC & non-AC round trip${fromFare ? ` from ₹${fromFare.toLocaleString('en-IN')}` : ''}. Call 24×7.`,
        158,
      ),
      data: { dest, days },
    });
  }

  // 3. Innova Crysta outstation route pages (45)
  for (const slug of INNOVA_ROUTE_SLUGS) {
    const dest = getDestination(slug);
    if (!dest) continue;
    const name = searchName(dest);
    const days = daysForKm(dest.km);
    const ow = crystaMin ? oneWayFare(crystaMin, dest.km) : null;
    const tFull = `Bangalore to ${name} Innova Crysta Cab: ${dest.km} km | AC 7 Seater`;
    const tShort = `Bangalore to ${name} Innova Crysta: ${dest.km} km | 7 Seater`;
    list.push({
      type: 'innova-route',
      path: `/innova-crysta-bangalore-to-${slug}`,
      title: tFull.length <= 68 ? tFull : tShort,
      description: trim(
        `Book Innova Crysta from Bangalore to ${name} (${dest.km} km). One-way${ow ? ` from ₹${ow.toLocaleString('en-IN')}` : ''} or round trip, AC & non-AC 7-seater with driver. Call 24×7.`,
        158,
      ),
      data: { dest, days },
    });
  }

  // 4. Reverse one-way drop taxi pages (all 93 destinations)
  for (const dest of allDestinations()) {
    const name = searchName(dest);
    const ow = sedanOw ? oneWayFare(sedanOw, dest.km) : null;
    const tFull = `${name} to Bangalore Cab: ${dest.km} km | One Way & Airport Drop`;
    const tShort = `${name} to Bangalore Cab: ${dest.km} km | One Way Drop`;
    list.push({
      type: 'reverse-route',
      path: `/${dest.slug}-to-bangalore-cab`,
      title: tFull.length <= 68 ? tFull : tShort,
      description: trim(
        `${name} to Bangalore one-way drop taxi (${dest.km} km)${ow ? ` from ₹${ow.toLocaleString('en-IN')}` : ''}. Sedan, Ertiga & Innova Crysta with driver for city & KIA airport drops.`,
        158,
      ),
      data: { dest },
    });
  }

  // 5. Bangalore Airport (BLR) to outstation direct cab pages (50)
  for (const slug of AIRPORT_TO_DEST_SLUGS) {
    const dest = getDestination(slug);
    if (!dest) continue;
    const name = searchName(dest);
    const devLeg = devanahalli?.routes?.[slug] || null;
    const refKm = devLeg ? devLeg.km : dest.km;
    const ow = sedanOw ? oneWayFare(sedanOw, refKm) : null;
    const tFull = `Bangalore Airport to ${name} Cab | T1 & T2 Outstation Taxi 24×7`;
    const tMed = `Bangalore Airport to ${name} Cab | T1 & T2 Taxi 24×7`;
    const tShort = `BLR Airport to ${name} Cab | 24×7 Outstation Taxi`;
    list.push({
      type: 'airport-to-dest',
      path: `/bangalore-airport-to-${slug}-cab`,
      title: tFull.length <= 68 ? tFull : (tMed.length <= 68 ? tMed : tShort),
      description: trim(
        `Direct taxi from Kempegowda Airport (BLR T1/T2) to ${name}${devLeg ? ` (${devLeg.km} km)` : ''}${ow ? `, sedan one-way from ₹${ow.toLocaleString('en-IN')}` : ''}. Fixed upfront quote, 24×7.`,
        158,
      ),
      data: { dest, devLeg },
    });
  }

  // 6. Extra 72 airport-from-area pages (zero overlap with existing 80)
  for (const slug of EXTRA_AIRPORT_AREA_SLUGS) {
    const area = getArea(slug);
    if (!area) continue;
    const off = estimateOffPeak(area.airport.km);
    const peak = estimatePeak(area.airport.km, area.zone);
    const tFull = `${area.name} to Bangalore Airport Taxi: ${area.airport.km} km | Fixed KIA Cab`;
    const tShort = `${area.name} to BLR Airport Taxi: ${area.airport.km} km | Fixed Fare`;
    list.push({
      type: 'extra-airport-area',
      path: `/airport-taxi-from-${slug}`,
      title: tFull.length <= 68 ? tFull : tShort,
      description: trim(
        `${area.name} to Kempegowda (BLR) Airport is ${area.airport.km} km. Fixed fare per car, sedan to Tempo Traveller, 24×7 pickups & drops. Call or WhatsApp.`,
        158,
      ),
      data: {
        area,
        off,
        peak,
        via: ZONE_AIRPORT_VIA[area.zone] || ZONE_AIRPORT_VIA.central,
      },
    });
  }

  // 7. Railway station & bus stand taxi hub + 10 pages
  list.push({
    type: 'transit-hub',
    path: '/railway-station-taxi-bangalore',
    title: 'Railway Station & Bus Stand Taxi Bangalore | 24×7 Pickup & Drop',
    description: 'Pre-booked cabs for KSR Majestic, Yeshwanthpur, SMVT Baiyappanahalli, KR Puram, Cantonment, Kengeri stations & bus stands. Airport & outstation 24×7.',
    data: { hubs: TRANSIT_HUBS },
  });
  for (const h of TRANSIT_HUBS) {
    const area = getArea(h.areaSlug);
    list.push({
      type: 'transit-page',
      path: `/${h.slug}`,
      title: trim(`${h.shortName} Taxi | 24×7 Pickup, Drop & Airport Cab`, 68),
      description: trim(
        `Pre-book cabs at ${h.name}${area ? ` (${area.airport.km} km to BLR airport)` : ''}. Local 8hr/80km, airport fixed fares & outstation drops. Call 24×7.`,
        158,
      ),
      data: { hub: h, area },
    });
  }

  // 8. Tech park taxi hub + 15 pages
  list.push({
    type: 'tech-hub',
    path: '/tech-park-taxi-bangalore',
    title: 'Tech Park & IT Corridor Taxi Bangalore | Airport & Corporate Cabs',
    description: '24×7 airport transfers, corporate sedans, Innova Crysta & team buses across Manyata, ITPL, Bellandur, Bagmane, Electronic City & ORR tech parks.',
    data: { parks: TECH_PARKS },
  });
  for (const tp of TECH_PARKS) {
    const area = getArea(tp.areaSlug);
    const short = tp.name.replace(/\s*\([^)]*\)/g, '').trim();
    const rawTitle = `Taxi at ${short} | Airport & Corporate Cabs`;
    list.push({
      type: 'tech-page',
      path: `/taxi-at-${tp.slug}`,
      title: rawTitle.length <= 68 ? rawTitle : `Taxi at ${short} | 24×7 Cab`,
      description: trim(
        `Book cabs at ${tp.name}${area ? ` (${area.airport.km} km to KIA airport)` : ''}. Executive sedans, Innova Crysta, Tempo Traveller & buses for team travel.`,
        158,
      ),
      data: { park: tp, area },
    });
  }

  // 9. Hospital taxi hub + 12 pages
  list.push({
    type: 'hospital-hub',
    path: '/hospital-taxi-bangalore',
    title: 'Hospital Taxi Service in Bangalore | 24×7 Patient & Family Cabs',
    description: 'Reliable 24×7 AC sedans & Innova cabs for Narayana Health, Manipal, Apollo, St John’s, Fortis, Aster CMI, NIMHANS, Kidwai & Sakra hospital transfers.',
    data: { hospitals: HOSPITALS },
  });
  for (const hosp of HOSPITALS) {
    const area = getArea(hosp.areaSlug);
    const short = hosp.name.replace(/\s*\([^)]*\)/g, '').trim();
    const rawTitle = `Taxi to ${short} | 24×7 Airport & Outstation Cab`;
    const altTitle = `Taxi to ${short} | 24×7 Patient Cab`;
    list.push({
      type: 'hospital-page',
      path: `/taxi-to-${hosp.slug}`,
      title: rawTitle.length <= 68 ? rawTitle : (altTitle.length <= 68 ? altTitle : `Taxi to ${short} Bangalore`),
      description: trim(
        `Clean, comfortable AC cabs for ${hosp.name}${area ? ` (${area.airport.km} km to BLR airport)` : ''}. Local, discharge, airport & outstation family transfers.`,
        158,
      ),
      data: { hospital: hosp, area },
    });
  }

  // 10. Top 25 areas × 9 OSRM routes = 225 verified combo pages
  for (const aSlug of COMBO_AREA_SLUGS) {
    const area = getArea(aSlug);
    if (!area) continue;
    for (const rSlug of COMBO_ROUTE_SLUGS) {
      const dest = getDestination(rSlug);
      const leg = area.routes?.[rSlug];
      if (!dest || !leg) continue;
      const name = searchName(dest);
      const ow = sedanOw ? oneWayFare(sedanOw, leg.km) : null;
      const tFull = `${area.name} to ${name} Cab: ${leg.km} km | One Way & Round Trip`;
      const tShort = `${area.name} to ${name} Cab: ${leg.km} km | Taxi`;
      list.push({
        type: 'area-route-combo',
        path: `/${aSlug}-to-${rSlug}-cab`,
        title: tFull.length <= 68 ? tFull : tShort,
        description: trim(
          `${area.name} to ${name} taxi is ${leg.km} km by road. One-way sedan${ow ? ` from ₹${ow.toLocaleString('en-IN')}` : ''}, Ertiga, Innova Crysta & Tempo Traveller. Pickup 24×7.`,
          158,
        ),
        data: { area, dest, leg },
      });
    }
  }

  // 11. Vehicle-specific pages (5)
  for (const v of VEHICLE_PAGES) {
    list.push({
      type: 'vehicle-page',
      path: `/${v.slug}`,
      title: trim(v.title, 68),
      description: trim(v.description, 158),
      data: v,
    });
  }

  // 12. Use-case pages (5)
  for (const u of USE_CASE_PAGES) {
    list.push({
      type: 'use-case',
      path: `/${u.slug}`,
      title: trim(u.title, 68),
      description: trim(u.description, 158),
      data: u,
    });
  }

  // 13. Regional state hubs (4)
  for (const st of STATE_HUBS) {
    list.push({
      type: 'state-hub',
      path: `/${st.slug}`,
      title: trim(st.title, 68),
      description: trim(st.description, 158),
      data: st,
    });
  }

  // 14. Theme hubs (7)
  for (const th of THEME_HUBS) {
    list.push({
      type: 'theme-hub',
      path: `/${th.slug}`,
      title: trim(th.title, 68),
      description: trim(th.description, 158),
      data: th,
    });
  }

  // 15. Multi-city tour packages (8)
  for (const pkg of TOUR_PACKAGES) {
    list.push({
      type: 'tour-package',
      path: `/${pkg.slug}`,
      title: trim(pkg.title, 68),
      description: trim(pkg.description, 158),
      data: pkg,
    });
  }

  // 16. Master HTML routes directory (1) for instant crawler discovery
  list.push({
    type: 'directory',
    path: '/routes-directory',
    title: 'All Routes, Bus Rentals, Transit & Airport Cab Pages – Taxi House',
    description: 'Complete directory of Taxi House Bengaluru landing pages: 21–50 seater buses, Innova Crysta routes, reverse drop taxis, airport routes, railway stations, tech parks & hospitals.',
    data: { busMin },
  });

  CACHE = list;
  return list;
}

const getMap = () => {
  const map = new Map();
  for (const p of buildAllPages()) map.set(p.path, p);
  return map;
};

let PATH_MAP = null;
export const allProgrammaticPages = () => buildAllPages();
export const allProgrammaticMeta = () => buildAllPages().map(({ path, title, description }) => ({ path, title, description }));
export const findProgrammaticPage = (pathname) => {
  if (!PATH_MAP) PATH_MAP = getMap();
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return PATH_MAP.get(clean) || null;
};

export const daysForRouteKm = daysForKm;
export const busCarsFromFleet = filterBuses;
