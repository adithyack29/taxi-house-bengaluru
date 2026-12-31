/**
 * 72 additional high-search Bengaluru localities for /airport-taxi-from-{slug} landing pages.
 * None of these overlap with the existing 80 entries in data/airport-areas.js.
 * Distances and coordinates come directly from data/areas.json (OSRM).
 */
export const EXTRA_AIRPORT_AREA_SLUGS = [
  // Central & Heritage Business Districts
  'ulsoor', 'sadashivanagar', 'seshadripuram', 'shantinagar', 'wilson-garden',
  'benson-town', 'cooke-town', 'cox-town', 'brigade-road', 'church-street',
  'commercial-street', 'residency-road', 'richmond-road', 'cunningham-road',
  'infantry-road', 'lavelle-road', 'kumara-park', 'chamarajpet', 'gandhinagar',
  'chickpet', 'ashok-nagar',
  // North & Airport Corridor
  'dollars-colony', 'sanjay-nagar', 'mathikere', 'jalahalli', 'ganganagar',
  'nagavara', 'kogilu', 'kothanur', 'rachenahalli', 'chikkajala', 'bagalur',
  'kannur', 'sadahalli', 'rmv-extension',
  // East & IT Corridor
  'brookefield', 'kundalahalli', 'aecs-layout', 'doddanekkundi',
  'kadubeesanahalli', 'panathur', 'balagere', 'gunjur', 'haralur',
  'kasavanahalli', 'kadugodi', 'munnekollal', 'murugeshpalya', 'thippasandra',
  'jeevan-bima-nagar', 'kaggadasapura', 'seetharampalya', 'ramagondanahalli',
  'green-glen-layout', 'yamalur',
  // South & Hosur / Bannerghatta / Kanakapura
  'bommanahalli', 'singasandra', 'hosa-road', 'hongasandra', 'madiwala',
  'arekere', 'bilekahalli', 'gottigere', 'akshayanagar', 'konanakunte',
  'anjanapura', 'subramanyapura', 'uttarahalli', 'padmanabhanagar',
  'kumaraswamy-layout', 'yelachenahalli', 'hebbagodi',
];

/** Zone-level realistic highway corridors to KIA (Kempegowda International Airport). */
export const ZONE_AIRPORT_VIA = {
  north: 'Straight onto Bellary Road (NH 44) through Hebbal and Yelahanka, or the Hennur–Bagalur airport bypass for east-north pockets.',
  east: 'Either through KR Puram and Hennur to the Bagalur airport road, or east through Hoskote and Budigere to skip Hebbal flyover.',
  south: 'Hosur Road or Bannerghatta Road to Silk Board and Outer Ring Road north towards Hebbal, or via Sarjapur–Hoskote late at night.',
  west: 'Outer Ring Road via Yeshwanthpur to Hebbal, or through Mekhri Circle onto Bellary Road (NH 44).',
  central: 'Cunningham Road or Cubbon Road to Mekhri Circle, then Bellary Road (NH 44) past Hebbal flyover.',
};
