/**
 * Hand-written group-travel notes for /tempo-traveller-bangalore-to-{dest} pages.
 * Distances and fares come from destinations.json + the live Tempo Traveller rates.
 * days = the package lengths that make sense for that destination.
 */
export const TEMPO_ROUTES = [
  {
    slug: 'mysuru', days: [1, 2],
    who: 'Family outings, school and college trips, and office day-outs',
    plan: 'Most groups do Mysore as a long day trip on the expressway: Srirangapatna on the way in, Mysore Palace and Chamundi Hills in the afternoon, and Brindavan Gardens in the evening before driving back. A 2-day plan adds the zoo, St Philomena’s Church and a relaxed evening at the palace if it is a Sunday illumination night.',
    tips: ['Leave by 6:30 AM to be at Srirangapatna before the tour buses.', 'Mysore Palace has dedicated parking for vans and buses near the south gate.', 'The Mysuru zoo is closed on Tuesdays — plan around it.'],
  },
  {
    slug: 'coorg', days: [2, 3],
    who: 'Extended families, friends’ weekend trips and corporate offsites',
    plan: 'Coorg is the classic group weekend: drive in via Bylakuppe’s Golden Temple, stay at an estate homestay near Madikeri, and spend the second day at Talacauvery, Bhagamandala and Raja’s Seat. A third day adds Dubare elephant camp and Nisargadhama on the way home.',
    tips: ['Check that your homestay’s estate road can take a 12-seater — some steep, narrow tracks cannot, and the driver will drop you at the main road.', 'Mandalpatti’s last stretch needs a hired jeep, not the Tempo.', 'In the monsoon, avoid driving the ghat after dark.'],
  },
  {
    slug: 'ooty', days: [2, 3],
    who: 'Family holidays, college trips and groups of friends',
    plan: 'The group route to Ooty goes through Mysuru, Bandipur and Mudumalai, then up the Gudalur ghat. With two days you get the Botanical Garden, the lake and Doddabetta; a third day adds Coonoor’s tea estates and Sim’s Park, or the toy train from Ooty to Coonoor.',
    tips: ['The Bandipur–Mudumalai forest stretch is closed to traffic at night (roughly 9 PM to 6 AM) — leave Bangalore by 5–6 AM.', 'Larger vehicles normally use the Gudalur ghat rather than the steep Kalhatti ghat with its 36 hairpin bends.', 'Book toy-train seats online well ahead; they sell out on weekends.'],
  },
  {
    slug: 'tirupati', days: [1, 2],
    who: 'Pilgrim families and temple groups',
    plan: 'Tirupati is the most-requested Tempo Traveller trip from Bangalore: leave very early, go up the ghat to Tirumala for darshan, and either drive back the same night or stay over and visit Sri Padmavathi Ammavari temple at Tiruchanur and Srikalahasti the next day.',
    tips: ['Book your darshan slot (Special Entry or Sarva) on the TTD website before you fix the travel date.', 'Vehicles are checked at the Alipiri toll gate; carry ID for every passenger.', 'An Andhra Pradesh entry permit is needed for a Karnataka taxi — paid at actuals.'],
  },
  {
    slug: 'chikkamagaluru', days: [2, 3],
    who: 'Friends’ groups, offsites and family weekends in coffee country',
    plan: 'Drive in via Hassan with a stop at the Belur and Halebidu temples, stay on a coffee estate, and spend a day on the Mullayanagiri–Baba Budangiri ridge. A third day adds Kemmangundi or Hebbe Falls.',
    tips: ['The road up to Mullayanagiri is narrow; on busy weekends the Tempo may park lower down while you take a shared jeep up.', 'Hebbe Falls is reached by jeep from Kemmangundi.', 'Estate homestays are often down gravel roads — confirm access for a 12-seater.'],
  },
  {
    slug: 'wayanad', days: [2, 3],
    who: 'Families, friends and corporate groups looking for a Kerala break',
    plan: 'Wayanad groups usually base themselves near Kalpetta or Vythiri: Banasura Sagar dam, Pookode Lake and Chembra’s foothills on one day, Edakkal Caves and the Sultan Bathery side on another.',
    tips: ['Both forest routes into Wayanad (via Bandipur–Muthanga or via Nagarhole–Bavali) have night closures; leave Bangalore early.', 'A Kerala entry permit is needed for a Karnataka-registered vehicle — paid at actuals.', 'Edakkal Caves involve a steep walk; plan for elders to wait at the base.'],
  },
  {
    slug: 'kodaikanal', days: [3, 4],
    who: 'Family holidays and college groups',
    plan: 'Kodaikanal is a long drive — through Hosur, Salem and Dindigul, then up the ghat from Batlagundu — so groups usually take 3–4 days: the lake, Coaker’s Walk, Pillar Rocks, Guna Caves and Pine Forest, with a day to rest.',
    tips: ['Break the journey with lunch at Salem or Dindigul.', 'The final ghat climb takes about 2 hours; finish it before dark.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle — paid at actuals.'],
  },
  {
    slug: 'dharmasthala', days: [2, 3],
    who: 'Temple circuits for families and community groups',
    plan: 'The coastal temple circuit is ideal for a Tempo Traveller: Dharmasthala’s Manjunatha temple, Kukke Subramanya an hour away, and on a three-day plan Udupi Krishna Matha or Sringeri and Horanadu.',
    tips: ['The route goes through the Shiradi ghat, which is sometimes restricted in the monsoon — we check the status before your trip.', 'Dharmasthala offers free meals (annadana) for devotees; plan your day around them.', 'Some coastal temples ask men to remove shirts before entering.'],
  },
  {
    slug: 'hampi', days: [2, 3],
    who: 'Heritage trips for families, schools and photography groups',
    plan: 'Hampi’s monuments are spread across a large area, which is exactly where a group vehicle helps. Day one: Virupaksha temple, Hemakuta hill and the bazaar. Day two: the Vittala temple and its stone chariot, the Royal Enclosure, the Lotus Mahal and the Queen’s Bath.',
    tips: ['Leave Bangalore early; it is a full day’s drive via Chitradurga.', 'Go to the Vittala temple at opening time, before the heat and the crowds.', 'October to February is the most comfortable season.'],
  },
  {
    slug: 'puducherry', days: [2, 3],
    who: 'Friends’ trips, families and corporate offsites',
    plan: 'Pondicherry groups spend a day walking the French Quarter and the Promenade, then visit Auroville’s Matrimandir viewing point and Paradise Beach. On a longer trip, add Mahabalipuram or Tiruvannamalai on the way.',
    tips: ['White Town’s streets are narrow; the Tempo drops you and parks on the main road.', 'Matrimandir’s inner chamber needs a separate advance booking; the viewing point is open to all.', 'Tamil Nadu and Puducherry permits are paid at actuals.'],
  },
  // ---- Added 2026-12-20 for Search Console queries (tempo traveller to Mantralayam, Munnar, Gokarna).
  {
    slug: 'mantralayam', days: [2, 3],
    who: 'Pilgrim families, bhajan groups and community temple trips',
    plan: 'Mantralayam is a long drive north through Andhra Pradesh, so most groups leave Bangalore before dawn, reach the Sri Raghavendra Swamy Mutt by afternoon, and stay overnight for the morning seva. A three-day plan adds the Panchamukhi Anjaneya temple nearby and an unhurried drive home.',
    tips: ['Leave Bangalore by 4–5 AM so the long highway stretch is done in daylight.', 'Book accommodation through the Mutt or a lodge in town in advance for weekends and festival days.', 'An Andhra Pradesh entry permit is needed for a Karnataka-registered vehicle — paid at actuals.'],
  },
  {
    slug: 'munnar', days: [3, 4],
    who: 'Family holidays, honeymoon-season groups of friends and college trips',
    plan: 'Munnar is one of the longest group trips from Bangalore, so plan at least three days: one to drive in, a full day for the tea estates, Eravikulam National Park and Mattupetty, and a day for Top Station or Kundala before heading back. Four days leaves time to rest and to visit the Tea Museum.',
    tips: ['Break the drive in the plains before the final ghat climb, and finish the ghat before dark.', 'Eravikulam National Park usually closes for a few weeks in the Nilgiri tahr calving season (around February–March) — check before you plan your days.', 'A Kerala entry permit (and a Tamil Nadu one, depending on the route) is needed for a Karnataka-registered vehicle — paid at actuals.'],
  },
  {
    slug: 'gokarna', days: [3, 4],
    who: 'Friends’ beach trips, college groups and families combining beaches and temples',
    plan: 'Gokarna is a full day’s drive to the coast, so most groups do three days: arrive in the evening, spend a day on the beaches (Kudle, Om and Half Moon), and visit the Mahabaleshwar temple before leaving. A fourth day adds Murudeshwar or Yana on the way back.',
    tips: ['The beaches are linked by walking trails and boats; the Tempo drops you at the beach road and parking.', 'Some beach-side stays are down narrow lanes — confirm vehicle access with your stay.', 'October to March is the best season; the coast gets very heavy rain in the monsoon.'],
  },
];

export const TEMPO_ROUTE_SLUGS = new Set(TEMPO_ROUTES.map((r) => r.slug));
export const tempoRoutePath = (slug) => `/tempo-traveller-bangalore-to-${slug}`;
