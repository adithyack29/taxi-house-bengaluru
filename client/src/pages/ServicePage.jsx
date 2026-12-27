import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';
import ActionBar from '../components/site/ActionBar';
import Seo from '../components/site/Seo';
import {
  CtaBand, DataTable, Facts, FaqSection, HeroActions, JsonLd, PageHero,
} from '../components/landing/Blocks';
import { useCars } from '../hooks/useCars';
import { POPULAR_AREAS } from '../data/popular-areas';
import { TEMPO_ROUTES, tempoRoutePath } from '../data/tempo-routes';
import { BUSINESS } from '../data/business';
import { POLICIES, formatINR, fmtDuration, vehicleClass } from '../lib/fares';
import {
  allDestinations, bothNames, breadcrumbLd, classLeaders, destPath, faqLd, ldGraph,
  getDestination, NEXT_DAY_MAX_KM, oneWayFare, outstationCars, roundTripDays, roundTripNextDay, RT_LABEL, searchName, STATES,
} from '../lib/landing';

const P = POLICIES;
const carLabel = (c) => `${c.name}${c.is_ac === false ? ' (non-AC)' : c.is_ac ? ' (AC)' : ''}`;
const rateCell = (v, suffix = '/km') => (v > 0 ? `₹${v}${suffix}` : '—');

const COMMON_FAQ = {
  included: {
    q: 'What is included in the fare?',
    a: `Distance at the car’s per-km rate plus the driver allowance (bata). Tolls, parking and interstate permits are paid at actuals. Travelling with a pet adds ${formatINR(P.petFee)}.`,
  },
  night: {
    q: 'Are there night charges?',
    a: `Chauffeur duty hours are ${P.dutyHours.start} AM – ${P.dutyHours.end - 12} PM. A pickup or drop outside those hours adds one extra day of driver allowance.`,
  },
  cancel: {
    q: 'What if I need to cancel?',
    a: `Round trips are confirmed with a ${P.advancePercentRoundTrip}% advance, fully refunded if you cancel at least ${P.freeCancellationHours} hours before pickup. One-way, airport and local bookings need no online payment.`,
  },
  notice: {
    q: 'How early do I need to book?',
    a: `Online bookings open ${P.advanceBookingHours} hours ahead. Need a cab sooner? Call or WhatsApp ${BUSINESS.phoneDisplay} — the desk is open 24×7.`,
  },
};

/* ---------------------------------------------------------------- shared sections */
function RatesTable({ cars, caption, cols }) {
  return (
    <DataTable
      caption={caption}
      columns={['Car', 'Seats', ...cols.map((c) => c[0])]}
      rows={cars.map((c) => ({
        key: c.id || `${c.name}-${c.is_ac}`,
        numeric: cols.map((_, i) => i + 2),
        cells: [<strong key="n">{carLabel(c)}</strong>, c.seats, ...cols.map((col) => col[1](c))],
      }))}
    />
  );
}

function RouteFareList({ dests, fareFor, heading, note }) {
  return (
    <>
      <DataTable
        caption={heading}
        columns={['Bangalore to', 'Distance', 'Drive (clear roads)', note]}
        rows={dests.map((d) => ({
          key: d.slug,
          numeric: [3],
          cells: [<Link key="l" to={destPath(d)}>{bothNames(d)}</Link>, `${d.km} km`, `~${fmtDuration(d.min)}`, fareFor(d) ? formatINR(fareFor(d)) : '—'],
        }))}
      />
    </>
  );
}

function Section({ id, eyebrow, title, note, alt, children }) {
  return (
    <section className={`section${alt ? ' bg-paper-2' : ''}`} aria-labelledby={id}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            {eyebrow && <p className="eyebrow muted">{eyebrow}</p>}
            <h2 id={id} className="h2">{title}</h2>
          </div>
          {note && <p className="muted sec-head__note">{note}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }) {
  return <ul className="ticks ticks--col svc-points">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function AreaLinks() {
  return (
    <ul className="areas-list">
      {POPULAR_AREAS.map((a) => <li key={a.slug}><Link to={a.path}>Taxi in {a.name}</Link></li>)}
    </ul>
  );
}

/* ---------------------------------------------------------------- per-service content */
function useFleet() {
  const { cars: all } = useCars(undefined, { fallbackFirst: true });
  return useMemo(() => {
    const out = outstationCars(all).sort((a, b) => (a.price_per_km || 0) - (b.price_per_km || 0));
    const local = all.filter((c) => c.available_categories?.includes('local')).sort((a, b) => (a.base_fare || 0) - (b.base_fare || 0));
    return { out, local, ow: classLeaders(out, 'price_per_km_one_way'), rt: classLeaders(out, 'price_per_km') };
  }, [all]);
}

function content(slug, f) {
  const dests = allDestinations();
  const sedanOw = f.ow.find((c) => c.key === 'sedan')?.car;
  const suvOw = f.ow.find((c) => c.key === 'suv')?.car;
  const sedanRt = f.rt.find((c) => c.key === 'sedan')?.car;
  const nearDests = dests.filter((d) => d.km <= NEXT_DAY_MAX_KM);
  const minOw = Math.min(...f.out.filter((c) => c.price_per_km_one_way > 0).map((c) => c.price_per_km_one_way));
  const minRt = Math.min(...f.out.filter((c) => c.price_per_km > 0).map((c) => c.price_per_km));
  const minLocal = Math.min(...f.local.map((c) => c.base_fare || Infinity));
  const tempos = f.out.filter((c) => vehicleClass(c.name) === 'tempo');
  const tempoLocal = f.local.filter((c) => vehicleClass(c.name) === 'tempo');
  const crystas = f.out.filter((c) => vehicleClass(c.name) === 'crysta');
  const crystaLocal = f.local.filter((c) => vehicleClass(c.name) === 'crysta');

  const outstationRates = (
    <RatesTable
      cars={f.out}
      caption="Outstation per-km rates by car"
      cols={[
        ['One way', (c) => rateCell(c.price_per_km_one_way)],
        ['Round trip', (c) => rateCell(c.price_per_km)],
        ['Driver / day', (c) => formatINR(c.driver_bata || 300)],
      ]}
    />
  );
  const localRates = (cars) => (
    <RatesTable cars={cars} caption={`${P.localPackage} local package fares`} cols={[[P.localPackage, (c) => formatINR(c.base_fare)]]} />
  );

  switch (slug) {
    case 'outstation-cabs-bangalore':
      return {
        eyebrow: `${dests.length} destinations · 4 states`,
        h1: 'Outstation cabs from Bangalore',
        lede: 'One-way drops and round trips with a chauffeur to hill stations, temple towns, beaches and cities across Karnataka, Tamil Nadu, Kerala and Andhra Pradesh. All-in fares shown before you book.',
        facts: [['One way', `from ₹${minOw}/km`], ['Round trip', `from ₹${minRt}/km`], ['Fleet', 'Sedan to 12-seat Tempo Traveller']],
        primary: { to: '/?type=outstation&trip=one-way#book', label: 'Book an outstation cab' },
        sections: (
          <>
            {STATES.map((st, i) => {
              const list = dests.filter((d) => d.state === st);
              if (!list.length) return null;
              return (
                <Section key={st} id={`st-${i}`} eyebrow={st} title={`Bangalore to ${st === 'Puducherry' ? 'Puducherry' : `${st} destinations`}`} alt={i % 2 === 1}>
                  <RouteFareList dests={list} heading={`Outstation cab fares from Bangalore to ${st}`} note="Sedan, one way" fareFor={(d) => oneWayFare(sedanOw, d.km)} />
                </Section>
              );
            })}
            <Section id="rates" eyebrow="Rates" title="Outstation rates by car" note="Driver allowance per day of travel. Tolls, parking and interstate permits at actuals.">
              {outstationRates}
            </Section>
          </>
        ),
        faq: [
          { q: 'Which is cheaper — one way or round trip?', a: `If you are coming back within a day or two, a round trip is usually cheaper: rates start at ₹${minRt}/km against ₹${minOw}/km one way, with a ${P.minKmPerDayRoundTrip} km daily minimum. If you are staying longer, book two one-way trips.` },
          COMMON_FAQ.included, COMMON_FAQ.night, COMMON_FAQ.cancel, COMMON_FAQ.notice,
        ],
      };

    case 'one-way-taxi-bangalore':
      return {
        eyebrow: 'Drop taxi · pay one way',
        h1: 'One way taxi from Bangalore',
        lede: 'Going one way? Pay for the distance you travel — not for the car’s empty return. Drop taxis to any city in South India, driver allowance included.',
        facts: [['Sedan', `₹${sedanOw?.price_per_km_one_way}/km`], suvOw && ['SUV', `₹${suvOw.price_per_km_one_way}/km`], ['Minimum', 'No daily km minimum']],
        primary: { to: '/?type=outstation&trip=one-way#book', label: 'Book a one-way cab' },
        sections: (
          <>
            <Section id="ow-routes" eyebrow="Popular drops" title="One-way cab fares from Bangalore" note="Sedan and SUV, one way, driver allowance included. Tolls and permits at actuals.">
              <DataTable
                caption="One-way cab fares from Bangalore"
                columns={['Bangalore to', 'Distance', 'Sedan', 'SUV']}
                rows={dests.slice(0, 30).map((d) => ({
                  key: d.slug,
                  numeric: [2, 3],
                  cells: [<Link key="l" to={destPath(d)}>{bothNames(d)}</Link>, `${d.km} km`, formatINR(oneWayFare(sedanOw, d.km)), suvOw ? formatINR(oneWayFare(suvOw, d.km)) : '—'],
                }))}
              />
            </Section>
            <Section id="ow-rates" eyebrow="Rates" title="One-way rates by car" alt>
              <RatesTable cars={f.out.filter((c) => c.price_per_km_one_way > 0)} caption="One-way per-km rates" cols={[['One way', (c) => rateCell(c.price_per_km_one_way)], ['Driver allowance', (c) => formatINR(c.driver_bata || 300)]]} />
            </Section>
          </>
        ),
        faq: [
          { q: 'How is a one-way taxi charged?', a: 'Road distance × the car’s one-way per-km rate, plus one day of driver allowance. There is no daily minimum and no return-journey charge.' },
          { q: 'Can I add stops on a one-way trip?', a: 'Yes — add stops when you book and choose how long to halt at each. The fare follows the total road distance.' },
          { q: 'Is a Tempo Traveller available one way?', a: 'Tempo Travellers are available for round trips and local packages only.' },
          COMMON_FAQ.night, COMMON_FAQ.notice,
        ],
      };

    case 'round-trip-cabs-bangalore':
      return {
        eyebrow: 'Return trips · lower per-km',
        h1: 'Round trip cabs from Bangalore',
        lede: 'The car and chauffeur stay with you for the whole trip — sightseeing, stops and the drive home included at a lower per-km rate.',
        facts: [['Sedan', `₹${sedanRt?.price_per_km}/km`], ['Minimum', `${P.minKmPerDayRoundTrip} km per day`], ['Advance', `${P.advancePercentRoundTrip}% to confirm`]],
        primary: { to: '/?type=outstation&trip=two-way#book', label: 'Book a round trip' },
        sections: (
          <>
            <Section id="rt-how" eyebrow="How billing works" title="Clear round-trip billing">
              <Bullets items={[
                `Billed on the greater of the actual road distance or ${P.minKmPerDayRoundTrip} km per day of the trip.`,
                'One driver allowance (bata) for each day; the chauffeur stays with you throughout.',
                `Confirm with a ${P.advancePercentRoundTrip}% advance online; pay the balance during the trip.`,
                `Full refund of the advance if you cancel ${P.freeCancellationHours}+ hours before pickup.`,
                'Tolls, parking and interstate permits at actuals — never marked up.',
              ]} />
            </Section>
            <Section id="rt-routes" eyebrow="Examples" title="Round trip fares: leave in the morning, back next day" note="Sedan, leaving 7 AM and returning the next day." alt>
              <RouteFareList dests={nearDests} heading="Round-trip cab fares from Bangalore" note="Sedan, round trip" fareFor={(d) => roundTripNextDay(sedanRt, d.km)} />
            </Section>
            <Section id="rt-rates" eyebrow="Rates" title="Round-trip rates by car">
              <RatesTable cars={f.out} caption="Round-trip per-km rates" cols={[['Round trip', (c) => rateCell(c.price_per_km)], ['Min km / day', () => `${P.minKmPerDayRoundTrip} km`], ['Driver / day', (c) => formatINR(c.driver_bata || 300)]]} />
            </Section>
          </>
        ),
        faq: [
          { q: 'Why is there a 300 km daily minimum?', a: `A round-trip car is reserved for you all day. On days you drive less than ${P.minKmPerDayRoundTrip} km, the minimum applies; on longer days you pay the actual distance.` },
          COMMON_FAQ.included, COMMON_FAQ.night, COMMON_FAQ.cancel, COMMON_FAQ.notice,
        ],
      };

    case 'local-taxi-bangalore':
      return {
        eyebrow: P.localPackage,
        h1: 'Local taxi in Bangalore with driver',
        lede: `Hire a car and chauffeur by the day — ${P.localPackage.toLowerCase()} for meetings, shopping, hospital visits, family functions or a city tour.`,
        facts: [['Package', P.localPackage], ['From', formatINR(minLocal)], ['Pickup', 'Anywhere in Bengaluru']],
        primary: { to: '/?type=local#book', label: 'Book a local cab' },
        sections: (
          <>
            <Section id="local-rates" eyebrow="Fares" title={`${P.localPackage} package fares`} note="Fixed package price per car.">
              {localRates(f.local)}
            </Section>
            <Section id="local-areas" eyebrow="Pickup anywhere" title="Local cabs across Bengaluru" alt>
              <AreaLinks />
              <p><Link className="link-arrow" to="/areas">All areas we serve →</Link></p>
            </Section>
          </>
        ),
        faq: [
          { q: `What does the ${P.localPackage} package include?`, a: `The car and chauffeur for up to 8 hours and 80 km within Bengaluru, at the fixed package fare for that car.` },
          COMMON_FAQ.night, COMMON_FAQ.notice,
        ],
      };

    case 'tempo-traveller-rental-bangalore':
      return {
        eyebrow: '12 seats · AC & non-AC',
        h1: 'Tempo Traveller rental in Bangalore',
        lede: 'A 12-seater Tempo Traveller with driver for family trips, pilgrimages, team outings and weddings — outstation round trips or a day in the city.',
        facts: [tempos[0] && ['Round trip', `from ₹${Math.min(...tempos.map((c) => c.price_per_km))}/km`], tempoLocal[0] && [P.localPackage, `from ${formatINR(Math.min(...tempoLocal.map((c) => c.base_fare)))}`], ['Seats', '12']],
        primary: { to: '/?type=outstation&trip=two-way#book', label: 'Book a Tempo Traveller' },
        sections: (
          <>
            <Section id="tt-rates" eyebrow="Rates" title="Tempo Traveller fares">
              {tempos.length > 0 && <RatesTable cars={tempos} caption="Tempo Traveller outstation rates" cols={[['Round trip', (c) => rateCell(c.price_per_km)], ['Driver / day', (c) => formatINR(c.driver_bata || 300)]]} />}
              {tempoLocal.length > 0 && <div className="dtable-gap">{localRates(tempoLocal)}</div>}
            </Section>
            {tempos[0] && (
              <Section id="tt-routes" eyebrow="Examples" title="Tempo Traveller trips from Bangalore" note="Round trip, leaving 7 AM and back the next day." alt>
                <RouteFareList dests={nearDests.slice(0, 20)} heading="Tempo Traveller round-trip fares" note="Tempo Traveller, round trip" fareFor={(d) => roundTripNextDay(tempos[0], d.km)} />
              </Section>
            )}
            <Section id="tt-plans" eyebrow="Group trip plans" title="Popular Tempo Traveller trips from Bangalore">
              <ul className="areas-list">
                {TEMPO_ROUTES.map((t) => {
                  const d = dests.find((x) => x.slug === t.slug);
                  return d ? <li key={t.slug}><Link to={tempoRoutePath(t.slug)}>Tempo Traveller to {bothNames(d)}</Link></li> : null;
                })}
              </ul>
              <p><Link className="link-arrow" to="/guides/tempo-traveller-vs-innova-crysta">Tempo Traveller vs Innova Crysta →</Link></p>
            </Section>
          </>
        ),
        faq: [
          { q: 'Can I book a Tempo Traveller one way?', a: 'Tempo Travellers are available for round trips and local packages.' },
          { q: 'How many people fit in a Tempo Traveller?', a: '12 passengers plus the driver.' },
          COMMON_FAQ.included, COMMON_FAQ.cancel, COMMON_FAQ.notice,
        ],
      };

    case 'innova-crysta-rental-bangalore':
      return {
        eyebrow: '7 seats · AC & non-AC',
        h1: 'Innova Crysta for rent in Bangalore',
        lede: 'Toyota Innova Crysta with an experienced chauffeur — room for seven and their luggage on airport runs, outstation trips and full days in the city.',
        facts: [crystas[0] && ['One way', `from ₹${Math.min(...crystas.map((c) => c.price_per_km_one_way || Infinity))}/km`], crystas[0] && ['Round trip', `from ₹${Math.min(...crystas.map((c) => c.price_per_km))}/km`], crystaLocal[0] && [P.localPackage, `from ${formatINR(Math.min(...crystaLocal.map((c) => c.base_fare)))}`]],
        primary: { to: '/?type=outstation&trip=one-way#book', label: 'Book an Innova Crysta' },
        sections: (
          <>
            <Section id="cr-rates" eyebrow="Rates" title="Innova Crysta fares">
              {crystas.length > 0 && <RatesTable cars={crystas} caption="Innova Crysta outstation rates" cols={[['One way', (c) => rateCell(c.price_per_km_one_way)], ['Round trip', (c) => rateCell(c.price_per_km)], ['Driver / day', (c) => formatINR(c.driver_bata || 300)]]} />}
              {crystaLocal.length > 0 && <div className="dtable-gap">{localRates(crystaLocal)}</div>}
            </Section>
            {crystas[0] && (
              <Section id="cr-routes" eyebrow="Examples" title="Innova Crysta one-way fares from Bangalore" alt>
                <RouteFareList dests={dests.slice(0, 20)} heading="Innova Crysta one-way fares" note="Innova Crysta, one way" fareFor={(d) => oneWayFare([...crystas].sort((a, b) => a.price_per_km_one_way - b.price_per_km_one_way)[0], d.km)} />
              </Section>
            )}
          </>
        ),
        faq: [COMMON_FAQ.included, COMMON_FAQ.night, COMMON_FAQ.cancel, COMMON_FAQ.notice],
      };

    case 'corporate-cab-service-bangalore':
      return {
        eyebrow: 'Business travel',
        h1: 'Corporate cab service in Bangalore',
        lede: 'One desk for your company’s cab needs — airport transfers for visiting clients, team offsites, outstation travel and cars with drivers for the day.',
        facts: [['Desk', '24×7'], ['Fleet', 'Sedan to Tempo Traveller'], ['Pricing', 'Per-km, shown upfront']],
        primary: { to: '/contact?type=corporate', label: 'Request a corporate quote' },
        sections: (
          <>
            <Section id="corp-what" eyebrow="What we cover" title="Cabs for every business trip">
              <Bullets items={[
                'Airport pickups and drops for employees and visiting clients',
                `Local cars with chauffeurs — ${P.localPackage.toLowerCase()}`,
                'Outstation travel for site visits, plants and offsites, one way or round trip',
                'Tempo Travellers for team outings and events',
                'The same all-in per-km rates as our published tariff',
              ]} />
            </Section>
            <Section id="corp-rates" eyebrow="Published rates" title="Outstation rates by car" alt>{outstationRates}</Section>
          </>
        ),
        faq: [
          { q: 'How do I set up a corporate account?', a: 'Send the enquiry form with your company details and typical travel, or call the desk. We come back with a quote.' },
          COMMON_FAQ.included, COMMON_FAQ.notice,
        ],
      };

    case 'wedding-car-rental-bangalore':
      return {
        eyebrow: 'Weddings & functions',
        h1: 'Wedding car rental in Bangalore',
        lede: 'Cars and Tempo Travellers with chauffeurs for the wedding day — guest pickups from the airport and hotels, venue shuttles and family travel.',
        facts: [['Fleet', 'Sedan to 12-seat Tempo'], ['Local package', P.localPackage], ['From', formatINR(minLocal)]],
        primary: { to: '/contact?type=wedding', label: 'Request a wedding fleet quote' },
        sections: (
          <>
            <Section id="wed-rates" eyebrow="Day rates" title={`Wedding-day cars: ${P.localPackage}`} note="Per car. For several cars over several days, request a fleet quote.">
              {localRates(f.local)}
            </Section>
            <Section id="wed-what" eyebrow="How families use us" title="Guest transport, sorted" alt>
              <Bullets items={[
                'Airport pickups for guests flying in to Kempegowda International',
                'Hotel-to-venue shuttles in Tempo Travellers',
                'Cars with chauffeurs for the family on the wedding day',
                'Outstation trips for destination weddings across South India',
              ]} />
            </Section>
          </>
        ),
        faq: [
          { q: 'Can you supply several cars for a wedding?', a: 'Yes — tell us the dates, number of guests and cars needed in the enquiry form and we send a fleet quote.' },
          COMMON_FAQ.night, COMMON_FAQ.notice,
        ],
      };

    case 'taxi-rate-per-km-bangalore': {
      const rtOf = (key) => f.rt.find((c) => c.key === key)?.car;
      const examples = [['mysuru', 1], ['nandi-hills', 1], ['coorg', 2], ['tirupati', 2], ['ooty', 3]]
        .map(([slug, days]) => ({ d: getDestination(slug), days }))
        .filter((x) => x.d);
      return {
        eyebrow: 'Per-km rates · every car',
        h1: 'Taxi rate per km in Bangalore',
        lede: 'What a cab costs per kilometre in Bangalore for every car we run: the round-trip outstation rate, the driver allowance, the daily minimum and the 8 hours / 80 km local package. Work out a fare before you call.',
        facts: [['Sedan', rateCell(rtOf('sedan')?.price_per_km)], ['SUV', rateCell(rtOf('suv')?.price_per_km)], ['Minimum', `${P.minKmPerDayRoundTrip} km per day`]],
        primary: { to: '/?type=outstation&trip=two-way#book', label: 'See the fare for your trip' },
        sections: (
          <>
            <Section id="km-rates" eyebrow="Rates" title="Per-km rates by car" note="Outstation round trips from Bangalore. The car and driver stay with you for the whole trip.">
              <RatesTable cars={f.out.filter((c) => c.price_per_km > 0)} caption="Taxi rate per km in Bangalore, round trip" cols={[
                ['Per km', (c) => rateCell(c.price_per_km)],
                ['Min km / day', () => `${P.minKmPerDayRoundTrip} km`],
                ['Driver / day', (c) => formatINR(c.driver_bata || 300)],
              ]} />
              <p className="muted area-copy">Sedans are the Swift Dzire and Toyota Etios; SUVs are the Ertiga, Kia Carens and Innova. For one-way drops the desk confirms the fare for your route on WhatsApp before you book.</p>
              <p className="area-copy"><Link to="/sedan-taxi-rate-per-km-bangalore">Dzire and Etios per km rate</Link> · <Link to="/ertiga-taxi-rate-per-km-bangalore">Ertiga and 7 seater per km rate</Link> · <Link to="/innova-crysta-rental-bangalore">Innova Crysta</Link> · <Link to="/tempo-traveller-rental-bangalore">Tempo Traveller</Link></p>
            </Section>
            <Section id="km-how" eyebrow="How it adds up" title="How a per-km fare is worked out" alt>
              <Bullets items={[
                `Distance: the road distance for the whole trip (there and back) at the car’s per-km rate, or ${P.minKmPerDayRoundTrip} km for each day of the trip if that is more.`,
                'Driver allowance (bata): a fixed amount for each day the driver is with you.',
                `Night duty: the driver’s duty hours are ${P.dutyHours.start} AM to ${P.dutyHours.end - 12} PM. A pickup or drop outside them adds one more day of allowance.`,
                'Tolls, parking and interstate permits: paid at actuals, exactly what is paid on the road.',
                `Travelling with a pet: a flat ${formatINR(P.petFee)} per booking.`,
              ]} />
            </Section>
            <Section id="km-examples" eyebrow="Examples" title="What a round trip costs" note="Sedan, leaving 7 AM. Tolls, parking and permits extra.">
              <DataTable
                caption="Example round-trip sedan fares from Bangalore"
                columns={['Trip', 'Distance', 'Plan', 'Sedan fare']}
                rows={examples.map(({ d, days }) => ({
                  key: d.slug,
                  numeric: [3],
                  cells: [<Link key="l" to={destPath(d)}>Bangalore to {searchName(d)}</Link>, `${d.km} km`, RT_LABEL[days - 1], formatINR(roundTripDays(rtOf('sedan'), d.km, days))],
                }))}
              />
            </Section>
            <Section id="km-local" eyebrow="Per day in the city" title={`Cab per day charges in Bangalore (${P.localPackage})`} note="A car and driver for the day inside Bengaluru, at a fixed package price." alt>
              {localRates(f.local)}
              <p><Link className="link-arrow" to="/local-taxi-bangalore">Local taxi with driver →</Link></p>
            </Section>
            <Section id="km-airport" eyebrow="Airport" title="Airport taxi fares are fixed, not metered">
              <p className="area-copy">Trips to and from Kempegowda International Airport are charged as one fixed fare per car, shown before you book, whatever the traffic. See <Link to="/airport">airport taxi fares</Link> or the drive time from your area in the <Link to="/guides/bangalore-airport-taxi-fare">airport fare guide</Link>.</p>
              <p><Link className="link-arrow" to="/tariff">Every rate on one page →</Link></p>
            </Section>
          </>
        ),
        faq: [
          { q: 'What is the taxi rate per km in Bangalore for a sedan?', a: `${rateCell(rtOf('sedan')?.price_per_km)} for a Swift Dzire or Toyota Etios on an outstation round trip, plus ${formatINR(rtOf('sedan')?.driver_bata || 300)} driver allowance per day. Tolls, parking and permits are extra at actuals.` },
          { q: 'What is the Ertiga or Innova per km rate?', a: `SUVs (Ertiga, Kia Carens, Innova) start at ${rateCell(rtOf('suv')?.price_per_km)} on round trips and the Innova Crysta at ${rateCell(rtOf('crysta')?.price_per_km)}, each with a daily driver allowance.` },
          { q: 'What is the 7 seater cab price per km?', a: `The Ertiga and Kia Carens (6 seats) and Innova (7 seats) start at ${rateCell(rtOf('suv')?.price_per_km)}, and the Innova Crysta at ${rateCell(rtOf('crysta')?.price_per_km)}, on round trips. The driver is included in every booking.` },
          { q: 'What is the Tempo Traveller rate per km?', a: `A 12-seater Tempo Traveller starts at ${rateCell(rtOf('tempo')?.price_per_km)} on round trips, with a daily driver allowance.` },
          { q: 'Is there a minimum distance?', a: `Yes, ${P.minKmPerDayRoundTrip} km for each day of a round trip. If you drive less, the minimum is charged; if you drive more, you pay the actual distance.` },
          { q: 'How much does a cab cost per day in Bangalore?', a: `Inside the city, the ${P.localPackage} package starts at ${formatINR(minLocal)} for a sedan, at a fixed price per car.` },
          COMMON_FAQ.night, COMMON_FAQ.notice,
        ],
      };
    }

    case 'sedan-taxi-rate-per-km-bangalore':
    case 'ertiga-taxi-rate-per-km-bangalore': {
      const sedan = slug.startsWith('sedan');
      const cls = sedan ? 'sedan' : 'suv';
      const short = sedan ? 'sedan' : '6–7 seater';
      const cars = f.out.filter((c) => vehicleClass(c.name) === cls && c.price_per_km > 0);
      const local = f.local.filter((c) => vehicleClass(c.name) === cls);
      const best = f.rt.find((c) => c.key === cls)?.car;
      const rate = best?.price_per_km;
      const bata = best?.driver_bata || 300;
      const seats = Math.max(...cars.map((c) => c.seats || 0)) || (sedan ? 4 : 6);
      const minLocalCls = Math.min(...local.map((c) => c.base_fare || Infinity));
      const other = f.rt.find((c) => c.key === (sedan ? 'suv' : 'sedan'))?.car;
      const examples = [['mysuru', 1], ['nandi-hills', 1], ['coorg', 2], ['tirupati', 2], ['ooty', 3]]
        .map(([s2, days]) => ({ d: getDestination(s2), days }))
        .filter((x) => x.d);
      return {
        eyebrow: `${short} · per-km rate`,
        h1: sedan ? 'Swift Dzire & Etios taxi rate per km in Bangalore' : 'Ertiga & 7 seater taxi rate per km in Bangalore',
        lede: `${sedan ? 'A Swift Dzire or Toyota Etios' : 'An Ertiga, Kia Carens or Innova'} with a driver costs ${rateCell(rate)} on an outstation round trip from Bangalore, plus ${formatINR(bata)} driver allowance per day. `
          + `${sedan ? 'It seats 4 and suits couples, small families and airport runs.' : `It seats up to ${seats}, so a family of five or six fits in one car.`} The driver is always included.`,
        facts: [['Per km', rateCell(rate)], ['Seats', `${seats} + driver`], ['Minimum', `${P.minKmPerDayRoundTrip} km per day`]],
        primary: { to: '/?type=outstation&trip=two-way#book', label: 'See the fare for your trip' },
        sections: (
          <>
            <Section id="car-rates" eyebrow="Rates" title={`${sedan ? 'Dzire and Etios' : 'Ertiga, Carens and Innova'} rates per km`} note="Outstation round trips from Bangalore. The car and driver stay with you for the whole trip.">
              <RatesTable cars={cars} caption={`${short} taxi rate per km in Bangalore, round trip`} cols={[
                ['Per km', (c) => rateCell(c.price_per_km)],
                ['Min km / day', () => `${P.minKmPerDayRoundTrip} km`],
                ['Driver / day', (c) => formatINR(c.driver_bata || 300)],
              ]} />
              {other && <p className="muted area-copy">{sedan ? `Need more seats? SUVs start at ${rateCell(other.price_per_km)}.` : `Only 4 of you? A sedan is cheaper at ${rateCell(other.price_per_km)}.`} <Link to={sedan ? '/ertiga-taxi-rate-per-km-bangalore' : '/sedan-taxi-rate-per-km-bangalore'}>{sedan ? 'Ertiga and 7 seater rates' : 'Dzire and Etios rates'}</Link> · <Link to="/taxi-rate-per-km-bangalore">every car</Link></p>}
            </Section>
            <Section id="car-examples" eyebrow="Examples" title={`What a round trip costs in a ${short}`} note="Leaving 7 AM. Tolls, parking and permits extra." alt>
              <DataTable
                caption={`Example round-trip ${short} fares from Bangalore`}
                columns={['Trip', 'Distance', 'Plan', 'Fare']}
                rows={examples.map(({ d, days }) => ({
                  key: d.slug,
                  numeric: [3],
                  cells: [<Link key="l" to={destPath(d)}>Bangalore to {searchName(d)}</Link>, `${d.km} km`, RT_LABEL[days - 1], formatINR(roundTripDays(best, d.km, days))],
                }))}
              />
            </Section>
            {local.length > 0 && (
              <Section id="car-local" eyebrow="Per day in the city" title={`${sedan ? 'Sedan' : 'Ertiga and Innova'} hire for a day in Bangalore (${P.localPackage})`} note="A car and driver for the day inside Bengaluru, at a fixed package price.">
                {localRates(local)}
                <p><Link className="link-arrow" to="/local-taxi-bangalore">Local taxi with driver →</Link></p>
              </Section>
            )}
            <Section id="car-how" eyebrow="How it adds up" title="How the fare is worked out" alt>
              <Bullets items={[
                `Distance: the road distance there and back at ${rateCell(rate)}, or ${P.minKmPerDayRoundTrip} km for each day if that is more.`,
                `Driver allowance (bata): ${formatINR(bata)} for each day the driver is with you.`,
                `Night duty: a pickup or drop outside ${P.dutyHours.start} AM to ${P.dutyHours.end - 12} PM adds one more day of allowance.`,
                'Tolls, parking and interstate permits: paid at actuals.',
                'Airport runs are a fixed fare per car, not per km.',
              ]} />
              <p><Link className="link-arrow" to="/airport">Airport taxi fares →</Link></p>
            </Section>
          </>
        ),
        faq: [
          { q: `What is the ${sedan ? 'Swift Dzire and Etios' : 'Ertiga'} per km rate in Bangalore?`, a: `${rateCell(rate)} on an outstation round trip, plus ${formatINR(bata)} driver allowance per day and ${P.minKmPerDayRoundTrip} km minimum per day. Tolls, parking and permits are extra at actuals.` },
          { q: `Does the ${short} taxi include the driver?`, a: 'Yes. Every Taxi House car comes with a driver; the per-km rate covers the car, and the driver allowance is shown as its own line.' },
          { q: `How many people fit in a ${short}?`, a: sedan ? '4 passengers plus the driver. For 5 or more, or a lot of luggage, an SUV is the better choice.' : `Up to ${seats} passengers plus the driver. For 8 to 12 people, a Tempo Traveller works out cheaper per person.` },
          ...(Number.isFinite(minLocalCls) ? [{ q: `What does a ${short} cost for a day in Bangalore?`, a: `The ${P.localPackage} local package starts at ${formatINR(minLocalCls)}, a fixed price with the driver.` }] : []),
          COMMON_FAQ.night, COMMON_FAQ.notice,
        ],
      };
    }

    case 'pet-friendly-taxi-bangalore': {
      const petDests = ['coorg', 'chikkamagaluru', 'sakleshpur', 'wayanad', 'ooty', 'kabini', 'mysuru', 'nandi-hills']
        .map((x) => dests.find((d) => d.slug === x)).filter(Boolean);
      return {
        eyebrow: 'Dogs & cats welcome',
        h1: 'Pet friendly taxi in Bangalore',
        lede: `Take your dog or cat along — to the vet, to the airport for a pet relocation flight, or on a weekend in Coorg. One flat pet fee of ${formatINR(P.petFee)} per trip, any car, 24×7.`,
        facts: [['Pet fee', `${formatINR(P.petFee)} flat`], ['Cars', 'Sedan to Innova Crysta'], ['Trips', 'Local, airport, outstation']],
        primary: { to: '/?type=outstation&trip=one-way#book', label: 'Book a pet-friendly cab' },
        sections: (
          <>
            <Section id="pet-how" eyebrow="How it works" title="Booking a cab with your pet">
              <Bullets items={[
                'Tick “travelling with a pet” when you book, or tell the desk on call or WhatsApp.',
                'Tell us the species, size and breed so we send the right car — big dogs travel more comfortably in an SUV or Innova Crysta.',
                `One flat fee of ${formatINR(P.petFee)} per booking, added to the fare shown before you book.`,
                'Bring a blanket or seat cover, a leash or carrier, and water; on long drives the driver stops every 2–3 hours for a walk.',
              ]} />
            </Section>
            <Section id="pet-car" eyebrow="Which car" title="Choosing the right car for your pet" alt>
              <Bullets items={[
                'Cats and small dogs in a carrier: a sedan is fine.',
                'Medium and large dogs: an SUV (Ertiga or Carens) gives them the third row or the boot space.',
                'Several pets, or a family of 5–7 plus a dog: an Innova Crysta.',
                'Pet relocation to the airport: allow extra time — airlines need pets checked in early.',
              ]} />
            </Section>
            <Section id="pet-trips" eyebrow="Pet-friendly getaways" title="Weekend trips with your dog" note={`Sedan, one way, including the ${formatINR(P.petFee)} pet fee. Many homestays in these places welcome pets — check when you book your stay.`}>
              <RouteFareList dests={petDests} heading="Pet-friendly trips from Bangalore" note="Sedan + pet, one way" fareFor={(d) => (oneWayFare(sedanOw, d.km) || 0) + P.petFee} />
            </Section>
          </>
        ),
        faq: [
          { q: 'How much extra is it to travel with a pet?', a: `A flat ${formatINR(P.petFee)} per booking, whatever the distance. It is added to the fare shown before you book.` },
          { q: 'Do you take large dogs?', a: 'Yes. Tell us the breed and size when you book and we send an SUV or Innova Crysta with enough room.' },
          { q: 'Can you take my pet to the airport for a relocation flight?', a: 'Yes — book an airport cab with the pet option. Airlines need pets checked in well before departure, so plan to leave earlier than usual.' },
          { q: 'Can my pet travel without me?', a: 'No. A family member or handler needs to travel with the pet.' },
          COMMON_FAQ.notice,
        ],
      };
    }

    case 'sightseeing-cab-bangalore':
      return {
        eyebrow: `City tour · ${P.localPackage}`,
        h1: 'Bangalore sightseeing cab with driver',
        lede: `See Bangalore in a day with a car and a local driver: palaces, gardens, temples and markets, at your own pace. ${P.localPackage} package from ${formatINR(minLocal)}.`,
        facts: [['Package', P.localPackage], ['From', formatINR(minLocal)], ['Pickup', 'Hotel, home or station']],
        primary: { to: '/?type=local#book', label: 'Book a city tour cab' },
        sections: (
          <>
            <Section id="tour-plan" eyebrow="One-day plan" title="A day of Bangalore sightseeing" note="Our drivers' usual order — it follows the roads and avoids doubling back. Change it as you like.">
              <Bullets items={[
                'Morning: Lalbagh Botanical Garden and its glasshouse, then the Bull Temple and Dodda Ganapathi in Basavanagudi.',
                'Late morning: Tipu Sultan’s Summer Palace and the Bangalore Fort gate near KR Market.',
                'Lunch: a South Indian meal in Basavanagudi, Malleswaram or around MG Road.',
                'Afternoon: Vidhana Soudha (from outside), Cubbon Park, the Visvesvaraya Industrial & Technological Museum.',
                'Late afternoon: Bangalore Palace in Vasanth Nagar.',
                'Evening: ISKCON temple in Rajajinagar, then shopping on Commercial Street or Brigade Road.',
              ]} />
              <p className="muted area-copy">Opening days and hours vary by monument and some close one day a week — your driver will adjust the order on the day.</p>
            </Section>
            <Section id="tour-rates" eyebrow="Fares" title={`${P.localPackage} city tour fares`} note="Fixed package price per car; parking and entry tickets at actuals." alt>
              {localRates(f.local)}
            </Section>
            <Section id="tour-beyond" eyebrow="Beyond the city" title="Day trips from Bangalore">
              <Bullets items={[
                'Nandi Hills for sunrise — about 70 km north; leave by 4:30–5 AM.',
                'Mysore in one day on the expressway — palace, Chamundi Hills and Brindavan Gardens.',
                'Shivanasamudra falls, Lepakshi or Ramanagara — all within 150 km.',
              ]} />
              <p><Link className="link-arrow" to="/guides/places-near-bangalore-within-150-km">Places near Bangalore within 150 km →</Link> · <Link className="link-arrow" to="/guides/bangalore-to-mysore-day-trip">Mysore one-day trip →</Link></p>
            </Section>
          </>
        ),
        faq: [
          { q: `What does the ${P.localPackage} sightseeing package include?`, a: `The car and driver for up to 8 hours and 80 km within Bengaluru at the fixed package fare. Entry tickets and parking are paid at actuals.` },
          { q: 'Can the driver suggest places?', a: 'Yes — our drivers are local and know the usual order that avoids traffic and doubling back.' },
          { q: 'Can you pick us up from a hotel or the railway station?', a: 'Yes, from any hotel, home or station in Bengaluru, including Majestic, Yeshwanthpur and KR Puram stations.' },
          COMMON_FAQ.night, COMMON_FAQ.notice,
        ],
      };

    default:
      return null;
  }
}

export default function ServicePage({ service: s }) {
  const fleet = useFleet();
  const c = content(s.slug, fleet);
  const crumbs = [['Home', '/'], [c.h1, s.path]];
  const waText = `Hi Taxi House, I’d like to enquire about ${c.h1.toLowerCase()}.`;
  return (
    <>
      <Seo title={s.title} description={s.description} path={s.path} />
      <JsonLd data={ldGraph(
        breadcrumbLd(crumbs),
        { '@type': 'Service', serviceType: c.h1, url: `${BUSINESS.url}${s.path}`, provider: { '@id': `${BUSINESS.url}/#business` }, areaServed: { '@type': 'City', name: 'Bengaluru' } },
        faqLd(c.faq),
      )} />
      <SiteHeader tone="white" />
      <main id="main">
        <PageHero crumbs={crumbs} eyebrow={c.eyebrow} title={c.h1} lede={c.lede}>
          <Facts items={c.facts} />
          <HeroActions primary={c.primary} waText={waText} />
        </PageHero>
        {c.sections}
        <section className="section" aria-labelledby="faq-title">
          <FaqSection title="Straight answers" faq={c.faq} />
          <CtaBand title="Talk to the desk" waText={waText} />
        </section>
      </main>
      <SiteFooter />
      <ActionBar />
    </>
  );
}

