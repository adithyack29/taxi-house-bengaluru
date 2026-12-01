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
/** Home is not prerendered (it is index.html itself), so index.html repeats this title/description. */
export const HOME_META = {
  path: '/',
  title: 'Taxi House Bengaluru | 24×7 Taxi Service in Bangalore – Call 77959 65640',
  description: 'Book a taxi in Bangalore 24×7: airport cabs to KIA, one-way and round-trip outstation, 8-hour local rentals. All-in fares before you book. Call or WhatsApp +91 77959 65640.',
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
