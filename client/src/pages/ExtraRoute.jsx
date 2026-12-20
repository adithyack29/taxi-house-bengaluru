import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NotFound from './NotFound';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';
import ActionBar from '../components/site/ActionBar';
import Seo from '../components/site/Seo';
import {
  CtaBand, DataTable, Facts, FaqSection, HeroActions, JsonLd, PageHero,
} from '../components/landing/Blocks';
import { useCars } from '../hooks/useCars';
import { BUSINESS } from '../data/business';
import { airportAreaPath } from '../data/airport-areas';
import { tempoRoutePath } from '../data/tempo-routes';
import {
  POLICIES, airportFare, formatINR, minOf, vehicleClass, CLASS_META,
} from '../lib/fares';
import { AIRPORT, areaPath, bookLinks, ZONES } from '../lib/areas';
import {
  bothNames, breadcrumbLd, classLeaders, destBookLinks, destPath, faqLd, ldGraph, outstationCars,
  roundTripDays, RT_LABEL, searchName,
} from '../lib/landing';
import {
  airportAreaFromPath, airportAreaMeta, airportAreas, fmtRange, tempoCars, tempoMeta, tempoRouteFromPath, tempoRoutes,
} from '../lib/extra-pages';

const P = POLICIES;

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

/* ================================================================ airport ⇄ area */
const AIR_PEAK = (h) => (h >= 7 && h < 11) || (h >= 17 && h < 21);
const AIR_NIGHT = (h) => h < 6 || h >= 22;
/** Drive minutes for a departure hour, using the area's off-peak / peak ranges (upper bound, to be safe). */
function driveAt(e, h) {
  if (AIR_NIGHT(h)) return e.off[1];
  if (AIR_PEAK(h)) return e.peak[1];
  return Math.round((e.off[1] + e.peak[1]) / 2);
}
const fmtClock = (mins) => {
  const m = ((mins % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
/** Latest sensible departure: reach the terminal `buffer` minutes before the flight, rounded down to 15 min. */
function leaveBy(e, flightMin, buffer) {
  let leave = flightMin - buffer - e.off[1];
  for (let i = 0; i < 3; i += 1) {
    const h = Math.floor((((leave % 1440) + 1440) % 1440) / 60);
    leave = flightMin - buffer - driveAt(e, h);
  }
  return Math.floor(leave / 15) * 15;
}
const FLIGHTS = [6 * 60, 9 * 60, 12 * 60, 15 * 60, 18 * 60, 21 * 60, 23 * 60 + 30];

function AirportAreaPage({ entry: e }) {
  const a = e.area;
  const meta = airportAreaMeta(e);
  const links = bookLinks(a);
  const zone = ZONES.find((z) => z.key === a.zone);
  const { cars: airportCars } = useCars('airport', { fallbackFirst: true });
  const leaders = useMemo(() => {
    const byClass = {};
    airportCars.forEach((c) => {
      const k = vehicleClass(c.name);
      if (!byClass[k] || airportFare(c) < airportFare(byClass[k])) byClass[k] = c;
    });
    return Object.entries(byClass)
      .filter(([k]) => CLASS_META[k])
      .sort(([x], [y]) => CLASS_META[x].order - CLASS_META[y].order)
      .map(([k, c]) => ({ key: k, label: CLASS_META[k].label, car: c }));
  }, [airportCars]);
  const sedanFrom = minOf(airportCars.filter((c) => vehicleClass(c.name) === 'sedan'), airportFare) || minOf(airportCars, airportFare);
  const others = airportAreas().filter((x) => x.slug !== e.slug)
    .map((x) => ({ x, d: Math.hypot(x.area.lat - a.lat, x.area.lng - a.lng) }))
    .sort((p, q) => p.d - q.d).slice(0, 6).map((o) => o.x);
  const crumbs = [['Home', '/'], ['Airport taxi', '/airport'], [`${a.name} to airport`, meta.path]];
  const waText = `Hi Taxi House, I need an airport cab from ${a.name}.`;

  const faq = [
    { q: `How far is Bangalore airport from ${a.name}?`, a: `${AIRPORT.name} is about ${a.airport.km} km from ${a.name} by road. The usual route: ${e.via}` },
    { q: `How long does ${a.name} to the airport take?`, a: `About ${fmtRange(e.off)} late at night and early in the morning, and ${fmtRange(e.peak)} in weekday peak hours (7–11 AM, 5–9 PM).` },
    {
      q: `How much is a taxi from ${a.name} to Bangalore airport?`,
      a: sedanFrom
        ? `A fixed fare per car, from ${formatINR(sedanFrom)} for a sedan — the same in both directions. Tolls and airport parking are paid at actuals.`
        : 'A fixed fare per car, shown before you book and the same in both directions. Tolls and airport parking are paid at actuals.',
    },
    { q: `Do you pick up from ${a.name} at night?`, a: `Yes, 24×7. Pickups or drops between ${P.dutyHours.end - 12} PM and ${P.dutyHours.start} AM add one day of driver allowance, shown in your fare before you book.` },
    { q: 'Can I book an airport cab for today?', a: `Online booking needs ${P.advanceBookingHours} hours’ notice. For today, call or WhatsApp ${BUSINESS.phoneDisplay} — the desk is open 24×7.` },
    { q: `Can you pick me up at the airport and drop me in ${a.name}?`, a: `Yes. Book “Airport → ${a.name}”, share your flight number and terminal, and the chauffeur’s details reach you on WhatsApp before pickup.` },
  ];

  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} />
      <JsonLd data={ldGraph(
        breadcrumbLd(crumbs),
        {
          '@type': 'TaxiService',
          name: `${a.name} to Bangalore Airport taxi`,
          url: `${BUSINESS.url}${meta.path}`,
          provider: { '@id': `${BUSINESS.url}/#business` },
          areaServed: [
            { '@type': 'Place', name: `${a.name}, Bengaluru`, geo: { '@type': 'GeoCoordinates', latitude: +a.lat.toFixed(5), longitude: +a.lng.toFixed(5) } },
            { '@type': 'Airport', name: AIRPORT.name, iataCode: 'BLR' },
          ],
        },
        faqLd(faq),
      )} />
      <SiteHeader tone="white" />
      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow={`${zone?.label || 'Bengaluru'} · KIA airport · 24×7`}
          title={`Bangalore Airport Taxi from ${a.name}`}
          lede={e.note}
        >
          <Facts items={[
            ['To KIA airport', <><span className="num">{a.airport.km} km</span> by road</>],
            ['Late night', fmtRange(e.off)],
            ['Weekday peak', fmtRange(e.peak)],
            sedanFrom && ['Sedan, fixed fare', <>from <span className="num">{formatINR(sedanFrom)}</span></>],
          ]} />
          <HeroActions primary={{ to: links.toAirport, label: `${a.name} → Airport` }} secondary={{ to: links.fromAirport, label: `Airport → ${a.name}` }} waText={waText} />
        </PageHero>

        <Section id="fare-title" eyebrow="Fixed fare" title={`${a.name} to Bangalore airport taxi fare`} note={`One fixed fare per car, the same to and from the airport. Tolls and airport parking at actuals. Night pickups or drops (${P.dutyHours.end - 12} PM – ${P.dutyHours.start} AM) add one day of driver allowance.`}>
          {leaders.length > 0 ? (
            <DataTable
              caption={`${a.name} to Bangalore airport fixed fares by car`}
              columns={['Car', 'Seats', 'Fixed fare']}
              rows={leaders.map((l) => ({ key: l.key, numeric: [2], cells: [<strong key="n">{l.label}</strong>, l.car.seats, formatINR(airportFare(l.car))] }))}
            />
          ) : (
            <p className="muted area-copy">Enter your pickup in {a.name} and the exact fixed fare for every car — sedan, SUV, Innova Crysta and Tempo Traveller — appears before you book. <Link to="/airport">See all airport fares →</Link></p>
          )}
        </Section>

        <Section id="route-title" eyebrow="Route" title={`How we drive from ${a.name} to KIA`} alt>
          <div className="prose">
            <p>{e.via}</p>
            <p>
              Distance is about {a.airport.km} km. Bengaluru traffic, not distance, decides the time: allow {fmtRange(e.off)} late at night or very early
              in the morning, and {fmtRange(e.peak)} on weekday mornings (7–11 AM) and evenings (5–9 PM). Weekends and public holidays usually fall in between.
            </p>
          </div>
        </Section>

        <Section id="leave-title" eyebrow="Plan your flight" title={`When to leave ${a.name} for your flight`} note="Reaching the terminal about 2 hours before a domestic flight and 3 hours before an international one, with traffic for that time of day.">
          <DataTable
            caption={`Leave-by times from ${a.name} to Bangalore airport`}
            columns={['Flight departs', 'Domestic: leave by', 'International: leave by']}
            rows={FLIGHTS.map((f) => ({ key: f, cells: [fmtClock(f), fmtClock(leaveBy(e, f, 120)), fmtClock(leaveBy(e, f, 180))] }))}
          />
        </Section>

        <Section id="pick-title" eyebrow="Pickup points" title={`Pickups across ${a.name}`} alt>
          <ul className="chips area-chips" aria-label={`Pickup points in ${a.name}`}>
            {e.pickups.map((p) => <li key={p} className="chip">{p}</li>)}
          </ul>
          <p className="muted area-copy">
            We pick up from any home, hotel, office or hospital in {a.name}{a.subs?.length ? `, including ${a.subs.slice(0, 4).join(', ')}` : ''}.
            Share a landmark when you book and your chauffeur’s name, number and car arrive on WhatsApp before pickup.
          </p>
          <p><Link className="link-arrow" to={areaPath(a)}>Taxi service in {a.name}: outstation and local cabs →</Link></p>
        </Section>

        <Section id="near-title" eyebrow="Nearby" title="Airport taxi from nearby areas">
          <ul className="areas-list">
            {others.map((o) => <li key={o.slug}><Link to={airportAreaPath(o.slug)}>{o.area.name} to airport</Link></li>)}
          </ul>
          <p><Link className="link-arrow" to="/airport">All Bangalore airport taxi fares →</Link> · <Link className="link-arrow" to="/guides/bangalore-airport-pickup-guide">Airport pickup guide →</Link></p>
        </Section>

        <section className="section" aria-labelledby="faq-title">
          <FaqSection title={`${a.name} to airport: straight answers`} faq={faq} />
          <CtaBand title={`Flying from ${a.name}?`} waText={waText} />
        </section>
      </main>
      <SiteFooter />
      <ActionBar />
    </>
  );
}

/* ================================================================ tempo traveller × route */
const carLabel = (c) => `${c.name}${c.is_ac === false ? ' (non-AC)' : c.is_ac ? ' (AC)' : ''}`;

function TempoRoutePage({ route: r }) {
  const d = r.dest;
  const name = searchName(d);
  const meta = tempoMeta(r);
  const { cars } = useCars('outstation', { fallbackFirst: true });
  const tts = tempoCars(cars);
  const crysta = classLeaders(outstationCars(cars), 'price_per_km').find((c) => c.key === 'crysta')?.car;
  const permit = d.state !== 'Karnataka';
  const base = tts[0];
  const firstFare = base ? roundTripDays(base, d.km, r.days[0]) : null;
  const others = tempoRoutes().filter((x) => x.slug !== r.slug);
  const crumbs = [['Home', '/'], ['Tempo Traveller rental', '/tempo-traveller-rental-bangalore'], [`Bangalore to ${name}`, meta.path]];
  const waText = `Hi Taxi House, I need a Tempo Traveller from Bangalore to ${name}.`;
  const book = destBookLinks(d).roundTrip;

  const faq = [
    {
      q: `How much is a Tempo Traveller from Bangalore to ${name}?`,
      a: firstFare
        ? `A round trip (${RT_LABEL[r.days[0] - 1].toLowerCase()}) starts at ${formatINR(firstFare)} for a 12-seater, driver allowance included. Longer trips and AC vehicles are in the table above. Tolls, parking${permit ? ' and the interstate permit' : ''} are at actuals.`
        : `Round-trip fares are per km with a ${P.minKmPerDayRoundTrip} km daily minimum; your exact fare is shown before you book.`,
    },
    { q: `How far is ${name} from Bangalore?`, a: `About ${d.km} km by road from central Bengaluru, ${d.km * 2} km for the round trip before any local sightseeing.` },
    { q: 'How many people fit?', a: 'Our Tempo Travellers seat 12 passengers plus the driver, with push-back seats and room for about 8 large bags.' },
    { q: 'Can I book a Tempo Traveller one way?', a: 'Tempo Travellers are available for round trips and local packages only. For one-way drops, see our cars on the route page.' },
    permit && { q: `Is a permit needed for ${d.state}?`, a: `Yes. A Karnataka-registered vehicle needs a ${d.state} entry permit, paid at actuals at the border — never marked up.` },
    { q: 'Can the vehicle stay with us for sightseeing?', a: `Yes. On a round trip the Tempo Traveller and driver stay with you; local sightseeing counts within the ${P.minKmPerDayRoundTrip} km per day allowance.` },
  ].filter(Boolean);

  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} />
      <JsonLd data={ldGraph(
        breadcrumbLd(crumbs),
        {
          '@type': 'Service',
          serviceType: 'Tempo Traveller rental',
          name: `Tempo Traveller from Bangalore to ${name}`,
          url: `${BUSINESS.url}${meta.path}`,
          provider: { '@id': `${BUSINESS.url}/#business` },
          areaServed: [{ '@type': 'City', name: 'Bengaluru' }, { '@type': 'Place', name: `${d.name}, ${d.state}` }],
          ...(firstFare ? { offers: { '@type': 'Offer', price: firstFare, priceCurrency: 'INR', description: `12-seater round trip, ${RT_LABEL[r.days[0] - 1].toLowerCase()}` } } : {}),
        },
        faqLd(faq),
      )} />
      <SiteHeader tone="white" />
      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow={`12 seats · ${d.km} km · ${d.state}`}
          title={`Tempo Traveller from Bangalore to ${bothNames(d)}`}
          lede={`${r.who}. ${d.about}`}
        >
          <Facts items={[
            ['Distance', <><span className="num">{d.km} km</span> one way</>],
            firstFare && ['Round trip', <>from <span className="num">{formatINR(firstFare)}</span></>],
            ['Seats', '12 + driver'],
          ]} />
          <HeroActions primary={{ to: book, label: 'Book a Tempo Traveller' }} secondary={{ to: destPath(d), label: `All cars to ${name}` }} waText={waText} />
        </PageHero>

        {tts.length > 0 && (
          <Section id="tt-fares" eyebrow="Fares" title={`Tempo Traveller Bangalore to ${name} fare`} note={`Round trip leaving 7 AM. Driver allowance included; tolls, parking${permit ? ', interstate permit' : ''} at actuals. ${P.advancePercentRoundTrip}% advance, full refund up to ${P.freeCancellationHours} hours before.`}>
            <DataTable
              caption={`Tempo Traveller round-trip fares from Bangalore to ${name}`}
              columns={['Trip', ...tts.map(carLabel)]}
              rows={r.days.map((n) => ({
                key: n,
                numeric: tts.map((_, i) => i + 1),
                cells: [RT_LABEL[n - 1], ...tts.map((c) => formatINR(roundTripDays(c, d.km, n)))],
              }))}
            />
          </Section>
        )}

        {base && crysta && (
          <Section id="tt-cost" eyebrow="Per head" title="What it costs per person" alt note={`${RT_LABEL[r.days[0] - 1]}, cheapest vehicle of each type. Two Innova Crystas carry up to 14.`}>
            <DataTable
              caption={`Cost per person, Bangalore to ${name}`}
              columns={['Group size', 'One Tempo Traveller', 'Two Innova Crystas']}
              rows={[8, 10, 12].map((n) => {
                const tt = roundTripDays(base, d.km, r.days[0]);
                const two = 2 * roundTripDays(crysta, d.km, r.days[0]);
                return { key: n, numeric: [1, 2], cells: [`${n} people`, `${formatINR(tt / n)} each`, `${formatINR(two / n)} each`] };
              })}
            />
            <p className="muted t-small dtable__note">Not sure which suits your group? Read <Link to="/guides/tempo-traveller-vs-innova-crysta">Tempo Traveller vs Innova Crysta</Link>.</p>
          </Section>
        )}

        <Section id="tt-plan" eyebrow="Group plan" title={`Planning a group trip to ${name}`}>
          <div className="prose">
            <p>{r.plan}</p>
            <h3 className="h3">Tips for groups</h3>
            <ul className="ticks ticks--col">{r.tips.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </Section>

        <Section id="tt-more" eyebrow="More group trips" title="Tempo Traveller to other destinations" alt>
          <ul className="areas-list">
            {others.map((o) => <li key={o.slug}><Link to={tempoRoutePath(o.slug)}>Tempo Traveller to {searchName(o.dest)}</Link></li>)}
          </ul>
          <p><Link className="link-arrow" to="/tempo-traveller-rental-bangalore">Tempo Traveller rental in Bangalore →</Link></p>
        </Section>

        <section className="section" aria-labelledby="faq-title">
          <FaqSection title={`Tempo Traveller to ${name}: straight answers`} faq={faq} />
          <CtaBand title={`Group trip to ${name}?`} waText={waText} />
        </section>
      </main>
      <SiteFooter />
      <ActionBar />
    </>
  );
}

export default function ExtraRoute() {
  const { pathname } = useLocation();
  const air = airportAreaFromPath(pathname);
  if (air) return <AirportAreaPage key={air.slug} entry={air} />;
  const tt = tempoRouteFromPath(pathname);
  if (tt) return <TempoRoutePage key={tt.slug} route={tt} />;
  return <NotFound />;
}
