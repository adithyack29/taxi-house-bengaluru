/**
 * Hand-written content for /airport-taxi-from-{area} pages. Distances come from areas.json (OSRM);
 * these entries add what OSRM cannot: the roads drivers actually take, realistic drive-time ranges
 * (OSRM free-flow times are far too optimistic for Bengaluru) and local pickup landmarks.
 *
 * off / peak = [min, max] minutes to the KIA terminal kerb. Peak = 7–11 AM and 5–9 PM on weekdays.
 */
export const AIRPORT_AREAS = [
  {
    slug: 'electronic-city', off: [70, 90], peak: [120, 165],
    via: 'Hosur Road and the Electronic City elevated tollway to Silk Board, then the Outer Ring Road to Hebbal and the airport road (NH 44). Late at night some drivers take NICE Road round the west of the city instead.',
    pickups: ['Infosys campus', 'Wipro Gate', 'Biocon Park', 'Velankani Tech Park', 'Neeladri Nagar', 'Doddathogur'],
    note: 'Electronic City to KIA is one of the longest airport runs in Bengaluru: the whole city sits between you and Devanahalli. Silk Board junction and Hebbal flyover decide how long it takes, so for a morning flight leave well before the 7 AM build-up. We are based nearby on the Hosur Road side, which helps for 2–4 AM departures from Phase 1 and Phase 2.',
  },
  {
    slug: 'hsr-layout', off: [55, 70], peak: [100, 140],
    via: 'Outer Ring Road through Agara, Bellandur and Marathahalli to KR Puram and Hebbal, or Koramangala and the Intermediate Ring Road towards Hebbal when the ORR is jammed.',
    pickups: ['27th Main Road', 'Agara Lake', 'BDA Complex HSR', 'Somasundarapalya', 'Parangipalya', 'HSR Sector 7'],
    note: 'From HSR Layout the airport run is mostly Outer Ring Road, which flows well before 7 AM and after 9 PM and crawls in between. Your driver picks the route on the day — ORR, Intermediate Ring Road or the Hennur–Bagalur side — depending on live traffic.',
  },
  {
    slug: 'sarjapur-road', off: [55, 75], peak: [100, 150],
    via: 'Sarjapur Road to the Outer Ring Road at Agara or Bellandur, then north past Marathahalli and KR Puram to Hebbal or the Hennur–Bagalur road.',
    pickups: ['Wipro Corporate Office, Doddakannelli', 'RGA Tech Park', 'Kaikondrahalli', 'Carmelaram', 'Dommasandra', 'Total Mall'],
    note: 'Sarjapur Road traffic around Wipro junction and Kaikondrahalli is heaviest between 8 and 11 AM, which is exactly when many people head out for morning flights. Gated communities further out on Sarjapur Road add 10–20 minutes, so give your full society name and tower when you book.',
  },
  {
    slug: 'whitefield', off: [50, 65], peak: [80, 120],
    via: 'Through Hoodi and KR Puram to the Hennur–Bagalur road, or east through Hoskote and the Budigere road to Devanahalli. Both avoid Hebbal flyover.',
    pickups: ['ITPL', 'Hope Farm Junction', 'Nexus Shantiniketan', 'Whitefield Railway Station', 'Kadugodi', 'EPIP Zone'],
    note: 'Whitefield is one of the few parts of the city that does not need Hebbal to reach the airport: the eastern roads through Hoskote or Budigere skip the worst of north Bengaluru traffic. It is a popular pickup for visitors staying in ITPL-area hotels and for families in the large apartment complexes along Whitefield Main Road.',
  },
  {
    slug: 'marathahalli', off: [50, 65], peak: [90, 130],
    via: 'Outer Ring Road north to KR Puram, then Hennur and the Bagalur road, or ORR to Hebbal and the airport road.',
    pickups: ['Marathahalli Bridge', 'Kundalahalli Gate', 'AECS Layout', 'Spice Garden', 'Munnekollal', 'Innovative Multiplex'],
    note: 'Marathahalli sits right on the Outer Ring Road, so the run to the airport is straightforward outside office hours. Expect slow movement at Marathahalli bridge and KR Puram on weekday evenings; for an evening flight leave 30–40 minutes earlier than you would at night.',
  },
  {
    slug: 'bellandur', off: [55, 70], peak: [100, 140],
    via: 'Outer Ring Road past Marathahalli and KR Puram to Hebbal or the Hennur–Bagalur road.',
    pickups: ['RMZ Ecospace', 'Embassy TechVillage', 'Bellandur Gate', 'Kadubeesanahalli', 'Green Glen Layout', 'Devarabeesanahalli'],
    note: 'The Bellandur stretch of the ORR carries the tech-park crowd, so weekday mornings and evenings are slow. Early-morning and late-night airport runs from Bellandur are quick. Tell us which tech park or apartment gate to use — campuses here have separate visitor and cab entrances.',
  },
  {
    slug: 'koramangala', off: [50, 65], peak: [90, 130],
    via: 'Intermediate Ring Road to Domlur and Old Airport Road, then through Indiranagar and Hennur or Hebbal to the airport road.',
    pickups: ['Nexus Koramangala (Forum)', 'Sony World Junction', 'St John’s Hospital', 'Jyoti Nivas College', 'Koramangala Indoor Stadium', 'Ejipura'],
    note: 'Koramangala is central enough that night runs to KIA are under an hour, but the 80 Feet Road and Sony World junction bottlenecks add a lot in office hours. Hotel and PG pickups are common here, so share the exact building name and a landmark.',
  },
  {
    slug: 'btm-layout', off: [55, 70], peak: [100, 140],
    via: 'Silk Board and the Outer Ring Road north, or through Koramangala and the Intermediate Ring Road towards Hebbal.',
    pickups: ['Udupi Garden', 'BTM Water Tank', 'Madiwala Lake', 'Gangotri Circle', 'BTM 2nd Stage'],
    note: 'BTM Layout is a couple of kilometres from Silk Board junction, the slowest crossing in the city. At night it is a smooth run; in the evening peak, allow well over two hours. Many BTM pickups are in narrow residential lanes, and our drivers will call you from the nearest main road if needed.',
  },
  {
    slug: 'hosur-road', off: [60, 75], peak: [110, 150],
    via: 'Hosur Road to Silk Board, then the Outer Ring Road to Hebbal and the airport road.',
    pickups: ['Bommanahalli', 'Garvebhavipalya', 'Kudlu Gate', 'Singasandra', 'Hosa Road Junction', 'Rupena Agrahara'],
    note: 'Hosur Road between Bommanahalli and Kudlu Gate is our home stretch, so cars reach you quickly at any hour. The trip to KIA is long because it crosses the city, and Silk Board is the make-or-break junction — for 6–9 AM flights leave by 3:30–5 AM.',
  },
  {
    slug: 'attibele', off: [80, 100], peak: [130, 180],
    via: 'Hosur Road and the elevated tollway to Silk Board and the Outer Ring Road, or round the east of the city via Sarjapur and Hoskote when the city core is jammed.',
    pickups: ['Attibele Bus Stand', 'Attibele Toll Plaza', 'Sarjapura–Attibele Road', 'Karnataka–Tamil Nadu border', 'Hosur (TN) hotels'],
    note: 'Attibele is on the Karnataka–Tamil Nadu border, close to our office in Yadavanahalli, which means quick pickups even at 2 AM. It is also the nearest pickup for travellers coming from Hosur. The airport is 65+ km away, so this is a run to plan carefully: leave early and keep a buffer for the Silk Board stretch.',
  },
  {
    slug: 'chandapura', off: [75, 95], peak: [125, 170],
    via: 'Hosur Road north through Bommasandra and Electronic City to Silk Board, then the Outer Ring Road to Hebbal.',
    pickups: ['Chandapura Circle', 'Heelalige Railway Station', 'Surya City', 'Chandapura–Anekal Road', 'Hennagara'],
    note: 'Chandapura is one of the fastest-growing residential pockets on Hosur Road and is 15 minutes from our base. For flights, the long haul across the city is the challenge; we schedule early-morning pickups so you reach the terminal with time to spare.',
  },
  {
    slug: 'bommasandra', off: [70, 90], peak: [120, 160],
    via: 'Hosur Road and the Electronic City elevated tollway to Silk Board, then the Outer Ring Road to Hebbal and NH 44.',
    pickups: ['Narayana Health City', 'Bommasandra Industrial Area', 'Bommasandra–Jigani Link Road', 'Hebbagodi', 'Bommasandra Metro (Yellow Line)'],
    note: 'Bommasandra pickups are often families going to or from Narayana Health City and staff of the industrial area. We know the hospital campus gates and can pick up patients and attendants straight from the block entrance. The run to KIA takes 1 h 10 min at night and well over 2 hours in the evening peak.',
  },
  {
    slug: 'jp-nagar', off: [60, 75], peak: [100, 140],
    via: 'Bannerghatta Road or the Outer Ring Road to Silk Board, then north on the ORR, or through the city centre and Bellary Road to Hebbal.',
    pickups: ['Sarakki', 'JP Nagar Metro', 'Puttenahalli Lake', 'Dollars Colony (4th Phase)', 'JP Nagar 6th Phase', 'Jarganahalli'],
    note: 'JP Nagar is large — Phase 1 near Jayanagar and Phase 9 near Kanakapura Road are 20 minutes apart — so share your phase and cross when you book. For airport runs, the drivers choose between the ORR and the city route through Lalbagh and Mekhri Circle depending on traffic.',
  },
  {
    slug: 'bannerghatta-road', off: [60, 75], peak: [100, 145],
    via: 'Bannerghatta Road to Dairy Circle and through the city to Mekhri Circle and Hebbal, or east to Silk Board and the Outer Ring Road.',
    pickups: ['IIM Bangalore', 'Jayadeva Hospital', 'Fortis Hospital, BG Road', 'Arekere', 'Hulimavu', 'Meenakshi Mall'],
    note: 'Bannerghatta Road has some of the city’s busiest hospitals, and many of our airport pickups here are patients’ families flying in and out. Jayadeva and Dairy Circle are the slow points on weekday mornings.',
  },
  {
    slug: 'jayanagar', off: [55, 70], peak: [90, 130],
    via: 'Through Lalbagh, Richmond Road and Mekhri Circle to Hebbal and the airport road (NH 44).',
    pickups: ['Jayanagar 4th Block', 'South End Circle', 'Jayanagar Metro', 'Ashoka Pillar', 'Jayanagar 9th Block'],
    note: 'From Jayanagar the airport route goes straight through the old city and up Bellary Road. It is a familiar run for our drivers, and at night it takes under an hour. Jayanagar’s blocks have one-way streets around 4th Block, so a landmark helps the driver reach your door quickly.',
  },
  {
    slug: 'banashankari', off: [60, 75], peak: [100, 140],
    via: 'Through Basavanagudi and the city centre to Mekhri Circle and Hebbal, or NICE Road and Tumkur Road round the west late at night.',
    pickups: ['Banashankari Temple', 'BDA Complex Banashankari', 'Kathriguppe', 'Hosakerehalli', 'Banashankari TTMC'],
    note: 'Banashankari is in the far south-west of the city, so the airport is a 45+ km run whichever way you go. Late at night NICE Road can be quicker than crossing the city; your driver decides on the day.',
  },
  {
    slug: 'indiranagar', off: [45, 55], peak: [75, 110],
    via: 'Old Madras Road or CMH Road to the Outer Ring Road, then Hennur or Hebbal to the airport road.',
    pickups: ['100 Feet Road', 'CMH Road', 'Indiranagar Metro', 'HAL 2nd Stage', 'Old Airport Road'],
    note: 'Indiranagar is one of the quicker central neighbourhoods for KIA: under an hour at night. It is also a common pickup for visitors staying at boutique hotels and serviced apartments around 100 Feet Road.',
  },
  {
    slug: 'kanakapura-road', off: [65, 80], peak: [110, 150],
    via: 'Kanakapura Road into the city through Banashankari and on to Mekhri Circle and Hebbal, or NICE Road and Tumkur Road late at night.',
    pickups: ['Konanakunte Cross', 'Yelachenahalli Metro', 'Thalaghattapura', 'Doddakallasandra', 'Art of Living, Udayapura'],
    note: 'Kanakapura Road stretches well out of the city, past the Art of Living ashram — pickups beyond Thalaghattapura take noticeably longer. We regularly drive ashram visitors to and from the airport; give us your programme dates and we can plan both legs together.',
  },
  {
    slug: 'kr-puram', off: [40, 50], peak: [70, 100],
    via: 'Hennur and the Hennur–Bagalur road, or the Outer Ring Road to Hebbal and NH 44.',
    pickups: ['KR Puram Railway Station', 'Tin Factory', 'KR Puram Hanging Bridge', 'Ramamurthy Nagar', 'Bhattarahalli'],
    note: 'KR Puram is a common pickup for train travellers connecting to flights: KR Puram station gets many long-distance trains from Chennai and Kerala. We can wait at the station for a delayed train and go straight to the airport.',
  },
  {
    slug: 'hebbal', off: [30, 40], peak: [50, 75],
    via: 'Straight up Bellary Road (NH 44) from Hebbal flyover to the airport.',
    pickups: ['Hebbal Flyover', 'Esteem Mall', 'Kempapura', 'Hebbal Lake', 'Bhadrappa Layout'],
    note: 'Hebbal is the gateway to the airport road, so this is one of the shortest runs in the city. The only slow point is the flyover itself in the evening peak. Popular for business travellers staying in Hebbal’s hotels and for Manyata Tech Park staff.',
  },
  {
    slug: 'yelahanka', off: [25, 30], peak: [35, 55],
    via: 'Doddaballapur Road or Yelahanka bypass to NH 44 and the airport.',
    pickups: ['Yelahanka New Town', 'Yelahanka Railway Station', 'Air Force Station Yelahanka', 'Jakkur', 'Doddaballapur Road'],
    note: 'Yelahanka is the closest major neighbourhood to KIA — about 20 km. Fares are still the same fixed airport fare, but the drive is short and predictable, which makes it ideal for very early flights. Train travellers arriving at Yelahanka Junction can go straight to the airport.',
  },
  {
    slug: 'rajajinagar', off: [45, 55], peak: [75, 110],
    via: 'Through Yeshwanthpur to the Outer Ring Road and Hebbal, or Dr Rajkumar Road to Mekhri Circle and Bellary Road.',
    pickups: ['Brigade Gateway / Orion Mall', 'ISKCON Temple', 'Navrang Theatre', 'Rajajinagar Metro', 'Dr Rajkumar Road'],
    note: 'Rajajinagar is west-central, about 35 km from the airport. ISKCON and the Brigade Gateway hotels are frequent pickup points for out-of-town visitors. Evening traffic on the ORR around Yeshwanthpur is the main thing to plan around.',
  },
  {
    slug: 'malleswaram', off: [40, 50], peak: [70, 100],
    via: 'Sankey Road or the Yeshwanthpur side to Mekhri Circle and Hebbal, then NH 44.',
    pickups: ['Sampige Road', 'Malleswaram 8th Cross', 'Mantri Square Mall', 'Malleswaram Railway Station', 'IISc / Yeshwanthpur side'],
    note: 'Malleswaram is one of the oldest neighbourhoods in Bengaluru and one of the closer central ones to the airport road. Its cross roads are narrow and often one-way near the markets, so a nearby landmark saves time at pickup.',
  },
  {
    slug: 'yeshwanthpur', off: [40, 50], peak: [70, 100],
    via: 'Outer Ring Road east to Hebbal and the airport road.',
    pickups: ['Yeshwanthpur Railway Junction', 'Yeshwanthpur Metro', 'APMC Yard', 'Goraguntepalya', 'Mathikere'],
    note: 'Yeshwanthpur Junction is one of the city’s main long-distance stations, and station-to-airport transfers are common. Give us your train number: if the train runs late, the driver waits and you still go straight to KIA.',
  },
  {
    slug: 'anekal', off: [85, 105], peak: [140, 190],
    via: 'Chandapura–Anekal Road to Hosur Road, then the elevated tollway, Silk Board and the Outer Ring Road; or east via Sarjapur and Hoskote.',
    pickups: ['Anekal Town', 'Alliance University', 'Chandapura–Anekal Road', 'Indlabele', 'Hennagara'],
    note: 'Anekal is the farthest point of Bengaluru Urban district from the airport — over 70 km. It is also next door to our base, so pickups are quick and reliable even for 1–3 AM departures. Alliance University students and parents use us for term-start and holiday airport runs.',
  },
  {
    slug: 'jigani', off: [75, 95], peak: [125, 170],
    via: 'Bommasandra–Jigani link road to Hosur Road, or Bannerghatta Road into the city, then north to Hebbal.',
    pickups: ['Jigani Industrial Area (KIADB)', 'Jigani APC Circle', 'Bommasandra–Jigani Link Road', 'Bannerghatta–Jigani Road'],
    note: 'Jigani is an industrial town south of the city, and many of our airport bookings here are for visiting engineers and managers at the KIADB units. We can bill companies monthly for regular visitor transfers.',
  },
  {
    slug: 'mg-road', off: [40, 50], peak: [70, 105],
    via: 'Cubbon Road and Cunningham Road to Mekhri Circle, then Bellary Road through Hebbal to the airport.',
    pickups: ['MG Road Metro', 'Brigade Road', 'Church Street', 'Trinity Circle', 'Hotels on MG Road & Residency Road'],
    note: 'MG Road is the city’s hotel district, so this is our most common pickup for business travellers and tourists heading back to KIA. The route up Bellary Road is direct; the evening rush on Cunningham Road and at Mekhri Circle is the main variable.',
  },
  {
    slug: 'kengeri', off: [60, 75], peak: [100, 140],
    via: 'NICE Road to Tumkur Road and round to Hebbal, or Mysore Road into the city and up to Mekhri Circle.',
    pickups: ['Kengeri Metro & Bus Terminal', 'Kengeri Satellite Town', 'RV College of Engineering', 'Global Village Tech Park'],
    note: 'Kengeri is on the Mysuru side of the city, so the airport is a long diagonal run. NICE Road (toll at actuals) usually saves time over crossing the city centre. A good option if you are coming off the Mysuru expressway and connecting to a flight.',
  },
  {
    slug: 'rajarajeshwari-nagar', off: [55, 70], peak: [95, 135],
    via: 'Mysore Road or Outer Ring Road to the city and up to Hebbal, or NICE Road and Tumkur Road late at night.',
    pickups: ['RR Nagar Arch', 'Ideal Homes Township', 'BEML Layout', 'Rajarajeshwari Temple', 'Global Village Tech Park'],
    note: 'Rajarajeshwari Nagar is a large residential area in the south-west, around 45 km from KIA. For early flights, NICE Road at night is usually the quickest; in daytime traffic the driver picks between the ORR and the city route.',
  },
  {
    slug: 'manyata-tech-park', off: [30, 40], peak: [50, 75],
    via: 'Thanisandra Main Road to the Hennur–Bagalur road, or the Outer Ring Road to Hebbal and NH 44.',
    pickups: ['Manyata Embassy Business Park', 'Nagawara Junction', 'Thanisandra Main Road', 'Elements Mall'],
    note: 'Manyata Tech Park is one of the closest large office campuses to the airport, which is why it is popular for visiting clients and outbound business travellers. Tell us the block and gate — the campus is large, and cabs use specific gates.',
  },
  {
    slug: 'hennur', off: [30, 40], peak: [45, 70],
    via: 'The Hennur–Bagalur road north to the airport’s eastern approach, avoiding Hebbal.',
    pickups: ['Hennur Cross', 'Hennur Bande', 'Kothanur', 'Kalyan Nagar', 'Hennur–Bagalur Road'],
    note: 'The Hennur–Bagalur road is the quiet back route to KIA, so Hennur is one of the most reliable airport runs in the city even at peak time. Many new apartment complexes line this road; give us your society name.',
  },
  {
    slug: 'mahadevapura', off: [45, 55], peak: [75, 110],
    via: 'KR Puram and the Hennur–Bagalur road, or the Outer Ring Road to Hebbal.',
    pickups: ['Phoenix Marketcity', 'ITPL Main Road', 'Mahadevapura Junction', 'Doddanekundi', 'Garudacharpalya'],
    note: 'Mahadevapura sits between Whitefield and KR Puram on the ITPL road. Airport runs go north through KR Puram; weekday evenings around Phoenix Marketcity are slow, so allow extra time for evening flights.',
  },
  {
    slug: 'domlur', off: [45, 55], peak: [80, 115],
    via: 'Old Airport Road and Indiranagar to Old Madras Road and the Outer Ring Road, then Hennur or Hebbal.',
    pickups: ['Embassy Golf Links', 'Diamond District', 'Domlur Flyover', 'Old Airport Road', 'Domlur 2nd Stage'],
    note: 'Domlur and Embassy Golf Links are popular with corporate travellers, and many of our Domlur bookings are airport transfers for office visitors. The Old Airport Road corridor clears quickly late at night.',
  },
  {
    slug: 'begur', off: [65, 80], peak: [110, 150],
    via: 'Begur Road to Hosur Road and Silk Board, then the Outer Ring Road to Hebbal.',
    pickups: ['Begur Lake', 'Begur Road', 'Hongasandra', 'Vishwapriya Layout', 'Akshayanagar', 'Devarachikkanahalli'],
    note: 'Begur Road is narrow and busy in the mornings, and it feeds into Hosur Road near Bommanahalli. Our Hosur Road base means short pickup times here at any hour.',
  },
  {
    slug: 'yadavanahalli', off: [80, 100], peak: [130, 180],
    via: 'Hosur Road and the elevated tollway to Silk Board and the Outer Ring Road, or round the east via Sarjapur and Hoskote.',
    pickups: ['Near VNR Fuelling Station', 'Yadavanahalli village', 'Attibele side', 'Sarjapura side'],
    note: 'This is where our office is, so a car can reach you within minutes, day or night. The airport is about 60 km away across the city, so for early flights we recommend leaving 3–3.5 hours before departure.',
  },
  {
    slug: 'hoodi', off: [45, 55], peak: [70, 105],
    via: 'KR Puram and the Hennur–Bagalur road, or east via Hoskote to the Budigere road.',
    pickups: ['Hoodi Metro', 'Hoodi Junction', 'Graphite India Junction', 'Ayyappa Nagar', 'ITPL back gate'],
    note: 'Hoodi is on the Purple Line metro and next to ITPL, with many apartment complexes and tech offices. Like Whitefield, it can reach the airport without crossing Hebbal, which makes evening runs more predictable.',
  },
  {
    slug: 'frazer-town', off: [35, 45], peak: [60, 90],
    via: 'Through Cox Town and Hennur to the Hennur–Bagalur road, or up to Hebbal and NH 44.',
    pickups: ['Mosque Road', 'Coles Park', 'MM Road', 'Pulikeshi Nagar', 'Cox Town'],
    note: 'Frazer Town is close to the north-eastern exits of the city, so the airport is one of the quicker runs from the centre. Mosque Road gets crowded in the evenings, especially during Ramzan — give the driver a pickup point on a side road if you are in the market area.',
  },
  {
    slug: 'vijayanagar', off: [55, 65], peak: [90, 130],
    via: 'Chord Road to Rajajinagar and Yeshwanthpur, then the Outer Ring Road to Hebbal.',
    pickups: ['Vijayanagar Metro', 'Hosahalli', 'Maruthi Mandir', 'Chord Road', 'Pattegarpalya'],
    note: 'Vijayanagar is in west Bengaluru, about 40 km from KIA. Chord Road and the ORR around Yeshwanthpur are the slow points in the evening; at night the run takes under an hour.',
  },
  {
    slug: 'majestic', off: [45, 55], peak: [75, 110],
    via: 'Seshadri Road and Sankey Road to Mekhri Circle, then Bellary Road through Hebbal.',
    pickups: ['Kempegowda Bus Station (Majestic)', 'KSR Bengaluru City Railway Station', 'Majestic Metro Interchange', 'Gandhinagar hotels'],
    note: 'Majestic is where the city’s main railway station and bus terminal meet, so this page is for travellers connecting from a train or overnight bus to a flight. Tell us your train or bus and the driver tracks the arrival before heading to KIA.',
  },
];

export const AIRPORT_AREA_SLUGS = new Set(AIRPORT_AREAS.map((a) => a.slug));
export const airportAreaPath = (slug) => `/airport-taxi-from-${slug}`;
