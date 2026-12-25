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
  // ---- Added 2026-12-23 (daily SEO run for 23 Dec). Distances from destinations.json (OSRM).
  {
    slug: 'lepakshi', days: [1],
    who: 'Day trips for families, heritage groups and photography clubs',
    plan: 'Lepakshi is an easy day trip up the Hyderabad highway. Groups see the Veerabhadra temple with its hanging pillar and painted ceilings, and the giant monolithic Nandi a short walk away, then have lunch on the highway and drive back by evening.',
    tips: ['Go in the morning; the temple courtyard gets hot by midday.', 'A guide at the temple helps groups find the hanging pillar and the unfinished wedding hall.', 'An Andhra Pradesh entry permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'horsley-hills', days: [1, 2],
    who: 'Weekend breaks for families, friends and college groups',
    plan: 'Horsley Hills is a small hill resort in Andhra Pradesh, about three hours from Bangalore via Chikkaballapur and Madanapalle. Groups spend the day at the viewpoints and the old eucalyptus groves, and many stay the night for the sunset and the cool morning.',
    tips: ['The last stretch is a ghat road; reach the top before dark.', 'Stays at the top are few; book ahead for weekends.', 'An Andhra Pradesh entry permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'yelagiri', days: [1, 2],
    who: 'Family outings, college groups and office day trips',
    plan: 'Yelagiri is a small hill station in Tamil Nadu reached through Krishnagiri and Vaniyambadi, then up a ghat road with fourteen hairpin bends. Groups go boating on Punganur Lake, walk in the park, and the more active climb Swamimalai Hill. With a night, add the Jalagamparai falls in season.',
    tips: ['Jalagamparai falls has water mainly after the monsoon; it can be dry in summer.', 'The ghat has tight bends; elders who get motion sick should sit in front.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'shivanasamudra', days: [1],
    who: 'Day trips for families and friends, especially in the monsoon',
    plan: 'Shivanasamudra is where the Kaveri drops over the Gaganachukki and Bharachukki falls, about two and a half hours from Bangalore. Groups visit both falls, then often add Talakadu’s temples in the sand or the Somanathapura Hoysala temple before driving back.',
    tips: ['The falls are at their fullest from July to October; in summer the flow can be thin.', 'Viewpoints can be closed for safety when the river is very high.', 'Shivanasamudra is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'bandipur', days: [2, 3],
    who: 'Wildlife groups, school trips and family weekends',
    plan: 'Bandipur Tiger Reserve is on the Mysuru–Ooty road. Groups drive in via Mysuru and Gundlupet, check in by lunch, and take the evening safari run by the forest department, then the morning one the next day. A third day can add Gopalaswamy Betta or carry on to Ooty.',
    tips: ['Safaris are in forest department vehicles, booked at the reception centre or online; the Tempo Traveller cannot enter the safari zone.', 'The forest road is closed to traffic from 9 PM to 6 AM; plan to arrive in daylight.', 'Pets are not allowed on safaris or inside the reserve.'],
  },
  {
    slug: 'mm-hills', days: [1, 2],
    who: 'Pilgrim families and devotee groups',
    plan: 'Male Mahadeshwara Hills is a temple town in the forested hills of Chamarajanagar district. Groups drive via Kollegal and up the ghat, have darshan at the Male Mahadeshwara temple, and either drive back the same night or stay over for the morning puja.',
    tips: ['Amavasya and festival days, including Shivaratri, bring very large crowds; expect long queues and slow parking.', 'The ghat road runs through forest; drive it in daylight where you can.', 'MM Hills is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'melukote', days: [1],
    who: 'Temple day trips for families and devotee groups',
    plan: 'Melukote is a quiet temple town about three hours away, via Mandya or the Mysuru expressway. Groups visit the Cheluvanarayana Swamy temple, climb to the Yoga Narasimha temple on the hill, see the Kalyani temple tank, and often stop at Srirangapatna on the way back.',
    tips: ['The steps up to Yoga Narasimha are steep; elders can wait at the Cheluvanarayana temple below.', 'Festival days, such as Vairamudi, bring large crowds; check the date before you plan.', 'Melukote is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'shravanabelagola', days: [1],
    who: 'Jain pilgrimage groups, families and heritage trips',
    plan: 'Shravanabelagola is about three hours from Bangalore via the Hassan highway. Groups climb Vindhyagiri to the giant Gommateshwara statue, visit the basadis on Chandragiri hill opposite, and are back in Bangalore by evening. Add Belur and Halebidu for a two-day trip.',
    tips: ['The climb to Gommateshwara is several hundred rock-cut steps, done barefoot; go early before the rock heats up.', 'Dolis (carried chairs) are usually available at the foot of the hill for elders.', 'Shravanabelagola is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'vellore', days: [1, 2],
    who: 'Temple groups, families, and families travelling to hospital appointments',
    plan: 'Vellore is about three hours away via Hosur and Krishnagiri. Groups visit the Sripuram golden temple and Vellore Fort with the Jalakandeswarar temple inside it. Many families also travel to Vellore for hospital appointments; the vehicle can wait or come back for you.',
    tips: ['Sripuram has a dress code and a long walkway; check its rules and timings before you go.', 'For hospital visits, tell us the appointment time so we plan the drive and the waiting.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'kanchipuram', days: [2, 3],
    who: 'Temple groups, families and saree-shopping trips',
    plan: 'Kanchipuram is the city of a thousand temples. Groups spend a day on the Kamakshi Amman, Ekambareswarar, Kailasanathar and Varadharaja Perumal temples, and the next morning in the silk saree shops. A third day adds Mahabalipuram on the coast.',
    tips: ['Temples close for a few hours in the afternoon; plan visits for the morning and evening.', 'Buy silk from shops that show the silk mark; ask before you visit a weaving unit.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'mahabalipuram', days: [2, 3],
    who: 'Heritage trips, school groups and beach weekends',
    plan: 'Mahabalipuram (Mamallapuram) has the Shore Temple, the Pancha Rathas and Arjuna’s Penance, all part of a UNESCO World Heritage site. Groups see the monuments over a day, spend an evening on the beach, and on a three-day trip add Kanchipuram or carry on to Pondicherry.',
    tips: ['Monuments are spread out but close together; the Tempo moves you between them and parks at each site.', 'Go to the Shore Temple early morning or late afternoon to avoid the heat.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'guruvayur', days: [2, 3],
    who: 'Pilgrim families, wedding parties and devotee groups',
    plan: 'Guruvayur, in Kerala, is the town of the Sri Krishna temple. Groups drive via Salem, Coimbatore and Palakkad, have darshan early the next morning, and visit Punnathur Kotta, where the temple elephants are kept. A third day adds Thrissur’s Vadakkunnathan temple.',
    tips: ['The temple has a strict dress code: men wear a mundu without a shirt and women a saree or traditional dress. Only Hindus are allowed inside.', 'Weekends and auspicious wedding days are very crowded.', 'Tamil Nadu and Kerala permits are needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'badami', days: [2, 3],
    who: 'Heritage trips, school and college groups and photography clubs',
    plan: 'Badami is the base for the Chalukya temples of north Karnataka: the Badami cave temples, Aihole and the UNESCO-listed Pattadakal, all within an hour of each other. It is a long drive, so plan three days: one to drive up, one for the three sites, one to drive back.',
    tips: ['Visit the cave temples early; there are many steps and it gets hot by noon.', 'October to February is the most comfortable season.', 'Badami is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'thanjavur', days: [2, 3],
    who: 'Temple groups, heritage trips and families',
    plan: 'Thanjavur is home to the Brihadeeswara temple, the great Chola temple on the UNESCO World Heritage list. Groups drive via Krishnagiri and Salem or Trichy, see the temple in the evening light and the Thanjavur palace the next morning. A third day adds Srirangam and the Rock Fort temple in Trichy.',
    tips: ['The Brihadeeswara temple is best seen early morning or around sunset.', 'Break the drive at Salem for a meal.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'rameswaram', days: [3, 4],
    who: 'Pilgrim families and temple groups',
    plan: 'Rameswaram is one of the longest pilgrim drives from Bangalore, via Madurai and the Pamban bridge onto the island. Groups have darshan at the Ramanathaswamy temple with the bath at its theerthams, visit Dhanushkodi at the tip of the island, and usually add Madurai’s Meenakshi temple on the way.',
    tips: ['Plan at least three days; the drive each way takes most of a day.', 'Carry a change of clothes for the theertham bath inside the temple.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'kanyakumari', days: [4, 5],
    who: 'Family holidays and pilgrim groups going to India’s southern tip',
    plan: 'Kanyakumari is the longest regular trip from Bangalore, so plan four or five days. Groups watch the sunrise over the sea, take the ferry to the Vivekananda Rock Memorial and the Thiruvalluvar statue, visit the Kumari Amman temple, and often add Madurai, Rameswaram or Trivandrum on the way.',
    tips: ['Ferries to the rock memorial can stop in rough seas; plan a spare morning.', 'Book a stay with a sea view early for sunrise; the town is busy in season.', 'A Tamil Nadu permit is needed for a Karnataka-registered vehicle (and Kerala too if you go via Trivandrum), paid at actuals.'],
  },
  // ---- Added 2026-12-25 (daily SEO run for 25 Dec). Distances from destinations.json (OSRM).
  {
    slug: 'ramanagara', days: [1],
    who: 'Half-day and day outings for college groups, trekking clubs and families',
    plan: 'Ramanagara is about an hour from Bangalore on the Mysuru road. Groups climb Ramadevara Betta for the view over the granite hills, visit the hilltop temple, and many stop at the Janapada Loka folk museum on the way back. Rock-climbing groups head to the crags with their own instructors.',
    tips: ['Start early; the granite heats up quickly by late morning.', 'Ramadevara Betta is a protected vulture habitat; stay on the marked path.', 'Ramanagara is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'chikkaballapur', days: [1],
    who: 'Day trips to the Adiyogi statue for families, office groups and devotees',
    plan: 'Chikkaballapur is about an hour north on the Hyderabad highway. Most groups come for Isha’s Adiyogi statue and the evening programme there, and combine it with sunrise at Nandi Hills or the Bhoga Nandeeshwara temple at the foot of the hill.',
    tips: ['Check the current visiting hours and any event days at the Adiyogi centre before you go; weekends are busy.', 'For sunrise at Nandi Hills plus Adiyogi in one day, leave Bangalore around 4:30 AM.', 'Chikkaballapur is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'kolar', days: [1],
    who: 'Temple day trips for families and devotee groups',
    plan: 'Kolar is about two hours east of Bangalore. Groups visit the Kolaramma temple in town and the Antara Gange caves on the hill above it, and many add the Kotilingeshwara temple at Kammasandra, known for its giant linga, on the same day.',
    tips: ['The Antara Gange climb is a steep walk on rock steps; wear shoes with grip.', 'Weekends and festival days are crowded at Kotilingeshwara.', 'Kolar is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'br-hills', days: [2, 3],
    who: 'Wildlife groups, family weekends and temple visits in the forest',
    plan: 'BR Hills, inside the Biligiri Rangaswamy Temple Tiger Reserve, is about four hours away via Kollegal or Chamarajanagar. Groups visit the Biligiri Ranganatha temple on the hilltop, take the forest department safari in the evening and next morning, and stay near the reserve.',
    tips: ['Safaris are in forest department or lodge vehicles; the Tempo Traveller cannot enter the safari zone.', 'The forest roads have restrictions after dark; reach before evening.', 'BR Hills is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'chitradurga', days: [1, 2],
    who: 'Heritage day trips for schools and families, and groups on the way to Hampi',
    plan: 'Chitradurga is about three and a half hours north on the Pune highway (NH 48). Groups spend a morning on the seven-walled stone fort, with its gateways, temples and Onake Obavva’s hole in the wall, then the Chandravalli caves. Many make it the first stop on a Hampi trip.',
    tips: ['The fort is large and rocky; go early and carry water.', 'Wear shoes with good grip for the boulder sections.', 'Chitradurga is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'agumbe', days: [2, 3],
    who: 'Nature groups, monsoon trips and college outings',
    plan: 'Agumbe is a rainforest village in the Western Ghats, reached via Shivamogga and Thirthahalli. Groups watch the sunset from the Agumbe viewpoint, walk to waterfalls such as Barkana and Jogigundi, and in a three-day plan add Kundadri hill or Sringeri, about an hour away.',
    tips: ['Agumbe gets some of the heaviest rain in India in the monsoon; carry rain gear and leech socks.', 'The Agumbe ghat has tight hairpin bends; drive it in daylight.', 'Agumbe is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'kudremukh', days: [2, 3],
    who: 'Trekking groups, college clubs and nature lovers',
    plan: 'Kudremukh National Park is grassland and shola forest in the Western Ghats, via Chikmagalur and Kalasa. Most groups come for the Kudremukh peak trek, a full day on foot, and add Hanuman Gundi falls and the Kalasa temple on the other day.',
    tips: ['The peak trek needs a forest department permit and a guide; book it before you plan the trip.', 'Treks can be closed in the monsoon or in fire season; check before you go.', 'Kudremukh is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'mangaluru', days: [2, 3],
    who: 'Family trips to the coast, temple visits and college groups',
    plan: 'Mangalore is reached via Hassan and the Shiradi ghat. Groups visit the Kudroli Gokarnanatheshwara and Kadri Manjunatha temples, spend an evening at Panambur or Tannirbhavi beach, and on a three-day plan add Udupi or Dharmasthala.',
    tips: ['The Shiradi ghat can be slow or restricted in heavy rain; we check the route before you leave.', 'Try the coastal lunch places; Mangalorean fish thalis are a highlight for groups.', 'Mangalore is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'kannur', days: [2, 3],
    who: 'Friends’ trips, families and groups who want to see Theyyam',
    plan: 'Kannur, on the Malabar coast, is reached via Mysuru and Coorg or Wayanad. Groups visit St Angelo Fort, drive on the Muzhappilangad beach, and in the season (roughly November to May) watch a Theyyam performance at a village shrine.',
    tips: ['Theyyam is held at village shrines on set nights; ask locally or check before you plan the trip.', 'The route crosses ghat and forest roads; leave Bangalore early.', 'A Kerala permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'kozhikode', days: [2, 3],
    who: 'Family holidays, food trips and groups combining the coast with Wayanad',
    plan: 'Kozhikode (Calicut) is reached through Wayanad and down the Thamarassery ghat. Groups spend an evening on Kozhikode beach, shop and eat along SM Street, visit Kappad beach, and often combine the trip with a night in Wayanad on the way.',
    tips: ['The Thamarassery ghat has nine hairpin bends and can be slow on weekends.', 'The Bandipur–Muthanga forest road on the way is closed from 9 PM to 6 AM.', 'A Kerala permit is needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'athirappilly', days: [3, 4],
    who: 'Family holidays and nature trips to Kerala’s waterfalls',
    plan: 'Athirappilly, Kerala’s largest waterfall, is a long drive via Salem, Coimbatore and Thrissur. Groups see Athirappilly and Vazhachal falls on one day, and on a longer trip take the forest road through Sholayar up to the tea estates of Valparai, or go on to Kochi.',
    tips: ['The falls are fullest in and after the monsoon, July to October; viewpoints can close in heavy rain.', 'The forest road to Valparai has check posts with fixed hours; plan to cross in daylight.', 'Tamil Nadu and Kerala permits are needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'thiruvananthapuram', days: [4, 5],
    who: 'Pilgrim families and holiday groups heading to Kerala’s capital and its beaches',
    plan: 'Trivandrum is one of the longest trips from Bangalore, so plan four or five days. Groups visit the Sri Padmanabhaswamy temple, spend a day at Kovalam beach, see the Napier Museum, and often add Varkala or Kanyakumari, about two hours away.',
    tips: ['The Padmanabhaswamy temple has a strict dress code (men in a mundu without a shirt, women in a saree or traditional dress) and only Hindus may enter.', 'Break the long drive with a night halt on the way, at Madurai or Kochi depending on the route.', 'Tamil Nadu and Kerala permits are needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
  {
    slug: 'vijayapura', days: [3, 4],
    who: 'Heritage groups, schools and photography trips',
    plan: 'Bijapur (Vijayapura) is a long drive north via Chitradurga and Hosapete. Groups spend a day on Gol Gumbaz and its whispering gallery, Ibrahim Rauza and the Bara Kaman, and on a four-day plan add Badami, Aihole and Pattadakal on the way back.',
    tips: ['Visit Gol Gumbaz early, before the crowds, to hear the whispering gallery clearly.', 'October to February is the most comfortable season; summers are very hot.', 'Bijapur is inside Karnataka, so no interstate permit is needed.'],
  },
  {
    slug: 'bidar', days: [4, 5],
    who: 'Sikh pilgrim groups, heritage trips and families',
    plan: 'Bidar is in Karnataka’s far north, one of the longest drives in the state. Groups visit Gurdwara Nanak Jhira Sahib, the Bidar Fort and the Mahmud Gawan madrasa, and many break the journey with a night on the way, at Hyderabad or Kalaburagi.',
    tips: ['Plan a night halt each way; it is a full day’s drive and more.', 'The gurdwara asks visitors to cover their heads; scarves are usually available at the entrance.', 'The usual route goes through Andhra Pradesh and Telangana, so interstate permits are needed for a Karnataka-registered vehicle, paid at actuals.'],
  },
];

export const TEMPO_ROUTE_SLUGS = new Set(TEMPO_ROUTES.map((r) => r.slug));
export const tempoRoutePath = (slug) => `/tempo-traveller-bangalore-to-${slug}`;
