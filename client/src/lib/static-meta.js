/** Title / description for existing pages that are prerendered (shared by the page and scripts/prerender.mjs). */
export const AIRPORT_META = {
  path: '/airport',
  title: 'Airport Taxi Bangalore (KIA) | Fixed-Fare Cabs To & From Airport – Taxi House',
  description: 'Bangalore airport taxi to and from Kempegowda International Airport. One fixed fare per car, shown before you book — sedan, SUV, Innova Crysta and Tempo Traveller, 24×7.',
};
export const TARIFF_META = {
  path: '/tariff',
  title: 'Cab Rates in Bangalore | Per-km Taxi Tariff & Driver Allowance – Taxi House',
  description: 'Every Taxi House rate on one page: one-way and round-trip per-km fares, driver allowance, minimum km, airport and 8-hour local package prices.',
};
/** Home is prerendered into index.html (the SPA shell moves to app.html); index.html repeats this title/description. */
export const HOME_META = {
  path: '/',
  title: 'Taxi Service in Bangalore 24×7 | Airport & Outstation Cabs – Taxi House',
  description: 'Local Bengaluru cab company: KIA airport taxi, one-way & round-trip outstation from ₹15/km, 8hr/80km local from ₹2,100. All-in fare before you book. Call 24×7.',
};
export const CONTACT_META = {
  path: '/contact',
  title: 'Taxi House Bengaluru Contact Number | Call 77959 65640 (24×7)',
  description: 'Call +91 77959 65640 or +91 86604 84650, or WhatsApp, to book a cab in Bangalore any hour. Airport, outstation and local taxis; corporate, wedding and group quotes.',
};
export const ABOUT_META = {
  path: '/about',
  title: 'About Taxi House Bengaluru | Local Cab Company, 24×7 Drivers',
  description: 'Taxi House Bengaluru is a local cab company in Yadavanahalli serving all of Bangalore: verified drivers, clean cars and fixed all-in fares. Call +91 77959 65640.',
};
export const STATIC_META = [AIRPORT_META, TARIFF_META, CONTACT_META, ABOUT_META];

/** Legacy pages: client-rendered only, but each needs its own title and canonical (not the home page's). */
export const SERVICES_META = {
  path: '/services',
  title: 'Taxi Services in Bangalore | Local, Airport & Outstation Cabs – Taxi House',
  description: 'All Taxi House Bengaluru services: local city rides, airport transfers to KIA and outstation trips to Mysore, Coorg, Ooty and more. Call +91 77959 65640, 24×7.',
};
export const EXPLORE_META = {
  path: '/explore',
  title: 'Tour Posters & Trip Ideas – Taxi House Bengaluru',
  description: 'Trip ideas and tour posters from Taxi House Bengaluru.',
  noindex: true,
};
export const TERMS_META = {
  path: '/terms-and-conditions',
  title: 'Terms & Conditions – Taxi House Bengaluru',
  description: 'Booking terms for Taxi House Bengaluru cabs: fares, driver allowance, tolls and permits, waiting, luggage and conduct.',
};
export const REFUND_META = {
  path: '/refund-policy',
  title: 'Cancellation & Refund Policy – Taxi House Bengaluru',
  description: `Cancel a Taxi House Bengaluru booking at least 48 hours before pickup for a full refund of your advance. How refunds are processed and how long they take.`,
};

/** 404 page (prerendered to dist/404.html, served by Vercel with status 404). Not in the sitemap. */
export const NOT_FOUND_META = {
  path: '/404',
  title: 'Page not found – Taxi House Bengaluru',
  description: 'This page does not exist. Book a cab, see airport and outstation fares, or call Taxi House Bengaluru 24×7.',
  noindex: true,
};
