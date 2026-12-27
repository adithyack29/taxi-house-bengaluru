import DESTS from '../data/destinations.json';
import FARES from '../data/fares.json';
import { BUSINESS } from '../data/business';
import { computeFare, fmtDuration, indicativeOneWay, vehicleClass, CLASS_META } from './fares';

/**
 * Route, service and guide landing pages. Every number comes from data:
 * destinations.json (OpenStreetMap + OSRM road distance from the city centre, see scripts/build-routes.py)
 * and the live / bundled car rates (fares.json, Supabase `cars`).
 */

// ---------------------------------------------------------------- destinations
export const allDestinations = () => DESTS;
const BY_SLUG = new Map(DESTS.map((d) => [d.slug, d]));
export const getDestination = (slug) => BY_SLUG.get(slug) || null;
export const destPath = (d) => `/bangalore-to-${d.slug}-cab`;
export const destFromPath = (pathname) => {
  const m = /^\/bangalore-to-([a-z0-9-]+)-cab\/?$/.exec(pathname);
  return m ? getDestination(m[1]) : null;
};
/**
 * Older / English names people still type far more often than the official ones
 * ("bangalore to mysore cab", not "mysuru"). Used in titles, H1s and descriptions; URLs keep the slug.
 */
const SEARCH_NAMES = {
  mysuru: 'Mysore', puducherry: 'Pondicherry', chikkamagaluru: 'Chikmagalur', tumakuru: 'Tumkur',
  shivamogga: 'Shimoga', hubballi: 'Hubli', mangaluru: 'Mangalore', kozhikode: 'Calicut',
  tiruchirappalli: 'Trichy', belagavi: 'Belgaum', vijayapura: 'Bijapur', ballari: 'Bellary',
  kalaburagi: 'Gulbarga', thiruvananthapuram: 'Trivandrum', 'br-hills': 'BR Hills', 'mm-hills': 'MM Hills',
};
/** The name searchers use (falls back to the official name). */
export const searchName = (d) => SEARCH_NAMES[d.slug] || d.name;
/** "Mysore (Mysuru)" where the two differ, else just the name. */
export const bothNames = (d) => (SEARCH_NAMES[d.slug] && SEARCH_NAMES[d.slug] !== d.name ? `${SEARCH_NAMES[d.slug]} (${d.name})` : d.name);
/** Other names people search for a place (district name, older spelling), shown once in the description and lede. */
export const ALSO_CALLED = {
  coorg: 'Kodagu', melukote: 'Melkote', dharmasthala: 'Sri Manjunatha temple', puducherry: 'Puducherry',
  kalaburagi: 'Kalaburagi', thiruvananthapuram: 'Thiruvananthapuram', mangaluru: 'Mangaluru', belagavi: 'Belagavi',
  'kukke-subramanya': 'Kukke', horanadu: 'Annapoorneshwari temple', athirappilly: 'Athirapally',
};
/** "254 km by road, about 3h 22m of driving on clear roads" — the direct answer to distance searches. */
export const distanceAnswer = (d) => `${d.km} km by road, about ${fmtDuration(d.min).replace(/^0h /, '')} of driving on clear roads`;

export const STATES = ['Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Puducherry'];
export const KINDS = {
  hills: 'Hill stations', wildlife: 'Wildlife & forests', heritage: 'Heritage', temple: 'Temple towns',
  beach: 'Beaches & coast', nature: 'Waterfalls & backwaters', city: 'Cities',
};
/** Round-trip "back next day" examples are only shown where that is a realistic plan. */
export const NEXT_DAY_MAX_KM = 400;

const q = encodeURIComponent;
export const destBookLinks = (d) => ({
  oneWay: `/?type=outstation&trip=one-way&drop=${q(d.drop)}&dropCoord=${d.lat},${d.lng}#book`,
  roundTrip: `/?type=outstation&trip=two-way&drop=${q(d.drop)}&dropCoord=${d.lat},${d.lng}#book`,
});

export const nearbyDestinations = (d, n = 6) => DESTS
  .filter((x) => x.slug !== d.slug)
  .map((x) => ({ x, score: Math.hypot(x.lat - d.lat, x.lng - d.lng) }))
  .sort((a, b) => a.score - b.score)
  .slice(0, n)
  .map((s) => s.x);

// ---------------------------------------------------------------- fares by car class
export const CLASS_ORDER = ['sedan', 'suv', 'crysta', 'tempo'];

/** Cheapest car per class (for the category given), with display info. */
export function classLeaders(cars, rateKey) {
  return CLASS_ORDER.map((key) => {
    const list = cars.filter((c) => vehicleClass(c.name) === key && (!rateKey || c[rateKey] > 0));
    const best = [...list].sort((a, b) => (a[rateKey] || 0) - (b[rateKey] || 0))[0];
    if (!best) return null;
    const seats = Math.max(...list.map((c) => c.seats || 0)) || best.seats;
    return { key, label: CLASS_META[key]?.label || key, car: best, seats, models: [...new Set(list.map((c) => c.name))] };
  }).filter(Boolean);
}

export const oneWayFare = (car, km) => (car?.price_per_km_one_way > 0 ? indicativeOneWay(car, km) : null);

/** Round trip leaving 7:00 AM and returning the next day, priced by the same engine as checkout. */
export function roundTripNextDay(car, km) {
  if (!(car?.price_per_km > 0)) return null;
  return computeFare({
    car,
    trip: { type: 'outstation', trip: 'two-way', date: '2030-01-07', time: '07:00', returnDate: '2030-01-08' },
    roadDistance: km * 2,
  }).total;
}

export const RT_LABEL = ['Same day', 'Back next day', 'Back on day 3', 'Back on day 4', 'Back on day 5'];
/** Round trip leaving 7 AM and returning `days - 1` days later (same day for 1), priced by the checkout engine. */
export function roundTripDays(car, km, days) {
  if (!(car?.price_per_km > 0)) return null;
  const ret = `2030-01-${String(7 + days - 1).padStart(2, '0')}`;
  return computeFare({
    car,
    trip: { type: 'outstation', trip: 'two-way', date: '2030-01-07', time: '07:00', returnDate: ret },
    roadDistance: km * 2,
  }).total;
}

export const outstationCars = (cars) => cars.filter((c) => c.available_categories?.includes('outstation'));

// ---------------------------------------------------------------- page registry (meta used by prerender)
const minOneWayRate = () => Math.min(...FARES.fallbackCars
  .filter((c) => c.available_categories?.includes('outstation') && c.price_per_km_one_way > 0)
  .map((c) => c.price_per_km_one_way));

/** Cheapest all-in one-way fare (bundled rates, same numbers the prerendered page shows). */
const minOneWayFare = (km) => Math.min(...outstationCars(FARES.fallbackCars)
  .filter((c) => c.price_per_km_one_way > 0)
  .map((c) => oneWayFare(c, km)));

/** Lowest round-trip per-km rate of a car class (bundled rates), for meta text. */
const minRtRate = (cls) => Math.min(...FARES.fallbackCars
  .filter((c) => c.available_categories?.includes('outstation') && c.price_per_km > 0 && vehicleClass(c.name) === cls)
  .map((c) => c.price_per_km));

export function destMeta(d) {
  const permit = d.state !== 'Karnataka';
  const name = searchName(d);
  const fare = minOneWayFare(d.km).toLocaleString('en-IN');
  const aka = ALSO_CALLED[d.slug] && ALSO_CALLED[d.slug] !== name && ALSO_CALLED[d.slug] !== d.name ? ` (${ALSO_CALLED[d.slug]})` : '';
  return {
    path: destPath(d),
    // Distance first: most searches for these routes are "bangalore to X distance" or "X by car".
    title: `Bangalore to ${name} Cab: ${d.km} km by Road | One Way & Round Trip`,
    description: `Bangalore to ${bothNames(d)}${aka} is ${distanceAnswer(d)}. Cab one-way drop from ₹${fare} or round trip in a sedan, SUV, `
      + `Innova Crysta or Tempo Traveller. All-in fares${permit ? ', permit at actuals' : ''}. Call ${BUSINESS.phoneDisplay}, 24×7.`,
  };
}

export const SERVICES = [
  {
    slug: 'outstation-cabs-bangalore',
    title: 'Outstation Cabs from Bangalore | Intercity Taxi, One Way & Round Trip',
    description: `Outstation cabs from Bangalore to ${DESTS.length} destinations in Karnataka, Tamil Nadu, Kerala and Andhra Pradesh. One-way drops and round trips, all-in fares, 24×7.`,
  },
  {
    slug: 'one-way-taxi-bangalore',
    title: 'One Way Taxi from Bangalore | Drop Taxi, Pay One Way Only – Taxi House',
    description: `One-way drop taxi from Bangalore from ₹${minOneWayRate()}/km — pay for one way, not the return. Fares to Mysuru, Coorg, Chennai, Tirupati and more, driver allowance included.`,
  },
  {
    slug: 'round-trip-cabs-bangalore',
    title: 'Round Trip Cabs from Bangalore | Outstation Return Taxi – Taxi House',
    description: 'Round-trip outstation cabs from Bangalore at lower per-km rates. Clear billing: 300 km minimum per day, driver allowance per day, 15% advance, full refund 48h before.',
  },
  {
    slug: 'local-taxi-bangalore',
    title: 'Local Taxi in Bangalore: 8 Hours 80 KM Car with Driver | Local Cab Rates',
    description: 'Hire a car with a driver in Bangalore for 8 hours / 80 km — sedan, SUV, Innova Crysta or Tempo Traveller. Fixed package fares, pickup anywhere in the city.',
  },
  {
    slug: 'tempo-traveller-rental-bangalore',
    title: 'Tempo Traveller Rental in Bangalore | 12 Seater AC & Non-AC – Taxi House',
    description: '12-seater Tempo Traveller on rent in Bangalore with driver — AC and non-AC, outstation round trips and 8-hour local packages. Per-km fares shown upfront.',
  },
  {
    slug: 'innova-crysta-rental-bangalore',
    title: `Innova Crysta Taxi in Bangalore: ₹${minRtRate('crysta')}/km | Rent with Driver`,
    description: 'Toyota Innova Crysta with driver in Bangalore — AC and non-AC, one-way drops, round trips, airport runs and local packages. 7 seats, all-in fares.',
  },
  {
    slug: 'corporate-cab-service-bangalore',
    title: 'Corporate Cab Services in Bangalore | Company & Employee Taxi, 24×7',
    description: 'Corporate cab service in Bangalore: airport transfers, client pickups, team outstation trips and local cars with drivers. Request a corporate account quote.',
  },
  {
    slug: 'wedding-car-rental-bangalore',
    title: 'Wedding Car Rental in Bangalore | Guest Cabs & Fleet – Taxi House',
    description: 'Wedding cars and guest transport in Bangalore — sedans, Innova Crysta and Tempo Travellers with drivers for the wedding day, venue runs and airport pickups.',
  },
  {
    slug: 'pet-friendly-taxi-bangalore',
    title: 'Pet Friendly Taxi in Bangalore | Travel with Dogs & Cats – Taxi House',
    description: `Pet-friendly cabs in Bangalore for airport runs and outstation trips with your dog or cat. Flat ₹${FARES.policies.petFee} pet fee, sedan to Innova Crysta, 24×7.`,
  },
  {
    slug: 'sightseeing-cab-bangalore',
    title: 'Bangalore Sightseeing Cab | Full-Day City Tour with Driver – Taxi House',
    description: 'Bangalore city sightseeing by cab: Lalbagh, Bangalore Palace, Cubbon Park, ISKCON, Bull Temple and more in one day with a local driver. 8 hr / 80 km package.',
  },
  {
    slug: 'taxi-rate-per-km-bangalore',
    title: `Cab Rate Per Km in Bangalore from ₹${minRtRate('sedan')} | Dzire, Etios, Ertiga, Innova`,
    description: `Cab per km rates in Bangalore: sedan (Dzire, Etios) ₹${minRtRate('sedan')}/km, Ertiga ₹${minRtRate('suv')}/km, Innova Crysta ₹${minRtRate('crysta')}/km, `
      + `Tempo Traveller ₹${minRtRate('tempo')}/km on round trips, plus driver allowance and 8 hr / 80 km local fares.`,
  },
  {
    slug: 'sedan-taxi-rate-per-km-bangalore',
    title: `Swift Dzire & Etios Taxi Rate Per Km in Bangalore: ₹${minRtRate('sedan')}/km`,
    description: `Swift Dzire and Toyota Etios taxi rate in Bangalore: ₹${minRtRate('sedan')}/km on outstation round trips with driver, 300 km minimum per day, `
      + 'plus driver allowance. Example trip fares and 8 hr / 80 km local sedan prices.',
  },
  {
    slug: 'ertiga-taxi-rate-per-km-bangalore',
    title: `Ertiga Taxi Rate Per Km in Bangalore: ₹${minRtRate('suv')}/km | 7 Seater Cab`,
    description: `Ertiga, Kia Carens and Innova (6–7 seater) taxi rate in Bangalore: ₹${minRtRate('suv')}/km on outstation round trips with driver, `
      + 'plus driver allowance. Example trip fares and 8 hr / 80 km local prices.',
  },
].map((s) => ({ ...s, path: `/${s.slug}` }));
export const getService = (slug) => SERVICES.find((s) => s.slug === slug) || null;

export const GUIDES = [
  {
    slug: 'bangalore-airport-taxi-fare',
    title: 'Bangalore Airport Taxi Fare Guide | KIA Cab Distance from Every Area',
    description: 'How much is a taxi to Bangalore airport (KIA)? Road distance from 50+ areas, how fixed airport fares work and tips for catching your flight.',
    h1: 'Bangalore airport taxi: distances and fares',
  },
  {
    slug: 'one-way-vs-round-trip-cab',
    title: 'One Way vs Round Trip Cab from Bangalore: Which Is Cheaper?',
    description: 'One-way drop or round trip? Real fare comparisons for routes from Bangalore and a simple rule for choosing the cheaper option.',
    h1: 'One way or round trip: which is cheaper?',
  },
  {
    slug: 'weekend-getaways-from-bangalore',
    title: 'Weekend Getaways from Bangalore by Cab: How to Plan, Distances & Fares',
    description: 'How to plan a weekend trip from Bangalore by taxi, and where to go: hill stations, wildlife, heritage and temple towns, with road distance, drive time and cab fare for each.',
    h1: 'Weekend getaways from Bangalore by cab',
  },
  {
    slug: 'bangalore-to-coorg-road-trip',
    title: 'Bangalore to Coorg Road Trip: 2 & 3-Day Itinerary by Car',
    description: 'A tested Bangalore to Coorg itinerary by car: when to leave, where to stop, what to see each day in Madikeri and around, and what the cab costs.',
    h1: 'Bangalore to Coorg road trip: 2- and 3-day itinerary',
  },
  {
    slug: 'tempo-traveller-vs-innova-crysta',
    title: 'Tempo Traveller vs Innova Crysta: Which for Your Group Trip?',
    description: '7 people or 12? Hills or highway? Seats, luggage, comfort and cost per head compared for group trips from Bangalore.',
    h1: 'Tempo Traveller vs Innova Crysta: which one for your group?',
  },
  {
    slug: 'bangalore-to-ooty-by-road',
    title: 'Bangalore to Ooty by Road: Route, Bandipur Timings & Stops',
    description: 'Driving from Bangalore to Ooty: the route through Mysuru and Bandipur, the forest road night closure, Kalhatti vs Gudalur ghat, stops and cab fares.',
    h1: 'Bangalore to Ooty by road: route, timings and stops',
  },
  {
    slug: 'bangalore-airport-pickup-guide',
    title: 'Bangalore Airport Pickup (T1 & T2): When to Leave & How to Meet Your Cab',
    description: 'Kempegowda Airport (BLR) taxi pickup at T1 and T2: how to meet your driver after landing, how long the drive takes from each part of Bangalore and when to leave for your flight.',
    h1: 'Bangalore airport taxi guide: timings, terminals and pickups',
  },
  {
    slug: 'bangalore-to-mysore-day-trip',
    title: 'Bangalore to Mysore One-Day Trip by Cab: Itinerary & Fares',
    description: 'Mysore in one day from Bangalore: an hour-by-hour plan for Srirangapatna, the palace, Chamundi Hills and Brindavan Gardens, with cab fares.',
    h1: 'Bangalore to Mysore in one day: itinerary by cab',
  },
  {
    slug: 'bangalore-to-tirupati-by-car',
    title: 'Bangalore to Tirupati by Car: Route, Darshan Plan & Taxi Fare',
    description: 'Bangalore to Tirupati by taxi: the route, AP permit, same-day and 2-day darshan plans, and one-way and round-trip cab fares.',
    h1: 'Bangalore to Tirupati by car: route and darshan plan',
  },
  {
    slug: 'bangalore-to-chikmagalur-itinerary',
    title: 'Bangalore to Chikmagalur by Cab: 2–3 Day Itinerary',
    description: 'Coffee estates, Mullayanagiri sunrise, Belur and Kemmangundi: a 2–3 day Chikmagalur itinerary from Bangalore by taxi, with fares.',
    h1: 'Bangalore to Chikmagalur: a 2–3 day itinerary by cab',
  },
  {
    slug: 'places-near-bangalore-within-150-km',
    title: 'Tourist Places Within 150 km of Bangalore: One Day Trips by Car',
    description: 'Places to visit within 150 km of Bangalore for a one-day trip: Nandi Hills, Shivanasamudra, Lepakshi, Melukote, temples and waterfalls, with road distance and cab fares for each.',
    h1: 'Places near Bangalore within 150 km',
  },
  {
    slug: 'interstate-taxi-permit-from-bangalore',
    title: 'Taxi Permit Charges: Karnataka to Tamil Nadu, Kerala & AP (TP Explained)',
    description: 'Interstate permit (TP) for a Karnataka taxi going to Tamil Nadu, Kerala, Andhra Pradesh or Puducherry: which trips need one, why charges depend on the car and seats, and how it is billed at actuals.',
    h1: 'Interstate taxi permits from Bangalore, explained',
  },
  {
    slug: 'bangalore-to-wayanad-by-road',
    title: 'Bangalore to Wayanad by Road: Routes, Forest Timings & Fares',
    description: 'Two road routes from Bangalore to Wayanad, the forest night closures on both, when to leave, what to see and taxi fares.',
    h1: 'Bangalore to Wayanad by road: routes and timings',
  },
  {
    slug: 'bangalore-to-pondicherry-road-trip',
    title: 'Bangalore to Pondicherry via Tiruvannamalai: Road Trip Route & Cab Fare',
    description: 'Bangalore to Pondicherry by car: the routes via Tiruvannamalai or Vellore, a 2-day plan for White Town and Auroville, permits and fares.',
    h1: 'Bangalore to Pondicherry road trip',
  },
  {
    slug: 'monsoon-trips-from-bangalore',
    title: 'Monsoon Road Trips from Bangalore: 8 Places & Safety Tips',
    description: 'Sakleshpur, Agumbe, Jog Falls, Coorg and more: the best monsoon trips from Bangalore by cab, and how to drive the ghats safely in the rain.',
    h1: 'Monsoon road trips from Bangalore',
  },
  {
    slug: 'temple-trips-from-bangalore',
    title: 'Temple Trips from Bangalore by Car: Dharmasthala, Kukke, Udupi & More',
    description: 'Plan a temple circuit from Bangalore by taxi: Dharmasthala and Kukke Subramanya, Udupi, Sringeri and Horanadu, with routes and fares.',
    h1: 'Temple trips from Bangalore by car',
  },
  {
    slug: 'bangalore-to-hampi-by-car',
    title: 'Bangalore to Hampi by Car: 2-Day Plan, Route & Taxi Fare',
    description: 'Bangalore to Hampi by taxi: the NH 48 route via Chitradurga, a 2-day plan for the monuments, extensions to Badami and fares.',
    h1: 'Bangalore to Hampi by car: 2-day plan',
  },
  {
    slug: 'night-airport-taxi-bangalore',
    title: 'Night Airport Taxi in Bangalore: 24×7 KIA Cabs Without Surge',
    description: 'Booking a cab to or from Bangalore airport between midnight and 6 AM: fixed fares, night allowance explained, drive times and safety.',
    h1: 'Night airport taxi in Bangalore',
  },
  {
    slug: 'ooty-vs-kodaikanal-from-bangalore',
    title: 'Ooty vs Kodaikanal from Bangalore: Which Hill Station?',
    description: 'Distance, drive time, routes, road closures and the feel of each: how to choose between Ooty and Kodaikanal for a trip from Bangalore.',
    h1: 'Ooty vs Kodaikanal: which hill station from Bangalore?',
  },
  {
    slug: 'bandipur-night-traffic-ban-timings',
    title: 'Bandipur Night Traffic Ban Timings: Bangalore to Ooty & Wayanad',
    description: 'The Bandipur and Mudumalai forest roads close to traffic from 9 PM to 6 AM. What that means for a Bangalore to Ooty or Wayanad drive, when to leave and the routes that stay open.',
    h1: 'Bandipur night traffic ban: timings and routes',
  },
  {
    slug: 'pet-friendly-outstation-trips-from-bangalore',
    title: 'Pet Friendly Outstation Cabs from Bangalore: Road Trips with Your Dog',
    description: 'Taking your dog or cat on an outstation trip from Bangalore by cab: booking, the right car, what to pack, stops on the way and choosing a pet-friendly stay.',
    h1: 'Outstation trips with your pet: a cab guide',
  },
  {
    slug: 'outstation-cab-with-elderly-parents-and-kids',
    title: 'Outstation Cab with Elderly Parents or Kids from Bangalore: Tips',
    description: 'Planning a family road trip from Bangalore with elderly parents or small children: choosing the car, timing the drive, stops, temple visits, motion sickness and what to pack.',
    h1: 'Road trips with elderly parents and kids: a cab guide',
  },
].map((g) => ({ ...g, path: `/guides/${g.slug}` }));
export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug) || null;

export const GUIDES_INDEX = {
  path: '/guides',
  title: 'Bangalore Cab & Travel Guides – Taxi House Bengaluru',
  description: 'Practical guides for travelling from Bangalore by cab: airport timings and fares, road-trip itineraries for Coorg, Ooty, Mysore and Tirupati, permits and group travel.',
};

// ---------------------------------------------------------------- JSON-LD
export function breadcrumbLd(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${BUSINESS.url}${path}` })),
  };
}
export const faqLd = (faq) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
export const ldGraph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });
