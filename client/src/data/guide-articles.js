/**
 * Long-form travel guides rendered by GuidePage's <Article>. Meta (title/description/h1) lives in
 * lib/landing.js GUIDES so the prerender and guide index don't load this file.
 *
 * Section keys: h2, p (paragraphs), list (bullets), table { columns, rows }, fares [dest slugs]
 * (live one-way fare table), rt { slug, days[] } (live round-trip table), steps [[time, text]].
 * Inline markup in strings: [text](/path) and **bold**.
 */
export const ARTICLES = {
  'bangalore-to-coorg-road-trip': {
    faq: [
      { q: 'How many days are enough for Coorg from Bangalore?', a: 'Two days covers Madikeri, Abbey Falls, Raja’s Seat and Talacauvery. Three days lets you add Dubare elephant camp and Nisargadhama without rushing.' },
      { q: 'What is the best time to leave Bangalore for Coorg?', a: 'By 6 AM. After 8 AM the Mysuru exit and the two-lane stretch past Hunsur slow down, especially on Fridays and long weekends.' },
      { q: 'Is a sedan fine for Coorg?', a: 'Yes for 2–4 people — the roads are paved all the way to Madikeri and Talacauvery. For 5–7 people or elderly passengers, an Innova Crysta is more comfortable on the ghat sections.' },
    ],
    sections: [
      { p: [
        'Coorg (Kodagu) is about 255 km from Bangalore — close enough for a weekend and far enough to feel like a real break. This is the itinerary our drivers recommend most often: leave early, split the sightseeing between Madikeri and the estates, and don’t spend the whole holiday in the car.',
        '**Short version:** leave Bangalore by 6 AM, stop at Bylakuppe, reach Madikeri by lunch; day 2 is Talacauvery and the viewpoints; day 3 drive back via Dubare. See current [Bangalore to Coorg taxi fares](/bangalore-to-coorg-cab).',
      ] },
      { h2: 'Before you go', list: [
        '**Distance:** about 255 km to Madikeri from central Bengaluru; about 290 km from Electronic City or Hosur Road.',
        '**Drive time:** 5–6 hours with one stop.',
        '**Route:** Bengaluru–Mysuru Expressway → Srirangapatna → Hunsur → Periyapatna → Kushalnagar → Madikeri.',
        '**Best months:** October to March for clear viewpoints; June to September for waterfalls if you don’t mind rain.',
        '**Where to stay:** Madikeri town for convenience; Virajpet or Siddapur estates for the plantation experience. Share the exact homestay pin with your driver — many are 2–5 km down estate roads.',
      ] },
      { h2: 'Day 1: Bangalore → Bylakuppe → Madikeri', steps: [
        ['6:00 AM', 'Leave Bangalore. After 8 AM the Mysuru exit and the stretch past Hunsur slow down considerably.'],
        ['7:00 AM', 'Breakfast at Bidadi (thatte idli) or hold out for Maddur vade near Maddur.'],
        ['10:30 AM', 'Golden Temple, Bylakuppe — Namdroling Monastery, 5 minutes off the highway in India’s second-largest Tibetan settlement. Allow 45 minutes; momos at the stalls outside.'],
        ['12:30 PM', 'Reach Madikeri, check in, lunch. Try Kodava pandi curry with kadambuttu if you eat meat.'],
        ['4:00 PM', 'Abbey Falls, 8 km from town — a short walk down through coffee and pepper.'],
        ['5:30 PM', 'Raja’s Seat for sunset, then the evening market in Madikeri town.'],
      ] },
      { h2: 'Day 2: Talacauvery, Bhagamandala and Mandalpatti', steps: [
        ['7:30 AM', 'Drive to Talacauvery (45 km, about 1 h 15 min), the source of the Kaveri. Climb the steps behind the temple for a view to Kerala on a clear morning.'],
        ['10:00 AM', 'Bhagamandala — the Triveni Sangama and the Kerala-style Bhagandeshwara temple.'],
        ['3:00 PM', 'Mandalpatti viewpoint. Your cab goes to the base; the last stretch is by hired jeep, paid there. Skip it in heavy rain.'],
        ['Evening', 'Plantation walk at your homestay; most estates will show you how coffee is processed.'],
      ], p: ['**Only 2 days?** Do Talacauvery in the morning, start back by 2 PM via Dubare and you’ll be in Bangalore around 9 PM.'] },
      { h2: 'Day 3: Dubare → Kushalnagar → Bangalore', steps: [
        ['8:00 AM', 'Dubare Elephant Camp on the Kaveri — the elephants are bathed in the morning, so arrive early.'],
        ['10:30 AM', 'Kaveri Nisargadhama, a bamboo-forested river island with a hanging bridge.'],
        ['12:00 PM', 'Lunch at Kushalnagar and start back. With a 45-minute stop at Srirangapatna you’re home by 6–7 PM.'],
      ] },
      { h2: 'What the cab costs', rt: { slug: 'coorg', days: [2, 3] }, p: [
        'Round trips include the driver’s daily allowance, and the car stays with you for all the sightseeing above — day 2 adds about 150 km, inside the 300 km/day allowance. Unsure which is cheaper? Read [one way vs round trip](/guides/one-way-vs-round-trip-cab).',
        '**Which car?** 2–4 people: a sedan. 5–7 people or elderly parents: an [Innova Crysta](/innova-crysta-rental-bangalore). 8–12: a [Tempo Traveller to Coorg](/tempo-traveller-bangalore-to-coorg).',
      ] },
      { h2: 'Practical tips', list: [
        'Monsoon: carry an umbrella and leech socks for estate walks; finish ghat driving by dark.',
        'Phone signal is weak on estate roads — download offline maps and send your homestay pin to the driver on WhatsApp.',
        'Fuel and ATMs are easy in Madikeri, Kushalnagar and Virajpet; sparse on estate roads.',
        'Many Coorg homestays welcome dogs, and our cabs take pets for a small flat fee.',
      ] },
      { h2: 'Nearby trips', p: ['Also within a day’s drive: [Chikmagalur](/bangalore-to-chikkamagaluru-cab), [Sakleshpur](/bangalore-to-sakleshpur-cab), [Wayanad](/bangalore-to-wayanad-cab) and [Kabini](/bangalore-to-kabini-cab).'] },
    ],
  },

  'tempo-traveller-vs-innova-crysta': {
    faq: [
      { q: 'How many people fit in an Innova Crysta?', a: 'Seven passengers plus the driver, with room for about four large suitcases when all seats are used.' },
      { q: 'How many people fit in a Tempo Traveller?', a: 'Our Tempo Travellers seat 12 passengers plus the driver, with space for 8 or more bags.' },
      { q: 'Is a Tempo Traveller good for Ooty or Kodaikanal?', a: 'Yes, but it is slower on hairpin bends and the rear rows sway more. If anyone in the group gets car-sick, two Innova Crystas can be the more comfortable choice.' },
    ],
    sections: [
      { p: [
        'The rule of thumb is simple: **up to 7 people, take an Innova Crysta; 9 or more, take a Tempo Traveller; at 8 it depends on luggage and roads.** This guide covers the cases where the rule isn’t enough — hill roads, elderly passengers, heavy luggage and cost per head.',
      ] },
      { h2: 'At a glance', table: {
        columns: ['', 'Innova Crysta', 'Tempo Traveller'],
        rows: [
          ['Passengers', '7', '12'],
          ['Large suitcases', 'About 4 with all seats used', '8+'],
          ['Seating', 'Captain chairs + rear bench', 'Push-back seats in rows'],
          ['Getting in', 'Car height — easy for elders', 'A step up; easier to move inside'],
          ['Ghat roads', 'Car-like handling, less sway', 'Slower on hairpins'],
          ['Parking at viewpoints', 'Fits anywhere', 'Some spots have limited van parking'],
        ],
      } },
      { h2: 'Cost per person: the number that decides most trips', p: [
        'A Tempo Traveller costs a little more per kilometre than an Innova Crysta, but it carries almost twice as many people. At 7 or fewer, the Crysta is cheaper and more comfortable. From 9 upwards, one Tempo costs far less than two cars — and the group stays together.',
        'Compare the current per-km rates on the [Innova Crysta](/innova-crysta-rental-bangalore) and [Tempo Traveller](/tempo-traveller-rental-bangalore) pages, or see a worked example on the [Coorg Tempo Traveller page](/tempo-traveller-bangalore-to-coorg).',
      ] },
      { h2: 'When the Crysta wins even with 8–9 people', list: [
        '**Steep hill roads:** the Ooty and Kodaikanal ghats are noticeably easier in a car. Two Crystas beat one van if anyone gets car-sick.',
        '**Elderly passengers or bad knees:** the Crysta’s door height is easier than the Tempo’s step.',
        '**Split plans:** if half the group might leave a day early, two cars give you that freedom.',
      ] },
      { h2: 'When the Tempo Traveller wins', list: [
        '**Pilgrimages** — [Tirupati](/tempo-traveller-bangalore-to-tirupati), [Dharmasthala and Kukke](/tempo-traveller-bangalore-to-dharmasthala) — with the extended family in one vehicle.',
        '**Corporate offsites and college trips** of 10–12 people, mostly on highways.',
        '**Weddings:** guest shuttles between hotel, venue and airport.',
        '**Luggage-heavy trips:** a family of nine with a week’s bags.',
      ] },
      { h2: 'Questions to ask before you book either', list: [
        'Is it AC? Tempo Travellers come in both; the AC version costs more per km.',
        'How many seats exactly? “Tempo Traveller” covers 9 to 17 seats; ours are 12-seaters.',
        'Are the seats push-back? Essential for trips over four hours.',
        'Interstate permit — included or at actuals? For Ooty, Kodaikanal, Wayanad or Tirupati the vehicle needs a permit for that state. Ours is paid at actuals and never marked up.',
        'Has the driver done this route? Hill experience matters more in a van.',
      ] },
      { h2: 'Our recommendation by trip', table: {
        columns: ['Trip', 'Group of 5–7', 'Group of 8–12'],
        rows: [
          ['[Mysore](/bangalore-to-mysuru-cab) day trip', 'Innova Crysta', '[Tempo Traveller](/tempo-traveller-bangalore-to-mysuru)'],
          ['[Coorg](/bangalore-to-coorg-cab) weekend', 'Innova Crysta', '[Tempo Traveller](/tempo-traveller-bangalore-to-coorg)'],
          ['[Ooty](/bangalore-to-ooty-cab) / [Kodaikanal](/bangalore-to-kodaikanal-cab)', 'Innova Crysta', 'Tempo, or 2 Crystas if anyone gets car-sick'],
          ['[Tirupati](/bangalore-to-tirupati-cab) darshan', 'Innova Crysta', '[Tempo Traveller](/tempo-traveller-bangalore-to-tirupati)'],
          ['Wedding guest shuttle', 'Innova Crysta', 'Tempo Traveller'],
        ],
      }, p: ['Still unsure? WhatsApp us your group size, ages and route and we’ll suggest the cheaper option honestly — even if it’s the smaller car.'] },
    ],
  },

  'bangalore-to-ooty-by-road': {
    faq: [
      { q: 'What time does the Bandipur forest road close?', a: 'The Bandipur and Mudumalai stretch on the Mysuru–Ooty road is closed to most traffic at night, roughly 9 PM to 6 AM. Plan to cross it in daylight.' },
      { q: 'Kalhatti ghat or Gudalur ghat?', a: 'Kalhatti (via Masinagudi) is shorter but very steep, with 36 hairpin bends and restrictions on some vehicles. The Gudalur–Naduvattam ghat is longer and gentler, and is the usual choice for larger vehicles and first-timers.' },
      { q: 'How long does Bangalore to Ooty take by car?', a: 'About 6–7 hours for roughly 280–300 km, including a breakfast stop and the ghat climb.' },
    ],
    sections: [
      { p: ['Ooty is about 280–300 km from Bangalore, and the drive is half the fun: the Mysuru expressway, two tiger reserves and a ghat climb into the Nilgiris. The one thing to plan around is the forest road’s night closure. See [Bangalore to Ooty cab fares](/bangalore-to-ooty-cab).'] },
      { h2: 'The route', list: [
        'Bengaluru → Bengaluru–Mysuru Expressway → Mysuru ring road (about 2.5–3 hours)',
        'Mysuru → Nanjangud → Gundlupet (about 1.5 hours)',
        'Gundlupet → Bandipur Tiger Reserve → Mudumalai Tiger Reserve → Theppakadu (about 1 hour through the forest)',
        'Theppakadu → either Masinagudi and the **Kalhatti ghat** (shorter, steep) or Gudalur and the **Naduvattam ghat** (longer, gentler) → Ooty',
      ] },
      { h2: 'The forest road timing', p: [
        'The Bandipur–Mudumalai stretch is closed to most traffic at night, roughly from 9 PM to 6 AM. If you reach Gundlupet after closing, you wait until morning. That’s why our drivers aim to leave Bangalore between 5 and 6 AM: you cross the forest mid-morning, often spotting deer, peacocks and sometimes elephants, and reach Ooty for a late lunch.',
        'Leaving before 6 AM adds one day of driver allowance under our duty-hour rules — almost always worth it for an Ooty trip.',
      ] },
      { h2: 'Kalhatti or Gudalur ghat?', p: [
        'The **Kalhatti ghat** climbs from Masinagudi to Ooty in about 20 km with 36 hairpin bends. It is short and dramatic but steep, and some vehicles are restricted. The **Gudalur–Naduvattam** road is around 50 km and much gentler — the default for Tempo Travellers, elderly passengers and anyone prone to motion sickness. Your driver will suggest the better option on the day.',
      ] },
      { h2: 'Where to stop', list: [
        '**Srirangapatna** (km 125): a quick temple stop, or save it for the way back.',
        '**Mysuru**: breakfast before the forest — there’s little after Gundlupet.',
        '**Gundlupet**: sunflower and marigold fields along the highway in season.',
        '**Theppakadu**: the Mudumalai elephant camp near the river crossing.',
        '**Pykara** (Gudalur route): the falls and the boathouse on the way into Ooty.',
      ] },
      { h2: 'One-way fares to Ooty and nearby', fares: ['ooty', 'mysuru', 'bandipur', 'kodaikanal'] },
      { h2: 'Round trip to Ooty', rt: { slug: 'ooty', days: [2, 3] }, p: ['For groups of 8–12, see [Tempo Traveller from Bangalore to Ooty](/tempo-traveller-bangalore-to-ooty). Torn between hill stations? Read [Ooty vs Kodaikanal](/guides/ooty-vs-kodaikanal-from-bangalore).'] },
    ],
  },

  'bangalore-airport-pickup-guide': {
    faq: [
      { q: 'How far is Bangalore airport from the city?', a: 'Kempegowda International Airport is in Devanahalli, about 35 km from MG Road and 50–70 km from Electronic City, Attibele and Anekal.' },
      { q: 'Is the airport taxi fare the same at night?', a: 'The fixed fare is the same. Pickups or drops outside 6 AM–10 PM add one day of driver allowance, which is shown before you book.' },
      { q: 'Are tolls and parking included?', a: 'Tolls and airport parking are paid at actuals, on top of the fixed fare.' },
    ],
    sections: [
      { p: ['Kempegowda International Airport (KIA, code BLR) is at Devanahalli, north of the city. It has two terminals, T1 and T2, and the drive from most of Bengaluru takes between 30 minutes and well over two hours depending on where you start and when. This guide covers how to plan a pre-booked airport taxi in both directions.'] },
      { h2: 'Getting to the airport: when to leave', p: [
        'Airlines recommend reaching the terminal about 2 hours before a domestic flight and 3 hours before an international one. Add your drive time on top — and in Bengaluru, drive time depends on the hour more than the distance.',
        'For area-by-area timings with a leave-by table, see the airport pages for [Electronic City](/airport-taxi-from-electronic-city), [Whitefield](/airport-taxi-from-whitefield), [HSR Layout](/airport-taxi-from-hsr-layout), [Koramangala](/airport-taxi-from-koramangala), [Hebbal](/airport-taxi-from-hebbal) and more on the [airport fares page](/airport).',
      ], table: {
        columns: ['Starting from', 'At night', 'Weekday peak'],
        rows: [
          ['North (Hebbal, Yelahanka, Hennur)', '25–40 min', '35–75 min'],
          ['Central (MG Road, Malleswaram)', '40–50 min', '70–105 min'],
          ['East (Whitefield, Marathahalli)', '50–65 min', '80–130 min'],
          ['South (Koramangala, HSR, JP Nagar)', '50–75 min', '90–145 min'],
          ['Far south (Electronic City, Attibele, Anekal)', '70–105 min', '120–190 min'],
        ],
      } },
      { h2: 'Check your terminal', p: ['Your boarding pass or airline app shows whether you fly from T1 or T2. Tell your driver when you book — the two terminals have separate drop-off kerbs, and going to the wrong one costs time.'] },
      { h2: 'Getting picked up at the airport', list: [
        'Share your flight number and arrival terminal when you book.',
        'Your chauffeur’s name, phone number and car number arrive on WhatsApp before pickup.',
        'Call or WhatsApp the driver once you have your bags; they will tell you where to meet in the pickup area.',
        'Airport parking during the wait is paid at actuals.',
      ] },
      { h2: 'Fixed fare vs app cab', p: [
        'App cabs price by distance and time and can surge late at night, early in the morning and in the rain — exactly when most people fly. A pre-booked airport taxi is one fixed fare per car, shown before you book, that does not change with traffic. For families with luggage, an SUV or [Innova Crysta](/innova-crysta-rental-bangalore) is often the better value than two small cabs.',
        'See every car’s fixed fare on the [Bangalore airport taxi](/airport) page, or read the [airport taxi fare guide](/guides/bangalore-airport-taxi-fare).',
      ] },
      { h2: 'Tips from our drivers', list: [
        'For 5–7 AM flights, book the night before so the car and chauffeur are confirmed.',
        'Leaving from the far south (Electronic City, Attibele, Anekal) at peak hours? Add an extra 45 minutes.',
        'Flying in late? Book the pickup in advance so the car is waiting instead of searching for a cab at midnight.',
      ] },
    ],
  },

  'bangalore-to-mysore-day-trip': {
    faq: [
      { q: 'Can you do Mysore in one day from Bangalore?', a: 'Yes. With the expressway it is about 2.5–3 hours each way, which leaves 8–9 hours for Srirangapatna, the palace, Chamundi Hills and Brindavan Gardens.' },
      { q: 'When is Mysore Palace lit up?', a: 'The palace is illuminated on Sunday evenings and on public holidays, and every night during Dasara. Check current timings before you plan around it.' },
      { q: 'Is a round trip cheaper than one-way for Mysore?', a: 'For a same-day return, yes — a round trip keeps the car with you all day and costs less than two one-way drops.' },
    ],
    sections: [
      { p: ['Since the Bengaluru–Mysuru expressway opened, Mysore (Mysuru) is an easy day trip: about 145 km and 2.5–3 hours each way. Here is the plan that fits the most into one day without rushing. See [Bangalore to Mysore cab fares](/bangalore-to-mysuru-cab).'] },
      { h2: 'The one-day plan', steps: [
        ['6:30 AM', 'Leave Bangalore. Breakfast at one of the big roadside restaurants along the expressway near Maddur, or try Maddur vade.'],
        ['9:00 AM', 'Srirangapatna: Ranganathaswamy temple, Tipu Sultan’s Daria Daulat summer palace and the Gumbaz. About 90 minutes.'],
        ['11:00 AM', 'Mysore Palace. Allow at least 1.5 hours; footwear is left outside.'],
        ['1:00 PM', 'Lunch — try a Mysore masala dosa or a traditional thali in the old town.'],
        ['2:30 PM', 'Chamundi Hills: the Chamundeshwari temple and the Nandi monolith on the way down.'],
        ['4:00 PM', 'St Philomena’s Church, or the Mysuru zoo (closed on Tuesdays).'],
        ['6:00 PM', 'Brindavan Gardens at KRS dam for the evening fountain show, then drive home — back around 10–11 PM.'],
      ] },
      { h2: 'If it’s a Sunday', p: ['Mysore Palace is lit up with around 100,000 bulbs on Sunday evenings and public holidays. On those days, swap Brindavan Gardens for the palace illumination and leave for Bangalore after 8 PM.'] },
      { h2: 'Fares for Mysore and stops on the way', fares: ['mysuru', 'srirangapatna', 'mandya', 'melukote'] },
      { h2: 'Round trip, same day or overnight', rt: { slug: 'mysuru', days: [1, 2] }, p: [
        'A same-day round trip keeps the car and chauffeur with you all day. Coming back late? Driving after 10 PM adds one day of driver allowance, shown before you book.',
        'Travelling as a group of 8–12? See [Tempo Traveller to Mysore](/tempo-traveller-bangalore-to-mysuru). Want to stay longer? Mysore is the gateway to [Coorg](/bangalore-to-coorg-cab), [Ooty](/bangalore-to-ooty-cab) and [Kabini](/bangalore-to-kabini-cab).',
      ] },
    ],
  },

  'bangalore-to-tirupati-by-car': {
    faq: [
      { q: 'How long is the drive from Bangalore to Tirupati?', a: 'About 250–260 km, 5–6 hours to Tirupati town, plus about an hour up the ghat to Tirumala.' },
      { q: 'Do I need a permit for a Karnataka taxi in Andhra Pradesh?', a: 'Yes, a Karnataka-registered taxi needs an Andhra Pradesh entry permit. We arrange it and charge it at actuals.' },
      { q: 'Can I do Tirupati and come back the same day?', a: 'Yes, if you have a timed darshan ticket. Leave Bangalore around 2–3 AM, take darshan in the morning, and drive back in the afternoon.' },
    ],
    sections: [
      { p: ['Tirupati is the most-booked pilgrimage from Bangalore — about 250–260 km through Kolar, Mulbagal and Chittoor. With a timed darshan ticket it works as a long same-day trip; without one, plan to stay overnight. See [Bangalore to Tirupati cab fares](/bangalore-to-tirupati-cab).'] },
      { h2: 'Book darshan first, then the cab', p: ['Darshan slots — Special Entry Darshan and the free Sarva Darshan tokens — are released and booked through TTD’s official website. Fix your darshan date and time first, then book the cab around it. Your driver plans the departure so you reach Tirumala with an hour to spare.'] },
      { h2: 'Route and timings', list: [
        'Bengaluru → Hoskote → Kolar → Mulbagal (Karnataka) → Palamaner → Chittoor → Tirupati (Andhra Pradesh).',
        'About 5–6 hours to Tirupati town with a breakfast stop.',
        'From Tirupati the Alipiri ghat road climbs to Tirumala; vehicles and passengers are checked at the Alipiri gate, so carry ID for everyone.',
        'Andhra Pradesh entry permit for a Karnataka taxi — paid at actuals.',
      ] },
      { h2: 'Same-day plan (with a timed ticket)', steps: [
        ['2:30 AM', 'Leave Bangalore. Night driving adds one day of driver allowance, shown before you book.'],
        ['8:00 AM', 'Reach Tirumala, freshen up, deposit phones and footwear.'],
        ['9:00 AM', 'Darshan at your slot time. Allow 2–4 hours for Special Entry.'],
        ['1:00 PM', 'Lunch and laddu prasadam, then drive down.'],
        ['2:30 PM', 'Optional: Sri Padmavathi Ammavari temple at Tiruchanur, 5 km from Tirupati.'],
        ['9–10 PM', 'Back in Bangalore.'],
      ] },
      { h2: 'Two-day plan', p: ['Stay overnight in Tirumala or Tirupati and add Srikalahasti (about 40 km) and Kanipakam on the way back. This is the relaxed option for elderly parents.'] },
      { h2: 'Fares for Tirupati and nearby temples', fares: ['tirupati', 'srikalahasti', 'kolar', 'chittoor'] },
      { h2: 'Round trip', rt: { slug: 'tirupati', days: [1, 2] }, p: ['Big family? A [Tempo Traveller to Tirupati](/tempo-traveller-bangalore-to-tirupati) seats 12. For other temple circuits see [temple trips from Bangalore](/guides/temple-trips-from-bangalore).'] },
    ],
  },

  'bangalore-to-chikmagalur-itinerary': {
    faq: [
      { q: 'How far is Chikmagalur from Bangalore?', a: 'About 245–250 km, roughly 5 hours via Hassan with a breakfast stop.' },
      { q: 'Can a taxi go up Mullayanagiri?', a: 'Cars can usually drive most of the way up, but the road is narrow and on busy weekends vehicles may be stopped lower down. The last stretch is a climb of a few hundred steps.' },
      { q: 'What is the best season for Chikmagalur?', a: 'September to March for clear views; the monsoon (June–August) is beautiful but very wet, with leeches on estate walks.' },
    ],
    sections: [
      { p: ['Chikmagalur (Chikkamagaluru) is Karnataka’s coffee country: estates, Mullayanagiri — the state’s highest peak — and waterfalls an hour away. It is about 245–250 km from Bangalore, a comfortable 2- or 3-day trip by cab. See [Bangalore to Chikmagalur taxi fares](/bangalore-to-chikkamagaluru-cab).'] },
      { h2: 'Day 1: Bangalore → Belur → Chikmagalur', steps: [
        ['6:00 AM', 'Leave Bangalore on the Hassan highway (NH 75).'],
        ['8:00 AM', 'Breakfast near Kunigal or Channarayapatna.'],
        ['10:30 AM', 'Belur’s Chennakeshava temple, the Hoysala masterpiece. Halebidu is 16 km further if you want both.'],
        ['1:30 PM', 'Reach Chikmagalur and check in to your estate stay.'],
        ['Evening', 'Estate walk and coffee tasting.'],
      ] },
      { h2: 'Day 2: Mullayanagiri, Baba Budangiri and Jhari Falls', steps: [
        ['6:30 AM', 'Mullayanagiri for sunrise — the road is quiet early in the morning.'],
        ['9:30 AM', 'Baba Budangiri (Dattapeetha), the shrine sacred to both Hindus and Muslims.'],
        ['12:00 PM', 'Jhari (Buttermilk) Falls — reached by hired jeep from the main road.'],
        ['Afternoon', 'Rest, or visit the Coffee Museum in town.'],
      ] },
      { h2: 'Day 3 (optional): Kemmangundi and Hebbe Falls', p: ['Kemmangundi is a hill station about 55 km from town; Hebbe Falls is reached from there by jeep. Start back to Bangalore by 2 PM to be home by evening.'] },
      { h2: 'Fares for Chikmagalur and around', fares: ['chikkamagaluru', 'belur', 'kemmangundi', 'sakleshpur'] },
      { h2: 'Round trip', rt: { slug: 'chikkamagaluru', days: [2, 3] }, p: ['Groups of 8–12: see [Tempo Traveller to Chikmagalur](/tempo-traveller-bangalore-to-chikkamagaluru). Nearby: [Coorg](/bangalore-to-coorg-cab), [Sringeri](/bangalore-to-sringeri-cab) and [Horanadu](/bangalore-to-horanadu-cab).'] },
    ],
  },

  'places-near-bangalore-within-150-km': {
    faq: [
      { q: 'What is the closest hill near Bangalore for a sunrise drive?', a: 'Nandi Hills, about 60–70 km north. Leave around 4:30–5 AM to reach the top for sunrise.' },
      { q: 'Can I do these trips one way?', a: 'Most short trips are better as a round trip — the car waits for you and the per-km rate is lower. One-way drops make sense if you are staying overnight.' },
    ],
    sections: [
      { p: ['Not every break needs a long drive. These places are all within about 150 km of Bangalore — perfect for a day trip or a single night away. Distances are by road from central Bengaluru.'] },
      { h2: 'For a sunrise or a short hike', list: [
        '[Nandi Hills](/bangalore-to-nandi-hills-cab) — the classic sunrise drive, about 70 km north. Leave by 4:30–5 AM.',
        '[Ramanagara](/bangalore-to-ramanagara-cab) — granite hills, rock climbing and the Ramadevara Betta vulture sanctuary, about 50 km on the Mysuru road.',
        '[Chikkaballapur](/bangalore-to-chikkaballapur-cab) — the Isha Adiyogi statue and Skandagiri trek nearby.',
      ] },
      { h2: 'For water and waterfalls', list: [
        '[Shivanasamudra](/bangalore-to-shivanasamudra-cab) — Gaganachukki and Bharachukki falls, best from July to October.',
        '[Hogenakkal](/bangalore-to-hogenakkal-cab) — coracle rides through the gorge on the Kaveri (Tamil Nadu permit applies).',
        '[Talakadu](/bangalore-to-talakadu-cab) — temples half-buried in sand on the Kaveri’s banks.',
      ] },
      { h2: 'For history and temples', list: [
        '[Lepakshi](/bangalore-to-lepakshi-cab) — the Veerabhadra temple and its hanging pillar, just across the Andhra border.',
        '[Srirangapatna](/bangalore-to-srirangapatna-cab) — Tipu Sultan’s island capital.',
        '[Melukote](/bangalore-to-melukote-cab) — Cheluvanarayana Swamy temple and the hilltop Yoga Narasimha temple.',
        '[Shravanabelagola](/bangalore-to-shravanabelagola-cab) — the giant Gommateshwara statue, about 615 steps up.',
        '[Mysore](/bangalore-to-mysuru-cab) — palaces and Chamundi Hills; see our [Mysore day-trip plan](/guides/bangalore-to-mysore-day-trip).',
      ] },
      { h2: 'For a slow overnight', list: [
        '[Horsley Hills](/bangalore-to-horsley-hills-cab) — a quiet Andhra hill station.',
        '[Puttaparthi](/bangalore-to-puttaparthi-cab) — Prasanthi Nilayam ashram.',
        '[Kolar](/bangalore-to-kolar-cab) — Kolaramma temple and the Antara Gange caves.',
      ] },
      { h2: 'One-way fares', fares: ['nandi-hills', 'ramanagara', 'shivanasamudra', 'lepakshi', 'srirangapatna', 'hogenakkal', 'horsley-hills', 'mysuru'] },
      { h2: 'Want to go further?', p: ['For 2–3 day trips see [weekend getaways from Bangalore](/guides/weekend-getaways-from-bangalore) and [monsoon trips](/guides/monsoon-trips-from-bangalore).'] },
    ],
  },

  'interstate-taxi-permit-from-bangalore': {
    faq: [
      { q: 'Is the permit included in the fare?', a: 'No. Interstate permits and border taxes are charged at actuals — exactly what is paid at the border, never marked up.' },
      { q: 'Which trips need a permit?', a: 'Any trip that crosses from Karnataka into Tamil Nadu, Kerala, Andhra Pradesh or Puducherry in a Karnataka-registered taxi.' },
      { q: 'Does a private car pay entry tax to go from Karnataka to Tamil Nadu?', a: 'No. Interstate permits and border tax are for commercial (yellow-board) vehicles. A privately registered car on a personal trip does not pay them.' },
      { q: 'Why does a Tempo Traveller pay more permit than a sedan?', a: 'States charge commercial vehicles by type and seating capacity, so a 12-seater pays more than a 4-seater for the same trip.' },
      { q: 'What are TP charges for Ooty or Tamil Nadu?', a: 'TP is what drivers call the interstate permit a Karnataka taxi pays to enter another state. For Ooty it is the Tamil Nadu permit, paid at the border and added to your bill at actuals with no mark-up. The amount depends on the type of vehicle and its seats.' },
      { q: 'Is there a permit charge from Karnataka to Kerala or Andhra Pradesh?', a: 'Yes, a Karnataka taxi pays the Kerala or Andhra Pradesh permit at the border, charged to you at actuals. Trips that stay inside Karnataka need no permit.' },
      { q: 'Is a permit needed for a Tempo Traveller to Kerala?', a: 'Yes. A Karnataka-registered Tempo Traveller pays the Kerala permit or tax at the border, charged to you at actuals.' },
    ],
    sections: [
      { p: ['When a Karnataka-registered taxi crosses into another state, that state charges an entry permit or tax for commercial vehicles. It is a common surprise on outstation bills, so here is how it works and which trips are affected.'] },
      { h2: 'What the permit is', p: [
        'Commercial vehicles registered in one state pay a tax or temporary permit to operate in another. The amount depends on the state, the vehicle type and seating capacity, and how long the vehicle stays. A sedan pays less than a Tempo Traveller.',
        'At Taxi House the permit is shown as **at actuals**: you pay exactly what is paid at the border, with the receipt, and nothing on top.',
      ] },
      { h2: 'Trips that cross a state border', list: [
        '**Tamil Nadu:** [Ooty](/bangalore-to-ooty-cab), [Kodaikanal](/bangalore-to-kodaikanal-cab), [Chennai](/bangalore-to-chennai-cab), [Yercaud](/bangalore-to-yercaud-cab), [Yelagiri](/bangalore-to-yelagiri-cab), [Madurai](/bangalore-to-madurai-cab), [Hosur](/bangalore-to-hosur-cab).',
        '**Kerala:** [Wayanad](/bangalore-to-wayanad-cab), [Munnar](/bangalore-to-munnar-cab), [Kochi](/bangalore-to-kochi-cab), [Alleppey](/bangalore-to-alleppey-cab).',
        '**Andhra Pradesh:** [Tirupati](/bangalore-to-tirupati-cab), [Lepakshi](/bangalore-to-lepakshi-cab), [Horsley Hills](/bangalore-to-horsley-hills-cab), [Puttaparthi](/bangalore-to-puttaparthi-cab).',
        '**Puducherry:** [Pondicherry](/bangalore-to-puducherry-cab) — the route also passes through Tamil Nadu.',
      ] },
      { h2: 'Tamil Nadu, Kerala and Andhra Pradesh, state by state', list: [
        '**Tamil Nadu:** charged for Karnataka taxis on trips to Hosur and beyond, including Ooty, Kodaikanal, Chennai, Madurai and Coimbatore. Pondicherry trips usually pay Tamil Nadu and Puducherry both.',
        '**Kerala:** charged on trips to Wayanad, Munnar, Kochi and Alleppey. Groups in a [Tempo Traveller](/tempo-traveller-rental-bangalore) pay more than a sedan because the charge depends on seats.',
        '**Andhra Pradesh:** charged on trips to Tirupati, Lepakshi, Puttaparthi, Horsley Hills and Mantralayam. The Andhra border on the Hyderabad highway is beyond Chikkaballapur and Bagepalli.',
        'The driver pays at the border or online before the trip and gives you the receipt. The amount is added to your bill at actuals.',
      ] },
      { h2: 'Trips with no permit', p: ['Everything inside Karnataka: [Mysore](/bangalore-to-mysuru-cab), [Coorg](/bangalore-to-coorg-cab), [Chikmagalur](/bangalore-to-chikkamagaluru-cab), [Hampi](/bangalore-to-hampi-cab), [Gokarna](/bangalore-to-gokarna-cab), [Dharmasthala](/bangalore-to-dharmasthala-cab), [Udupi](/bangalore-to-udupi-cab) and the rest. Only tolls and parking apply.'] },
      { h2: 'Tolls and parking', p: ['Tolls (paid through FASTag) and parking are also charged at actuals. On the Bengaluru–Mysuru expressway and the Chennai and Hyderabad highways, tolls are a noticeable part of the bill — ask the desk for the current estimate for your route.'] },
      { h2: 'How to keep the bill clear', list: [
        'Ask for the fare with and without permit and tolls before you book — ours shows them separately.',
        'Keep the permit receipt the driver gives you.',
        'For multi-state trips (e.g. Ooty and Wayanad together), tell us the full plan so the right permits are bought once.',
      ] },
    ],
  },

  'bangalore-to-wayanad-by-road': {
    faq: [
      { q: 'Which is the best route from Bangalore to Wayanad?', a: 'Via Mysuru, Gundlupet and Muthanga (NH 766) to Sultan Bathery is the most direct. The Mysuru–HD Kote–Bavali–Mananthavady route is the alternative for north Wayanad.' },
      { q: 'Are the Wayanad forest roads closed at night?', a: 'Yes. Both routes pass through protected forests with night-time traffic closures, so plan to cross them in daylight.' },
    ],
    sections: [
      { p: ['Wayanad, in north Kerala, is about 270–290 km from Bangalore. Both road routes go through tiger reserves with night closures, so the timing of your departure matters more than the exact road. See [Bangalore to Wayanad taxi fares](/bangalore-to-wayanad-cab).'] },
      { h2: 'Route 1: via Gundlupet and Muthanga (NH 766)', p: ['Bengaluru → Mysuru → Nanjangud → Gundlupet → Bandipur → Muthanga → Sultan Bathery → Kalpetta. This is the most direct route for south and central Wayanad. The Bandipur–Muthanga forest stretch is closed to traffic at night, roughly 9 PM to 6 AM.'] },
      { h2: 'Route 2: via HD Kote and Bavali', p: ['Bengaluru → Mysuru → HD Kote → Bavali (through the Nagarhole forest) → Mananthavady. Better for Thirunelli, Tholpetty and north Wayanad, and it passes close to [Kabini](/bangalore-to-kabini-cab). This forest road also has a night closure, and it typically starts earlier in the evening — check before you set out.'] },
      { h2: 'When to leave', p: ['Leave Bangalore by 6 AM and you cross the forest in daylight, reaching Kalpetta by early afternoon. On the way back, leave Wayanad after breakfast so you are out of the forest well before closing.'] },
      { h2: 'What to see', list: [
        'Banasura Sagar dam — India’s largest earth dam, with boating.',
        'Edakkal Caves — Neolithic carvings; a steep climb (check opening days before you go).',
        'Pookode Lake near Vythiri.',
        'Chembra Peak — the heart-shaped lake trek (permits from the forest office).',
        'Soochipara and Meenmutty waterfalls in the monsoon.',
      ] },
      { h2: 'One-way fares', fares: ['wayanad', 'kabini', 'bandipur', 'kozhikode'] },
      { h2: 'Round trip', rt: { slug: 'wayanad', days: [2, 3] }, p: ['A Kerala entry permit is needed for a Karnataka taxi, paid at actuals — see [interstate permits explained](/guides/interstate-taxi-permit-from-bangalore). Groups of 8–12: [Tempo Traveller to Wayanad](/tempo-traveller-bangalore-to-wayanad).'] },
    ],
  },

  'bangalore-to-pondicherry-road-trip': {
    faq: [
      { q: 'How long does Bangalore to Pondicherry take by car?', a: 'About 6–7 hours for roughly 310–330 km, via Krishnagiri and either Tiruvannamalai or Vellore.' },
      { q: 'How far is Pondicherry via Tiruvannamalai?', a: 'About 250 km from Bangalore to Tiruvannamalai and about 133 km on to Pondicherry by road, around 383 km in all with a stop at the temple.' },
      { q: 'Do I need permits for Pondicherry?', a: 'The route passes through Tamil Nadu into Puducherry, so a Karnataka taxi needs permits for both, paid at actuals.' },
    ],
    sections: [
      { p: ['Pondicherry (Puducherry) is a 310–330 km drive from Bangalore, across the Tamil Nadu plains to the Bay of Bengal. It’s a favourite long-weekend trip: French Quarter streets, the seafront Promenade and Auroville. See [Bangalore to Pondicherry cab fares](/bangalore-to-puducherry-cab).'] },
      { h2: 'Route options', list: [
        '**Via Krishnagiri and Tiruvannamalai** — the usual route; stop at the Arunachaleswarar temple and Ramana Ashram.',
        '**Via Vellore** — a little longer on bigger highways; stop at the Golden Temple in Sripuram or Vellore Fort.',
        'Both take about 6–7 hours with a lunch stop.',
      ] },
      { h2: 'Two days in Pondicherry', steps: [
        ['Day 1 afternoon', 'Check in, walk the French Quarter (White Town) and Rue Dumas, then sunset on the Promenade.'],
        ['Day 2 morning', 'Auroville visitor centre and the Matrimandir viewing point. The inner chamber needs a separate advance booking.'],
        ['Day 2 afternoon', 'Paradise Beach (by boat from Chunnambar) or Serenity Beach.'],
        ['Day 2 evening', 'Sri Aurobindo Ashram and dinner in White Town.'],
      ] },
      { h2: 'Add-ons on the way', p: ['[Mahabalipuram](/bangalore-to-mahabalipuram-cab) is 2 hours up the coast — combine the two for a 4-day trip. [Tiruvannamalai](/bangalore-to-tiruvannamalai-cab) works well as a stop on the way.'] },
      { h2: 'One-way fares', fares: ['puducherry', 'tiruvannamalai', 'mahabalipuram', 'vellore'] },
      { h2: 'Round trip', rt: { slug: 'puducherry', days: [2, 3] }, p: ['Tamil Nadu and Puducherry permits are paid at actuals. Groups of 8–12: [Tempo Traveller to Pondicherry](/tempo-traveller-bangalore-to-puducherry).'] },
    ],
  },

  'monsoon-trips-from-bangalore': {
    faq: [
      { q: 'Is it safe to drive to the Western Ghats in the monsoon?', a: 'Yes, with care: travel in daylight, avoid ghat roads after dark, and check for landslide closures before you leave. Our drivers check road status before every monsoon trip.' },
    ],
    sections: [
      { p: ['From June to September the Western Ghats turn green, waterfalls run at full force and the hill roads fill with mist. These are the trips our drivers love most in the rains — and how to do them safely.'] },
      { h2: 'Eight monsoon trips by road', list: [
        '[Sakleshpur](/bangalore-to-sakleshpur-cab) (about 220–240 km) — coffee estates, the Manjarabad Fort and misty views from the Bisle side.',
        '[Coorg](/bangalore-to-coorg-cab) — Abbey Falls and Iruppu Falls at their best. See our [Coorg itinerary](/guides/bangalore-to-coorg-road-trip).',
        '[Agumbe](/bangalore-to-agumbe-cab) — one of the wettest places in India, with rainforest walks and the famous sunset point.',
        '[Jog Falls](/bangalore-to-jog-falls-cab) — India’s second-highest plunge waterfall, most spectacular in August and September.',
        '[Chikmagalur](/bangalore-to-chikkamagaluru-cab) — waterfalls around Kemmangundi and cloud-covered Mullayanagiri.',
        '[Kudremukh](/bangalore-to-kudremukh-cab) — rolling grasslands, best seen as the rain eases.',
        '[Shivanasamudra](/bangalore-to-shivanasamudra-cab) — a short trip to the Gaganachukki and Bharachukki falls.',
        '[Wayanad](/bangalore-to-wayanad-cab) — Soochipara and Meenmutty falls, and endless green.',
      ] },
      { h2: 'Driving safely in the rain', list: [
        'Plan to finish ghat sections by 6 PM — visibility drops fast after dark.',
        'Check landslide and road closures before leaving (the Shiradi and Charmadi ghats are sometimes restricted).',
        'Allow 20–30% more time than in the dry season.',
        'Pack leech socks, a rain jacket and a spare change of clothes.',
        'Waterfalls can be closed to visitors after heavy rain — have a plan B.',
      ] },
      { h2: 'One-way fares', fares: ['sakleshpur', 'agumbe', 'jog-falls', 'kudremukh', 'coorg', 'shivanasamudra'] },
    ],
  },

  'temple-trips-from-bangalore': {
    faq: [
      { q: 'Can Dharmasthala and Kukke be done together?', a: 'Yes — they are about an hour apart. A 2-day trip covers both comfortably; add Udupi or Sringeri for a third day.' },
      { q: 'Is there a dress code?', a: 'Traditional dress is expected at most of these temples, and at some coastal temples men are asked to remove their shirts before entering.' },
    ],
    sections: [
      { p: ['Karnataka’s coastal and Malnad temples are some of the most visited in South India, and they make an ideal circuit by car. Here are the routes families book most often from Bangalore.'] },
      { h2: 'Dharmasthala and Kukke Subramanya (2 days)', p: [
        '[Dharmasthala](/bangalore-to-dharmasthala-cab) is about 300–320 km from Bangalore via Hassan and the Shiradi ghat. The Manjunatha temple’s free meals (annadana) feed thousands every day. [Kukke Subramanya](/bangalore-to-kukke-subramanya-cab) is about an hour away, famous for Sarpa Samskara and Ashlesha Bali poojas — book those with the temple in advance.',
      ] },
      { h2: 'Udupi and the coast (3 days)', p: ['Add [Udupi](/bangalore-to-udupi-cab) — Sri Krishna Matha and its Kanakana Kindi window — and the beach at Malpe. [Murudeshwar](/bangalore-to-murudeshwar-cab), with its giant Shiva statue by the sea, is 2.5 hours further north.'] },
      { h2: 'Sringeri and Horanadu (2–3 days)', p: ['[Sringeri](/bangalore-to-sringeri-cab) on the Tunga river is home to the Sharada Peetham. [Horanadu](/bangalore-to-horanadu-cab), an hour and a half away, is the Annapoorneshwari temple, where meals are offered to every visitor. The roads through the Malnad forests are beautiful but slow — allow time.'] },
      { h2: 'Closer to Bangalore', list: [
        '[Tirupati](/bangalore-to-tirupati-cab) — see our [Tirupati by car guide](/guides/bangalore-to-tirupati-by-car).',
        '[Melukote](/bangalore-to-melukote-cab) and [Srirangapatna](/bangalore-to-srirangapatna-cab) — easy day trips.',
        '[Mantralayam](/bangalore-to-mantralayam-cab) — Sri Raghavendra Swamy Matha.',
        '[Tiruvannamalai](/bangalore-to-tiruvannamalai-cab) — Arunachaleswarar temple and Girivalam.',
      ] },
      { h2: 'One-way fares', fares: ['dharmasthala', 'kukke-subramanya', 'udupi', 'sringeri', 'horanadu', 'murudeshwar'] },
      { h2: 'Travelling as a family group?', p: ['A 12-seat [Tempo Traveller to Dharmasthala](/tempo-traveller-bangalore-to-dharmasthala) keeps everyone together. Monsoon closures on the Shiradi ghat can change the route — your driver checks the status before you leave.'] },
    ],
  },

  'bangalore-to-hampi-by-car': {
    faq: [
      { q: 'How far is Hampi from Bangalore?', a: 'About 340 km, roughly 6–7 hours via Tumakuru, Chitradurga and Hosapete on NH 48 and NH 50.' },
      { q: 'How many days do I need in Hampi?', a: 'Two full days for the main monuments; three if you add Badami, Aihole and Pattadakal.' },
    ],
    sections: [
      { p: ['Hampi, the ruined capital of the Vijayanagara empire, is a UNESCO World Heritage Site spread over more than 25 sq km of boulder-strewn landscape. It’s about 340 km from Bangalore — a full day’s drive — and needs two full days on the ground. See [Bangalore to Hampi taxi fares](/bangalore-to-hampi-cab).'] },
      { h2: 'Getting there', list: [
        'Bengaluru → Tumakuru → Chitradurga → Hosapete → Hampi, mostly on four-lane highway.',
        'Stop at Chitradurga Fort (Kallina Kote) — about 2.5–3 hours from Bangalore — for a late breakfast and a walk.',
        'Stay in Hosapete or Kamalapur for easier access by car.',
      ] },
      { h2: 'Day 1: the Sacred Centre', list: [
        'Virupaksha temple, still an active temple, at the head of Hampi Bazaar.',
        'Hemakuta Hill for sunset over the temples.',
        'The Kadalekalu and Sasivekalu Ganesha monoliths.',
      ] },
      { h2: 'Day 2: Vittala and the Royal Centre', list: [
        'Vittala temple and its stone chariot — go at opening time, before the heat.',
        'The Royal Enclosure, Mahanavami Dibba and the stepped tank.',
        'The Lotus Mahal and Elephant Stables in the Zenana enclosure.',
        'The Queen’s Bath and the Hazara Rama temple.',
        'Sunrise at Matanga Hill on either morning, if you’re up for the climb.',
      ] },
      { h2: 'Extend the trip', p: ['[Badami](/bangalore-to-badami-cab), Aihole and Pattadakal — the Chalukyan cave temples — are about 3 hours from Hampi. [Chitradurga](/bangalore-to-chitradurga-cab) makes a good stop on the way home.'] },
      { h2: 'One-way fares', fares: ['hampi', 'chitradurga', 'badami', 'ballari'] },
      { h2: 'Round trip', rt: { slug: 'hampi', days: [2, 3] }, p: ['October to February is the most comfortable season. Groups: [Tempo Traveller to Hampi](/tempo-traveller-bangalore-to-hampi).'] },
    ],
  },

  'night-airport-taxi-bangalore': {
    faq: [
      { q: 'Do you run airport taxis at 2–4 AM?', a: 'Yes, 24×7. Pickups or drops outside 6 AM–10 PM add one day of driver allowance, shown in your fare before you book.' },
      { q: 'Can I book a night airport taxi for today?', a: 'Online booking needs 48 hours’ notice. For a same-day night pickup, call or WhatsApp the desk.' },
    ],
    sections: [
      { p: ['A large share of flights from Bangalore leave or land between midnight and 6 AM — and that’s exactly when app cabs are scarce and surge pricing is highest. Here is how to make a night airport run calm and predictable.'] },
      { h2: 'Why pre-book at night', list: [
        'A confirmed car and chauffeur, booked in advance — no searching for a cab at 3 AM.',
        'One fixed fare per car, shown before you book. No surge.',
        'The chauffeur’s details on WhatsApp before pickup.',
        'Pickups from anywhere in Bengaluru, including the far south (Electronic City, Attibele, Anekal) where night cabs are hardest to find.',
      ] },
      { h2: 'What changes at night', p: [
        'Our chauffeurs’ duty hours are 6 AM to 10 PM. A pickup or drop outside those hours adds one day of driver allowance — a fixed amount, shown in your fare before you book, so there are no surprises.',
        'The good news: roads are empty. A drive that takes 2.5 hours at 6 PM takes about an hour at 3 AM. See area-wise timings on the airport pages for [Electronic City](/airport-taxi-from-electronic-city), [Whitefield](/airport-taxi-from-whitefield), [Koramangala](/airport-taxi-from-koramangala) and [MG Road](/airport-taxi-from-mg-road).',
      ] },
      { h2: 'Safety', list: [
        'Background-verified chauffeurs.',
        'Share the driver and car details with family — they come to you on WhatsApp.',
        'The desk is reachable 24×7 on the same number for the whole trip.',
      ] },
      { h2: 'Plan it', p: ['See every car’s fixed fare on the [airport taxi page](/airport), and read the [airport pickup guide](/guides/bangalore-airport-pickup-guide) for terminal and timing tips.'] },
    ],
  },

  'ooty-vs-kodaikanal-from-bangalore': {
    faq: [
      { q: 'Which is closer to Bangalore, Ooty or Kodaikanal?', a: 'Ooty — about 280–300 km and 6–7 hours. Kodaikanal is about 450–470 km and 8–9 hours.' },
      { q: 'Which is better for a 2-day trip?', a: 'Ooty. Kodaikanal really needs 3–4 days because of the longer drive.' },
    ],
    sections: [
      { p: ['Both are Tamil Nadu hill stations at about 2,000 m, both have a lake, pine forests and viewpoints — but the drive, the crowds and the feel are different. Here is how to choose from Bangalore.'] },
      { h2: 'Side by side', table: {
        columns: ['', 'Ooty', 'Kodaikanal'],
        rows: [
          ['Distance from Bangalore', 'About 280–300 km', 'About 450–470 km'],
          ['Drive time', '6–7 hours', '8–9 hours'],
          ['Route', 'Mysuru, Bandipur, Mudumalai, Nilgiri ghat', 'Hosur, Salem, Dindigul, Batlagundu ghat'],
          ['Night road closure', 'Yes — Bandipur forest stretch', 'No forest closure'],
          ['Best for', 'Short trips, toy train, tea estates', 'Quieter stays, forests, walking'],
          ['Ideal length', '2–3 days', '3–4 days'],
        ],
      } },
      { h2: 'Choose Ooty if…', list: [
        'You have a long weekend, not a week.',
        'You want the Nilgiri Mountain Railway toy train, tea gardens and Coonoor in the same trip.',
        'You enjoy wildlife on the way — the drive crosses two tiger reserves.',
      ] },
      { h2: 'Choose Kodaikanal if…', list: [
        'You want somewhere quieter and more forested.',
        'You’re happy with a longer drive (break it at Salem or Dindigul).',
        'You like walking — Coaker’s Walk, the lake circuit and the shola forests.',
      ] },
      { h2: 'One-way fares', fares: ['ooty', 'kodaikanal', 'yercaud', 'munnar'] },
      { h2: 'Plan it', p: ['Read [Bangalore to Ooty by road](/guides/bangalore-to-ooty-by-road), or book [Ooty](/bangalore-to-ooty-cab) and [Kodaikanal](/bangalore-to-kodaikanal-cab) cabs directly. Both need a Tamil Nadu permit for a Karnataka taxi, paid at actuals.'] },
    ],
  },

  'bandipur-night-traffic-ban-timings': {
    faq: [
      { q: 'What are the Bandipur night traffic ban timings?', a: 'The forest roads through Bandipur Tiger Reserve are closed to traffic from 9 PM to 6 AM. This covers the Mysuru–Gundlupet–Ooty road through Bandipur and Mudumalai, and the Gundlupet–Sultan Bathery road to Wayanad.' },
      { q: 'What happens if I reach the Bandipur check post after 9 PM?', a: 'Vehicles are stopped at the check post until 6 AM. Either wait, stay the night in Gundlupet or Mysuru, or take a longer route that does not cross the reserve.' },
      { q: 'Can I stop inside Bandipur to see animals?', a: 'No. Stopping, getting out and feeding animals are not allowed on the forest road. Drive through slowly; you will often see deer, elephants or gaur from the car.' },
      { q: 'Is there a route to Ooty that is open at night?', a: 'Yes, through Hosur, Salem, Coimbatore and Mettupalayam, then up the Coonoor ghat. It is longer, but it does not go through Bandipur or Mudumalai.' },
    ],
    sections: [
      { p: [
        'If you are driving from Bangalore to Ooty or Wayanad, the clock that matters is not the traffic in the city but the forest check post at Bandipur. The roads through Bandipur Tiger Reserve, and Mudumalai beyond it, are closed to traffic at night to protect wildlife.',
        '**Short version:** the forest roads close from **9 PM to 6 AM**. Leave Bangalore by 6 AM, or at the latest early afternoon, and you will cross in daylight. See [Bangalore to Ooty cab](/bangalore-to-ooty-cab) and [Bangalore to Wayanad cab](/bangalore-to-wayanad-cab).',
      ] },
      { h2: 'Which roads close at night', list: [
        '**To Ooty:** Mysuru → Nanjangud → Gundlupet → Bandipur → Mudumalai → Gudalur → Ooty. Both the Bandipur and the Mudumalai stretches close from 9 PM to 6 AM.',
        '**To Wayanad:** Mysuru → Gundlupet → Bandipur → Muthanga → Sultan Bathery. The Bandipur and Muthanga forest closes at night on the same timings.',
        '**Other forest roads:** the Nagarhole road to north Wayanad (HD Kote–Bavali–Mananthavady) and the Sathyamangalam road to Coimbatore also go through protected forest and have night restrictions of their own, often starting earlier in the evening. Check before you set out.',
      ] },
      { h2: 'When to leave Bangalore', table: {
        columns: ['You want to', 'Leave Bangalore by', 'Why'],
        rows: [
          ['Reach Ooty by lunch', '6 AM', 'You cross Bandipur mid-morning, with time for breakfast on the expressway.'],
          ['Reach Wayanad by lunch', '6 AM', 'Kalpetta is about 5–6 hours away with one stop.'],
          ['Leave after work', 'Not advised', 'You would reach the check post after 9 PM and wait until 6 AM.'],
          ['Drive back the same day', 'Leave Ooty or Wayanad by 2–3 PM', 'You clear the forest well before 9 PM.'],
        ],
      } },
      { h2: 'If you are running late', list: [
        'Stay the night in Mysuru or Gundlupet and cross the forest after 6 AM.',
        'For Ooty, go via Hosur, Krishnagiri, Salem, Coimbatore and Mettupalayam, then up the Coonoor ghat. It adds several hours but stays open at night.',
        'Tell the desk your plan when you book: the driver will time the stops so you reach Bandipur well before closing.',
      ] },
      { h2: 'Driving through the reserve', list: [
        'Keep to the speed limit and do not honk; animals cross the road, especially in the early morning and evening.',
        'Do not stop, get out or feed animals on the forest road.',
        'There are speed breakers and check posts on both sides of the forest; allow 30–45 minutes for the crossing.',
        'Carry water and snacks: there are no shops inside the reserve.',
      ] },
      { h2: 'Plan the trip', rt: { slug: 'ooty', days: [2, 3] }, p: ['Read [Bangalore to Ooty by road](/guides/bangalore-to-ooty-by-road) and [Bangalore to Wayanad by road](/guides/bangalore-to-wayanad-by-road) for the full routes. Ooty and Wayanad both need an interstate permit for a Karnataka taxi, paid at actuals: see [interstate permits explained](/guides/interstate-taxi-permit-from-bangalore).'] },
    ],
  },

  'pet-friendly-outstation-trips-from-bangalore': {
    faq: [
      { q: 'Can I take my dog on an outstation cab from Bangalore?', a: 'Yes. Tell us when you book (or tick the pet option online). There is one flat pet fee per booking, and we send a car with enough room for your dog.' },
      { q: 'Which car is best for a big dog?', a: 'An SUV such as the Ertiga or Kia Carens, or an Innova Crysta. Large dogs get the third row or the boot space and you keep the middle row.' },
      { q: 'How often will the driver stop?', a: 'Every 2–3 hours on long drives, for water and a short walk. Ask for more stops if your pet needs them.' },
      { q: 'Do I need papers for my pet to cross into Tamil Nadu or Kerala?', a: 'Not for the cab. Carry your pet’s vaccination record anyway: many stays ask to see it, and it helps if you need a vet on the trip.' },
    ],
    sections: [
      { p: [
        'Weekend trips are better when the dog comes too. Our cabs are pet friendly on every route: local, airport and outstation, sedan to Innova Crysta. This guide covers how to book, how to choose the car and how to keep your pet comfortable on a long drive.',
        '**Short version:** tell us the breed and size when you book, bring a seat cover, water and a leash, plan stops every 2–3 hours, and confirm your stay accepts pets. Book through the [pet-friendly taxi page](/pet-friendly-taxi-bangalore).',
      ] },
      { h2: 'Booking a cab with your pet', list: [
        'Tick “travelling with a pet” when you book online, or tell the desk on call or WhatsApp.',
        'Give the species, breed, size and number of pets so we send the right car.',
        'There is one flat pet fee per booking, added to the fare you see before you book.',
        'A family member or handler travels with the pet; we do not carry pets on their own.',
      ] },
      { h2: 'Choosing the car', table: {
        columns: ['Your pet', 'Best car', 'Why'],
        rows: [
          ['Cat or small dog in a carrier', 'Sedan', 'The carrier fits on the back seat or the floor.'],
          ['Medium dog', 'SUV (Ertiga, Carens)', 'Room for the dog without squeezing passengers.'],
          ['Large dog, or 2+ pets', 'SUV or Innova Crysta', 'Third row or boot space for the dog.'],
          ['Family of 5–7 plus a dog', 'Innova Crysta', 'Seats for everyone and space for the dog.'],
        ],
      } },
      { h2: 'What to pack', list: [
        'A seat cover or old blanket, and a towel for muddy paws.',
        'Leash and harness, or a carrier for cats and small dogs.',
        'Drinking water and a bowl, food and treats, and poop bags.',
        'Your pet’s vaccination record and any medicine they take.',
        'For pets that get car sick: a light meal a few hours before leaving, and ask your vet about medicine for long or hilly drives.',
      ] },
      { h2: 'On the road', list: [
        'The driver stops every 2–3 hours for water and a short walk.',
        'Never leave your pet alone in a parked car: it heats up very quickly, even with windows open.',
        'Keep windows partly closed; dogs leaning out can be hurt.',
        'Ghat roads (to Coorg, Ooty, Chikmagalur) are where pets get car sick: ask the driver to take them slowly.',
      ] },
      { h2: 'At your destination', list: [
        'Confirm in writing that your homestay or resort accepts pets, and ask about any extra charge.',
        'National parks and wildlife safaris do not allow pets: plan for someone to stay with your pet, or skip the safari.',
        'Coffee estates and homestays in Coorg, Chikmagalur and Sakleshpur are popular with dog owners; Nandi Hills and Mysuru make good day trips.',
      ] },
      { h2: 'Round trip fares', rt: { slug: 'coorg', days: [2, 3] }, p: ['Fares above are without the pet fee. For other places see [Coorg](/bangalore-to-coorg-cab), [Chikmagalur](/bangalore-to-chikkamagaluru-cab), [Sakleshpur](/bangalore-to-sakleshpur-cab) and [Nandi Hills](/bangalore-to-nandi-hills-cab).'] },
    ],
  },

  'outstation-cab-with-elderly-parents-and-kids': {
    faq: [
      { q: 'Which car is most comfortable for elderly parents?', a: 'An Innova Crysta for longer trips: the seats are roomy and there is space for walkers, wheelchairs and luggage. For two or three people, a sedan is fine for shorter drives. Tell us about knee or back trouble when you book so we suggest the right car.' },
      { q: 'Do you provide a child seat?', a: 'Please bring your own child seat or booster and tell us when you book, so we send a car with room for it.' },
      { q: 'How often will the driver stop?', a: 'As often as you need. On long drives plan a stop every 2 hours for the washroom, a walk and a drink; tell the driver at the start.' },
      { q: 'Can the driver help with a wheelchair?', a: 'Yes, the driver helps load and unload luggage and a folding wheelchair. Tell us in advance so the car has boot space for it.' },
    ],
    sections: [
      { p: [
        'Family trips from Bangalore often mean three generations in one car: grandparents going to a temple, children on their first hill-station holiday. A little planning makes the drive easy for everyone.',
        '**Short version:** pick a roomy car, leave early but not before the elders are rested, stop every two hours, keep medicines and snacks within reach, and choose routes and stays that suit the slowest walker in the group.',
      ] },
      { h2: 'Choosing the car', table: {
        columns: ['Your group', 'Best car', 'Why'],
        rows: [
          ['2–3 adults, short trip', 'Sedan', 'Comfortable for drives of a few hours.'],
          ['Elderly parents, long trip', 'Innova Crysta', 'Roomy seats, easy legroom, space for a walker or wheelchair.'],
          ['Family of 5–7 with kids', 'SUV or Innova Crysta', 'A seat for everyone plus luggage.'],
          ['Two families, 8–12 people', '[Tempo Traveller](/tempo-traveller-rental-bangalore)', 'One vehicle, more legroom per person than two cars.'],
        ],
      } },
      { h2: 'Timing the drive', list: [
        'Leave early enough to beat city traffic (6–7 AM), but not so early that elders skip sleep.',
        'Keep driving days to 5–6 hours for elders; split longer trips over two days.',
        'Cross ghat roads and forest stretches in daylight; see [Bandipur night traffic ban timings](/guides/bandipur-night-traffic-ban-timings).',
        'For a round trip, plan to be home before late evening; the driver’s duty hours are 6 AM to 10 PM, and later drops add one more day of driver allowance.',
      ] },
      { h2: 'On the road', list: [
        'Ask the driver to stop every 2 hours at a clean highway restaurant or food court for the washroom and a short walk.',
        'Keep medicines, water, a light snack and a shawl in the car, not in the boot.',
        'Children and elders who get car sick do better in the front or middle row, with a window slightly open and a light meal before the drive.',
        'Ask the driver to take ghat roads slowly; there is no hurry.',
      ] },
      { h2: 'Temple visits with elders', list: [
        'Many large temples have separate queues, darshan slots or wheelchair help for elderly and differently-abled visitors; check the temple’s own website before you go.',
        'Some temples have long walks or steps from the parking to the shrine; ask at the counter for the shortest way in.',
        'Carry a small folding stool or a light wheelchair for long queues if your parent tires easily.',
        'Popular temple trips: [Tirupati](/bangalore-to-tirupati-cab), [Dharmasthala](/bangalore-to-dharmasthala-cab), [Melukote](/bangalore-to-melukote-cab) and the [temple trips guide](/guides/temple-trips-from-bangalore).',
      ] },
      { h2: 'Trips with small children', list: [
        'Bring your own child seat or booster, and tell us so the car has room for it.',
        'Pack a bag with snacks, wipes, a change of clothes and something to keep them busy.',
        'Short first trips work best: [Mysore in a day](/guides/bangalore-to-mysore-day-trip), [Nandi Hills](/bangalore-to-nandi-hills-cab) or [places within 150 km](/guides/places-near-bangalore-within-150-km).',
      ] },
      { h2: 'Round trip fares', rt: { slug: 'mysuru', days: [1, 2] }, p: ['For groups of 8–12, see the [Tempo Traveller to Mysore](/tempo-traveller-bangalore-to-mysuru). All fares include driver allowance; tolls and parking are paid at actuals.'] },
    ],
  },
};
