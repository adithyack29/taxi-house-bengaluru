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
  // ---- Added 2026-12-22 (daily SEO run for 21 Dec). Distances from destinations.json (OSRM).
  {
    slug: 'sakleshpur', days: [2, 3],
    who: 'Friends’ weekends, offsites and families looking for a quiet hill break',
    plan: 'Sakleshpur is an easy group weekend: drive in via Hassan, stay on a coffee or spice estate, and spend a day on Manjarabad Fort, Bisle viewpoint and a short estate walk. A third day adds Belur and Halebidu on the way home.',
    tips: ['Many estate stays are reached by steep, narrow roads; confirm with your stay that a 12-seater can reach it, or plan a short transfer.', 'In the monsoon, the ghat roads beyond Sakleshpur get heavy rain and mist; drive them in daylight.', 'The Bisle viewpoint road is narrow; the driver may park lower down.'],
  },
  {
    slug: 'yercaud', days: [1, 2],
    who: 'Family outings, college groups and short office trips',
    plan: 'Yercaud is one of the closest hill stations to Bangalore, via Hosur, Krishnagiri and Salem, then up a ghat road from Salem. Groups can do a long day trip, but a night lets you see the lake, Lady’s Seat, Pagoda Point and the coffee estates without rushing.',
    tips: ['The ghat from Salem to Yercaud has many hairpin bends; elders who get motion sick should sit in the front rows.', 'Weekends and the May summer festival are busy; book stays early.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'kabini', days: [2, 3],
    who: 'Wildlife groups, photography trips and family weekends',
    plan: 'Groups go to Kabini for the river and the jungle safaris on the edge of Nagarhole. Drive in via Mysuru and HD Kote, check in by lunch, and take the evening and next morning safaris. A third day gives one more safari and a slow afternoon by the river.',
    tips: ['Safaris are in forest department or lodge vehicles, not in the Tempo Traveller; book them with your stay.', 'The last stretch is through forest roads; reach before dark.', 'Pets are not allowed on safaris or inside the national park.'],
  },
  {
    slug: 'madurai', days: [2, 3],
    who: 'Pilgrim families and temple groups',
    plan: 'Madurai is a long drive through Hosur, Krishnagiri, Salem and Dindigul. Groups usually arrive by evening, visit the Meenakshi Amman temple early the next morning, then the Thirumalai Nayakkar Mahal and Alagar Kovil. A third day adds Rameswaram or Kodaikanal.',
    tips: ['Leave Bangalore by 5 AM to reach Madurai before dark.', 'The Meenakshi temple has a dress code and does not allow phones inside; check current rules before you go.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'kochi', days: [3, 4],
    who: 'Family holidays, friends’ trips and groups combining Kochi with Alleppey or Munnar',
    plan: 'Kochi is a full day’s drive, so plan at least three days: Fort Kochi, the Chinese fishing nets and Mattancherry on one day, Marine Drive and shopping on another. Four days lets you add an Alleppey houseboat day or the drive up to Munnar.',
    tips: ['Break the drive with a meal stop in Salem or Coimbatore.', 'Fort Kochi’s lanes are narrow; the Tempo drops you near the beach road and parks.', 'Kerala and Tamil Nadu permits are needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  // ---- Added 2026-12-22 evening (daily SEO run for 22 Dec). Distances from destinations.json (OSRM).
  {
    slug: 'nandi-hills', days: [1],
    who: 'Sunrise trips for friends, college groups and office outings',
    plan: 'Nandi Hills is the classic early-morning group outing: leave Bangalore around 4:30 AM, reach the top for sunrise, walk the old fort paths and Tipu’s Drop, and have breakfast on the way down. Add the Bhoga Nandeeshwara temple at the foot of the hill before driving back by late morning.',
    tips: ['On weekends cars queue at the gate before sunrise; arrive early or go on a weekday.', 'The road up has hairpin bends; elders who get motion sick should sit in front.', 'It is cool and windy at the top before sunrise, even in summer; carry a light jacket.'],
  },
  {
    slug: 'hogenakkal', days: [1, 2],
    who: 'Day trips for families, friends and college groups',
    plan: 'Hogenakkal is a day trip on the Kaveri at the Tamil Nadu border, via Hosur and Dharmapuri. Groups spend the late morning on coracle rides through the gorge and the falls, have a riverside fish lunch, and drive back by evening. A night lets you see the falls in the early morning, before the crowds.',
    tips: ['Coracle rides are stopped when the Kaveri is in flood, usually in the monsoon; check before you go.', 'Wear clothes that can get wet and carry a change.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'puttaparthi', days: [1, 2],
    who: 'Devotee groups, families and bhajan mandalis',
    plan: 'Puttaparthi is about three hours away via the Hyderabad highway and Penukonda. Groups usually reach Prasanthi Nilayam for the morning or evening programme, visit the Samadhi, the Chaitanya Jyothi museum and the Hill View Stadium area, and stay overnight in the ashram or a lodge in town.',
    tips: ['Ashram timings and dress rules are set by Prasanthi Nilayam; check them before you travel.', 'Book ashram or lodge rooms ahead around festival dates.', 'An Andhra Pradesh entry permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'tiruvannamalai', days: [1, 2],
    who: 'Pilgrim groups, families and spiritual retreats',
    plan: 'Tiruvannamalai is about four hours via Krishnagiri. Groups visit the Arunachaleswarar temple and Ramana Maharshi’s ashram, and many walk the 14 km Girivalam path round Arunachala hill. Staying overnight lets you do the walk in the cool of the evening or early morning.',
    tips: ['Full-moon (pournami) nights bring very large crowds for Girivalam; expect traffic and slow parking.', 'The Girivalam path is walked barefoot by many; carry water and plan rest stops for elders.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'coimbatore', days: [2, 3],
    who: 'Groups visiting Isha Yoga Center and the Adiyogi statue, families and business groups',
    plan: 'Most groups go to Coimbatore for Isha Yoga Center and the Adiyogi statue at the foot of the Velliangiri hills, about an hour west of the city. Drive down via Hosur, Krishnagiri, Salem and Erode, visit Isha in the afternoon and stay for the evening at Adiyogi, then see Marudhamalai temple the next day. A third day adds the drive up to Ooty or Coonoor.',
    tips: ['Check Isha’s current visiting hours and any event days before you go; large events bring heavy traffic.', 'Break the drive at Salem for a meal.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'velankanni', days: [2, 3],
    who: 'Church groups, parish pilgrimages and families',
    plan: 'Velankanni is a long drive to the Coromandel coast, so groups usually leave before dawn, reach the Basilica of Our Lady of Good Health by evening and attend Mass the next morning. A third day adds Nagore and the Brihadeeswara temple in Thanjavur on the way back.',
    tips: ['The annual feast, from late August to 8 September, draws huge crowds; book rooms months ahead.', 'Leave Bangalore by 4–5 AM to reach before dark.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'udupi', days: [2, 3],
    who: 'Temple trips, family holidays on the coast and college groups',
    plan: 'Udupi combines the Sri Krishna Matha with the beach. Groups drive down via Hassan and the ghat to the coast, visit the Matha and have the Matha meal, and spend the evening at Malpe beach. A third day adds the boat to St Mary’s Island from Malpe, or Kollur Mookambika.',
    tips: ['St Mary’s Island boats do not run in the monsoon, roughly June to September.', 'The ghat road to the coast can be slow or restricted in heavy rain; we check the route before you leave.', 'Udupi is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'murudeshwar', days: [2, 3],
    who: 'Friends’ trips, families and college groups heading to the coast',
    plan: 'Murudeshwar is a temple town on the sea with one of the tallest Shiva statues in the world and a tall temple gopura with a viewing lift. Groups usually drive via Shivamogga, often stopping at Jog Falls on the way, and spend a day at the temple and the beach. A third day adds Gokarna, about two hours north, or a boat trip to Netrani island in season.',
    tips: ['Jog Falls is at its fullest in and just after the monsoon, July to October.', 'Netrani island trips run in the dry season, roughly October to May.', 'Murudeshwar is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'belur', days: [1, 2],
    who: 'Heritage trips for families, schools and photography groups',
    plan: 'Belur and Halebidu are the great Hoysala temples, now on the UNESCO World Heritage list. Groups drive via Hassan, see the Chennakeshava temple at Belur and the Hoysaleswara temple at Halebidu, about 16 km apart, and stop at Shravanabelagola on the way back. With a night, add Chikmagalur or Sakleshpur.',
    tips: ['Hire a guide at the temple to read the carvings; it is worth it for groups.', 'Shravanabelagola’s Gommateshwara statue is reached by several hundred rock-cut steps, climbed barefoot.', 'Belur is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'srisailam', days: [2, 3],
    who: 'Pilgrim families and temple groups',
    plan: 'Srisailam is a long drive into the Nallamala forest in Andhra Pradesh, to the Mallikarjuna jyotirlinga and Bhramaramba temples. Groups usually arrive by evening, have darshan the next morning, and on a third day visit Pathala Ganga or the Srisailam dam viewpoint.',
    tips: ['The last stretch runs through a tiger reserve with restrictions on night driving; plan to arrive in daylight.', 'Darshan queues are long on Mondays, festival days and in Karthika masam.', 'An Andhra Pradesh entry permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'thekkady', days: [3, 4],
    who: 'Family holidays and nature trips for friends’ groups',
    plan: 'Thekkady sits on the edge of Periyar Tiger Reserve, reached via Salem, Dindigul or Madurai, Theni and Kumily. Plan three days: one to drive in, a day for the Periyar lake boat ride, a spice plantation tour and a nature walk, and a day to drive back. Four days lets you add Munnar, about three hours away.',
    tips: ['Book the Periyar boat ride early in the day; tickets sell out in season.', 'Finish the ghat climb to Kumily before dark.', 'Tamil Nadu and Kerala permits are needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'alleppey', days: [3, 4],
    who: 'Family holidays, honeymoon groups and friends’ trips to the backwaters',
    plan: 'Alleppey (Alappuzha) is the houseboat capital of Kerala and one of the longest group trips from Bangalore. Drive down via Salem, Coimbatore and Palakkad on day one, board a houseboat around midday on day two for a night on the backwaters, and drive back on day three or four. Many groups pair it with Kochi or Munnar.',
    tips: ['Book the houseboat directly or through your stay, and check its check-in and check-out times.', 'The Tempo parks at the houseboat jetty overnight; carry an overnight bag on board.', 'Tamil Nadu and Kerala permits are needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
];

export const TEMPO_ROUTE_SLUGS = new Set(TEMPO_ROUTES.map((r) => r.slug));
export const tempoRoutePath = (slug) => `/tempo-traveller-bangalore-to-${slug}`;
