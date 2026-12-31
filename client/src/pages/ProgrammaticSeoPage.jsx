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
import {
  POLICIES, airportFare, fmtDuration, formatINR, minOf, vehicleClass, CLASS_META,
} from '../lib/fares';
import { AIRPORT, areaPath, bookLinks, ZONES } from '../lib/areas';
import {
  allDestinations, bothNames, breadcrumbLd, classLeaders, destBookLinks, destPath, faqLd,
  ldGraph, nearbyDestinations, oneWayFare, outstationCars, roundTripDays, RT_LABEL, searchName,
} from '../lib/landing';
import { fmtRange } from '../lib/extra-pages';
import {
  allProgrammaticPages, busCarsFromFleet, crystaCars, findProgrammaticPage,
} from '../lib/programmatic-seo';
import { EXIT_CORRIDOR, BUS_ROUTE_SLUGS, INNOVA_ROUTE_SLUGS, AIRPORT_TO_DEST_SLUGS } from '../data/seo/route-configs';
import { BUS_SERVICES, STATE_HUBS, THEME_HUBS, TOUR_PACKAGES, USE_CASE_PAGES, VEHICLE_PAGES } from '../data/seo/bus-and-vehicles';
import { HOSPITALS, TECH_PARKS, TRANSIT_HUBS } from '../data/seo/transit-tech-hospitals';

const P = POLICIES;
const carLabel = (c) => `${c.name}${c.is_ac === false ? ' (non-AC)' : c.is_ac ? ' (AC)' : ''}`;
const rateCell = (v, suffix = '/km') => (v > 0 ? `₹${v}${suffix}` : '—');
const itemListLd = (name, items) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map(([label, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: label,
    url: `${BUSINESS.url}${path}`,
  })),
});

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

function useFleet() {
  const { cars } = useCars(undefined, { fallbackFirst: true });
  return useMemo(() => {
    const out = outstationCars(cars).sort((a, b) => (a.price_per_km || 0) - (b.price_per_km || 0));
    const local = cars.filter((c) => c.available_categories?.includes('local')).sort((a, b) => (a.base_fare || 0) - (b.base_fare || 0));
    const airport = cars.filter((c) => c.available_categories?.includes('outstation') && vehicleClass(c.name) !== 'bus');
    return {
      all: cars,
      out,
      local,
      airport,
      ow: classLeaders(out, 'price_per_km_one_way'),
      rt: classLeaders(out, 'price_per_km'),
    };
  }, [cars]);
}

function Shell({ page, crumbs, ldExtra = [], hero, faq, ctaTitle, waText, children }) {
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <JsonLd data={ldGraph(
        breadcrumbLd(crumbs),
        ...ldExtra,
        ...(faq?.length ? [faqLd(faq)] : []),
      )} />
      <SiteHeader tone="white" />
      <main id="main">
        <PageHero crumbs={crumbs} eyebrow={hero.eyebrow} title={hero.title} lede={hero.lede}>
          {hero.facts && <Facts items={hero.facts} />}
          <HeroActions primary={hero.primary} secondary={hero.secondary} waText={waText} />
        </PageHero>
        {children}
        {faq?.length ? (
          <section className="section" aria-labelledby="faq-title">
            <FaqSection title={hero.faqTitle || 'Straight answers'} faq={faq} />
            <CtaBand title={ctaTitle} waText={waText} />
          </section>
        ) : (
          <section className="section">
            <CtaBand title={ctaTitle} waText={waText} />
          </section>
        )}
      </main>
      <SiteFooter />
      <ActionBar />
    </>
  );
}

/* ================================================================ 1. Bus Service & Hubs */
function BusServiceView({ page }) {
  const s = page.data;
  const f = useFleet();
  const buses = busCarsFromFleet(f.all, s.busFilter);
  const dests = allDestinations();
  const routeDests = BUS_ROUTE_SLUGS.map((sl) => dests.find((d) => d.slug === sl)).filter(Boolean);
  const minRate = buses.length ? Math.min(...buses.map((b) => b.price_per_km)) : null;
  const crumbs = s.slug === 'bus-rental-bangalore'
    ? [['Home', '/'], ['Bus rental', page.path]]
    : [['Home', '/'], ['Bus rental', '/bus-rental-bangalore'], [s.h1, page.path]];
  const waText = `Hi Taxi House, I need a quote for ${s.h1.toLowerCase()}.`;
  const faq = [
    { q: 'What is the bus rental rate per km in Bangalore?', a: minRate ? `Outstation bus rentals start at ₹${minRate}/km for a round trip with a ${P.minKmPerDayRoundTrip} km daily minimum, plus driver allowance and night bata per day.` : 'Outstation buses are billed per km with a 300 km daily minimum plus driver allowance.' },
    { q: 'Are AC and non-AC buses both available?', a: 'Yes — 21-seater mini buses, 40-seater 2+2 luxury coaches and 50-seater 3+2 grand buses are all available in both AC and non-AC configurations.' },
    { q: 'Are tolls, parking and state permits included?', a: 'Tolls, parking and interstate entry permits (for Tamil Nadu, Kerala, AP and Puducherry) are charged strictly at actuals with zero markup.' },
    { q: 'How early should I book a bus?', a: `Book online or on WhatsApp at least ${P.advanceBookingHours} hours ahead. For weddings, long weekends and peak school-tour dates, reserve 1–2 weeks in advance.` },
  ];
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[
        { '@type': 'Service', serviceType: s.h1, url: `${BUSINESS.url}${page.path}`, provider: { '@id': `${BUSINESS.url}/#business` }, areaServed: { '@type': 'City', name: 'Bengaluru' } },
        itemListLd('Popular bus routes from Bangalore', routeDests.map((d) => [`Bangalore to ${searchName(d)} bus`, `/bus-rental-bangalore-to-${d.slug}`])),
      ]}
      hero={{
        eyebrow: s.eyebrow,
        title: s.h1,
        lede: s.lede,
        facts: [
          minRate && ['Starting rate', `from ₹${minRate}/km`],
          ['Daily minimum', `${P.minKmPerDayRoundTrip} km/day`],
          ['Desk', '24×7'],
        ],
        primary: { to: '/contact?type=corporate', label: 'Request a bus quote' },
        secondary: { to: '/tempo-traveller-rental-bangalore', label: 'Need 12 seats? Tempo Traveller' },
      }}
      faq={faq}
      ctaTitle="Need a group bus quote?"
      waText={waText}
    >
      <Section id="bus-rates" eyebrow="Fleet & tariff" title="Outstation bus rental rates" note={`Round-trip billing, ${P.minKmPerDayRoundTrip} km minimum per day. Tolls, parking & interstate permits at actuals.`}>
        <DataTable
          caption={`${s.h1} per-km rates`}
          columns={['Bus', 'Seats', 'Layout', 'Per km', 'Driver / day', 'Night bata']}
          rows={buses.map((b) => ({
            key: b.id,
            numeric: [3, 4, 5],
            cells: [
              <strong key="n">{b.name}</strong>,
              `${b.seats} seats`,
              b.seating_style || 'Standard',
              rateCell(b.price_per_km),
              formatINR(b.driver_bata || 700),
              formatINR(b.night_bata || b.driver_bata || 700),
            ],
          }))}
        />
      </Section>
      <Section id="bus-why" eyebrow="Why groups book with us" title="Built for comfortable group travel" alt>
        <Bullets items={s.highlights} />
      </Section>
      <Section id="bus-routes" eyebrow="Routes" title="Popular outstation bus routes from Bangalore">
        <ul className="areas-list">
          {routeDests.map((d) => (
            <li key={d.slug}><Link to={`/bus-rental-bangalore-to-${d.slug}`}>Bangalore to {searchName(d)} bus</Link></li>
          ))}
        </ul>
      </Section>
      <Section id="bus-more" eyebrow="All bus options" title="Explore more bus rental pages" alt>
        <ul className="areas-list">
          {BUS_SERVICES.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}><Link to={`/${x.slug}`}>{x.h1}</Link></li>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 2. Bus Route Page */
function BusRouteView({ page }) {
  const { dest: d, days } = page.data;
  const name = searchName(d);
  const f = useFleet();
  const buses = busCarsFromFleet(f.all, 'all');
  const b21 = buses[0];
  const permit = d.state !== 'Karnataka';
  const fromFare = b21 ? roundTripDays(b21, d.km, days[0]) : null;
  const crumbs = [['Home', '/'], ['Bus rental', '/bus-rental-bangalore'], [`Bangalore to ${name} bus`, page.path]];
  const waText = `Hi Taxi House, I need a bus rental quote from Bangalore to ${name}.`;
  const faq = [
    { q: `How much does a bus cost from Bangalore to ${name}?`, a: fromFare ? `A ${RT_LABEL[days[0] - 1].toLowerCase()} round trip in a 21-seater mini bus starts around ${formatINR(fromFare)}, excluding tolls, parking${permit ? ' and the interstate permit' : ''}. See exact 21, 40 and 50 seater fares above.` : `Bus fares are calculated at per-km rates with a ${P.minKmPerDayRoundTrip} km daily minimum.` },
    { q: `What is the road distance from Bangalore to ${name}?`, a: `About ${d.km} km one way (${d.km * 2} km round trip before local sightseeing), roughly ${fmtDuration(d.min)} of highway driving on clear roads.` },
    { q: 'Can we book a 40 or 50 seater bus for a one-way drop?', a: 'Buses are operated on round-trip contracts only. For one-way group transfers, split into sedans/SUVs or call the desk for a custom quote.' },
    permit && { q: `Is a ${d.state} permit required?`, a: `Yes. A Karnataka-registered bus requires a ${d.state} entry permit, billed strictly at actual border charges.` },
  ].filter(Boolean);

  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{
        '@type': 'Service',
        serviceType: 'Bus rental',
        name: `Bus rental from Bangalore to ${name}`,
        url: `${BUSINESS.url}${page.path}`,
        provider: { '@id': `${BUSINESS.url}/#business` },
        areaServed: [{ '@type': 'City', name: 'Bengaluru' }, { '@type': 'Place', name: `${d.name}, ${d.state}` }],
      }]}
      hero={{
        eyebrow: `21, 40 & 50 seater · ${d.km} km · ${d.state}`,
        title: `Bus rental from Bangalore to ${bothNames(d)}`,
        lede: `${d.about} Hire a 21-seater mini bus, 40-seater 2+2 luxury coach or 50-seater 3+2 grand bus (AC or non-AC) with an experienced chauffeur.`,
        facts: [
          ['Distance', <><span className="num">{d.km} km</span> one way</>],
          fromFare && ['21-seater round trip', <>from <span className="num">{formatINR(fromFare)}</span></>],
          ['Clear-road drive', `~${fmtDuration(d.min)}`],
        ],
        primary: { to: '/contact?type=corporate', label: 'Request a bus quote' },
        secondary: { to: destPath(d), label: `Cars & cabs to ${name}` },
      }}
      faq={faq}
      ctaTitle={`Group bus trip to ${name}?`}
      waText={waText}
    >
      <Section id="br-fares" eyebrow="Fares" title={`Bangalore to ${name} bus fares (${RT_LABEL[days[0] - 1]})`} note={`Indicative round-trip estimates leaving 7 AM. Tolls, parking${permit ? ' and interstate permit' : ''} extra at actuals.`}>
        <DataTable
          caption={`Bangalore to ${name} bus rental estimates`}
          columns={['Bus', 'Seats', 'Per km', `${RT_LABEL[days[0] - 1]}`, `${RT_LABEL[days[1] - 1]}`]}
          rows={buses.map((b) => ({
            key: b.id,
            numeric: [2, 3, 4],
            cells: [
              <strong key="n">{b.name}</strong>,
              `${b.seats}`,
              rateCell(b.price_per_km),
              formatINR(roundTripDays(b, d.km, days[0])),
              formatINR(roundTripDays(b, d.km, days[1])),
            ],
          }))}
        />
      </Section>
      <Section id="br-head" eyebrow="Cost per head" title={`Per-person cost for Bangalore to ${name}`} alt note={`Calculated on ${RT_LABEL[days[0] - 1].toLowerCase()} non-AC base estimate divided across a full group.`}>
        <DataTable
          caption={`Cost per head for bus rental to ${name}`}
          columns={['Bus option', 'Group size', 'Total estimate', 'Per person']}
          rows={buses.filter((b) => !b.is_ac).map((b) => {
            const total = roundTripDays(b, d.km, days[0]);
            return { key: b.id, numeric: [2, 3], cells: [<strong key="n">{b.name}</strong>, `${b.seats} people`, formatINR(total), `${formatINR(total / b.seats)} each`] };
          })}
        />
      </Section>
      <Section id="br-more" eyebrow="More routes" title="Other popular bus routes">
        <ul className="areas-list">
          {BUS_ROUTE_SLUGS.filter((s) => s !== d.slug).slice(0, 12).map((s) => {
            const x = allDestinations().find((item) => item.slug === s);
            return x ? <li key={s}><Link to={`/bus-rental-bangalore-to-${s}`}>Bus to {searchName(x)}</Link></li> : null;
          })}
        </ul>
        <p><Link className="link-arrow" to="/bus-rental-bangalore">All bus rental options →</Link></p>
      </Section>
    </Shell>
  );
}

/* ================================================================ 3. Innova Crysta Route */
function InnovaRouteView({ page }) {
  const { dest: d, days } = page.data;
  const name = searchName(d);
  const f = useFleet();
  const crystas = crystaCars(f.all);
  const ertiga = f.out.find((c) => /ertiga/i.test(c.name));
  const sedan = f.ow.find((c) => c.key === 'sedan')?.car;
  const base = crystas[0];
  const owFare = base ? oneWayFare(base, d.km) : null;
  const rtFare = base ? roundTripDays(base, d.km, days[0]) : null;
  const permit = d.state !== 'Karnataka';
  const crumbs = [['Home', '/'], ['Innova Crysta rental', '/innova-crysta-rental-bangalore'], [`Bangalore to ${name}`, page.path]];
  const waText = `Hi Taxi House, I need an Innova Crysta from Bangalore to ${name}.`;
  const links = destBookLinks(d);
  const faq = [
    { q: `What is the Innova Crysta fare from Bangalore to ${name}?`, a: owFare ? `One-way drop starts around ${formatINR(owFare)} and a ${RT_LABEL[days[0] - 1].toLowerCase()} round trip starts around ${formatINR(rtFare)}, driver allowance included. Tolls, parking${permit ? ' and interstate permit' : ''} are extra at actuals.` : 'Fares vary by AC vs non-AC and trip duration.' },
    { q: `How far is ${name} from Bangalore?`, a: `About ${d.km} km by road from central Bengaluru (~${fmtDuration(d.min)} on clear roads).` },
    { q: 'How many passengers and bags fit in an Innova Crysta?', a: 'Up to 7 passengers plus the chauffeur, with comfortable highway suspension and room for 4–5 medium suitcases (more with 5–6 passengers seated).' },
    { q: 'Should I choose Innova Crysta or Ertiga for this trip?', a: 'An Ertiga is lower per km for 5–6 passengers with light luggage. The Innova Crysta adds wider rear seating, stronger engine performance on ghat climbs and superior long-distance comfort.' },
  ];

  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{
        '@type': 'TaxiService',
        name: `Innova Crysta cab from Bangalore to ${name}`,
        url: `${BUSINESS.url}${page.path}`,
        provider: { '@id': `${BUSINESS.url}/#business` },
        areaServed: [{ '@type': 'City', name: 'Bengaluru' }, { '@type': 'Place', name: `${d.name}, ${d.state}` }],
      }]}
      hero={{
        eyebrow: `7 seater · ${d.km} km · ${d.state}`,
        title: `Innova Crysta from Bangalore to ${bothNames(d)}`,
        lede: `${d.about} Travel in a spacious Toyota Innova Crysta (AC or non-AC) with an experienced highway chauffeur — one-way drops and multi-day round trips.`,
        facts: [
          ['Distance', <><span className="num">{d.km} km</span> one way</>],
          owFare && ['One way', <>from <span className="num">{formatINR(owFare)}</span></>],
          rtFare && [RT_LABEL[days[0] - 1], <>from <span className="num">{formatINR(rtFare)}</span></>],
        ],
        primary: { to: links.oneWay, label: 'Book one way' },
        secondary: { to: links.roundTrip, label: 'Book round trip' },
      }}
      faq={faq}
      ctaTitle={`Book Innova Crysta to ${name}`}
      waText={waText}
    >
      <Section id="ic-fares" eyebrow="Fares" title={`Innova Crysta Bangalore to ${name} fare`} note={`Driver allowance included. Tolls, parking${permit ? ' and interstate permit' : ''} at actuals.`}>
        <DataTable
          caption={`Innova Crysta fares from Bangalore to ${name}`}
          columns={['Vehicle', 'One way', `${RT_LABEL[days[0] - 1]}`, `${RT_LABEL[days[1] - 1]}`, 'Round-trip / km']}
          rows={crystas.map((c) => ({
            key: c.id,
            numeric: [1, 2, 3, 4],
            cells: [
              <strong key="n">{carLabel(c)}</strong>,
              c.price_per_km_one_way ? formatINR(oneWayFare(c, d.km)) : '—',
              formatINR(roundTripDays(c, d.km, days[0])),
              formatINR(roundTripDays(c, d.km, days[1])),
              rateCell(c.price_per_km),
            ],
          }))}
        />
      </Section>
      <Section id="ic-compare" eyebrow="Compare classes" title={`Innova Crysta vs other cars to ${name}`} alt>
        <DataTable
          caption={`Vehicle comparison Bangalore to ${name}`}
          columns={['Car class', 'Seats', 'One way', `${RT_LABEL[days[0] - 1]}`]}
          rows={[
            sedan && { key: 'sed', numeric: [2, 3], cells: ['Sedan (Dzire / Etios)', '4', formatINR(oneWayFare(sedan, d.km)), formatINR(roundTripDays(sedan, d.km, days[0]))] },
            ertiga && { key: 'ert', numeric: [2, 3], cells: ['Ertiga (AC)', '6', formatINR(oneWayFare(ertiga, d.km)), formatINR(roundTripDays(ertiga, d.km, days[0]))] },
            base && { key: 'cry', numeric: [2, 3], cells: [<strong key="n">{carLabel(base)}</strong>, '7', formatINR(oneWayFare(base, d.km)), formatINR(roundTripDays(base, d.km, days[0]))] },
          ].filter(Boolean)}
        />
        <p className="muted area-copy"><Link to={destPath(d)}>See all vehicles & route details for Bangalore to {name} →</Link></p>
      </Section>
      <Section id="ic-more" eyebrow="More routes" title="Innova Crysta to other destinations">
        <ul className="areas-list">
          {INNOVA_ROUTE_SLUGS.filter((s) => s !== d.slug).slice(0, 12).map((s) => {
            const x = allDestinations().find((item) => item.slug === s);
            return x ? <li key={s}><Link to={`/innova-crysta-bangalore-to-${s}`}>Innova Crysta to {searchName(x)}</Link></li> : null;
          })}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 4. Reverse Route ({dest}-to-bangalore-cab) */
function ReverseRouteView({ page }) {
  const { dest: d } = page.data;
  const name = searchName(d);
  const f = useFleet();
  const sedanOw = f.ow.find((c) => c.key === 'sedan')?.car;
  const owMin = sedanOw ? oneWayFare(sedanOw, d.km) : null;
  const permit = d.state !== 'Karnataka';
  const crumbs = [['Home', '/'], ['One-way taxi', '/one-way-taxi-bangalore'], [`${name} to Bangalore cab`, page.path]];
  const waText = `Hi Taxi House, I need a cab from ${name} to Bangalore.`;
  const faq = [
    { q: `How much is a one-way cab from ${name} to Bangalore?`, a: owMin ? `A one-way sedan drop starts from ${formatINR(owMin)} (driver allowance included). Tolls, parking${permit ? ' and interstate permit' : ''} are paid at actuals.` : 'Exact one-way quotes are confirmed on WhatsApp or call before pickup.' },
    { q: `Can the cab drop me directly at Bangalore Airport (KIA) from ${name}?`, a: `Yes. Share your flight number and terminal (T1 or T2) when booking — the driver drops you directly at the departure kerb.` },
    { q: `How far is Bangalore from ${name} by road?`, a: `About ${d.km} km to central Bengaluru (~${fmtDuration(d.min)} on clear roads).` },
    { q: 'Do I have to pay for the empty return journey?', a: 'No. On one-way drop bookings you pay only for the distance travelled from pickup to drop plus one day of driver allowance.' },
  ];
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{
        '@type': 'TaxiService',
        name: `${name} to Bangalore cab`,
        url: `${BUSINESS.url}${page.path}`,
        provider: { '@id': `${BUSINESS.url}/#business` },
        areaServed: [{ '@type': 'Place', name: `${d.name}, ${d.state}` }, { '@type': 'City', name: 'Bengaluru' }],
      }]}
      hero={{
        eyebrow: `Return drop · ${d.km} km · ${d.state}`,
        title: `${bothNames(d)} to Bangalore cab`,
        lede: `Need a one-way drop taxi from ${name} back to Bengaluru or Kempegowda International Airport (BLR)? Clean AC sedans, SUVs and Innova Crystas with driver — pay one way only.`,
        facts: [
          ['Distance', <><span className="num">{d.km} km</span> by road</>],
          ['Drive time', `~${fmtDuration(d.min)}`],
          owMin && ['Sedan, one way', <>from <span className="num">{formatINR(owMin)}</span></>],
        ],
        primary: { to: `/?type=outstation&trip=one-way&pickup=${encodeURIComponent(d.drop)}#book`, label: `Book ${name} → Bangalore` },
        secondary: { to: destPath(d), label: `Bangalore → ${name} cab` },
      }}
      faq={faq}
      ctaTitle={`Returning from ${name} to Bengaluru?`}
      waText={waText}
    >
      <Section id="rev-fares" eyebrow="One-way fares" title={`${name} to Bangalore taxi fare`} note={`Indicative one-way fares including driver allowance. Tolls, parking${permit ? ' and interstate permit' : ''} at actuals.`}>
        <DataTable
          caption={`${name} to Bangalore one-way cab fares`}
          columns={['Car class', 'Seats', 'One-way rate', 'Estimated fare']}
          rows={f.ow.filter((c) => c.key !== 'bus').map((c) => ({
            key: c.key,
            numeric: [2, 3],
            cells: [<span key="n"><strong>{c.label}</strong><br /><span className="muted t-small">{c.models.join(' · ')}</span></span>, `${c.seats}`, rateCell(c.car.price_per_km_one_way), formatINR(oneWayFare(c.car, d.km))],
          }))}
        />
      </Section>
      <Section id="rev-near" eyebrow="Nearby return routes" title={`Other cabs back to Bangalore near ${name}`} alt>
        <ul className="areas-list">
          {nearbyDestinations(d, 8).map((n) => (
            <li key={n.slug}><Link to={`/${n.slug}-to-bangalore-cab`}>{searchName(n)} to Bangalore cab</Link></li>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 5. Airport to Outstation */
function AirportToDestView({ page }) {
  const { dest: d, devLeg } = page.data;
  const name = searchName(d);
  const f = useFleet();
  const refKm = devLeg ? devLeg.km : d.km;
  const refMin = devLeg ? devLeg.min : d.min;
  const sedanOw = f.ow.find((c) => c.key === 'sedan')?.car;
  const owMin = sedanOw ? oneWayFare(sedanOw, refKm) : null;
  const permit = d.state !== 'Karnataka';
  const crumbs = [['Home', '/'], ['Airport taxi', '/airport'], [`Airport to ${name}`, page.path]];
  const waText = `Hi Taxi House, I need a cab from Bangalore Airport (KIA) to ${name}.`;
  const faq = [
    { q: `How far is ${name} from Bangalore Airport (KIA)?`, a: devLeg ? `About ${devLeg.km} km by road from Kempegowda International Airport (Devanahalli) — roughly ${fmtDuration(devLeg.min)} on clear roads.` : `About ${d.km} km from central Bengaluru; Kempegowda Airport sits ~35 km north of the city centre, so exact pickup-to-drop road km is shown before you book.` },
    { q: 'Where will the driver meet me at Terminal 1 or Terminal 2?', a: 'Share your flight number and arrival terminal (T1 or T2). Your chauffeur’s name, phone and car number reach you on WhatsApp before landing with pickup lane guidance.' },
    { q: 'Do I have to cross Bengaluru city traffic?', a: 'Whenever possible our drivers bypass central city congestion using NH 44, STRR, Tumakuru Road, Hoskote–Old Madras Road or NICE Road depending on the direction.' },
    { q: 'What if my flight is delayed?', a: 'Share your flight number when booking so our desk tracks arrival changes and adjusts pickup timing smoothly.' },
  ];
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{
        '@type': 'TaxiService',
        name: `Bangalore Airport (BLR) to ${name} cab`,
        url: `${BUSINESS.url}${page.path}`,
        provider: { '@id': `${BUSINESS.url}/#business` },
        areaServed: [{ '@type': 'Airport', name: AIRPORT.name, iataCode: 'BLR' }, { '@type': 'Place', name: `${d.name}, ${d.state}` }],
      }]}
      hero={{
        eyebrow: `BLR T1 & T2 · Outstation · 24×7`,
        title: `Bangalore Airport to ${bothNames(d)} cab`,
        lede: `Land at Kempegowda International Airport (BLR) and head straight to ${name} in a private AC cab — no airport queue, no city-centre detour. ${d.about}`,
        facts: [
          [devLeg ? 'From KIA airport' : 'From city centre', <><span className="num">{refKm} km</span></>],
          ['Clear-road drive', `~${fmtDuration(refMin)}`],
          owMin && ['Sedan, one way', <>from <span className="num">{formatINR(owMin)}</span></>],
        ],
        primary: { to: `/?type=outstation&trip=one-way&pickup=${encodeURIComponent(AIRPORT.name)}&drop=${encodeURIComponent(d.drop)}#book`, label: 'Book airport outstation cab' },
        secondary: { to: destPath(d), label: `City → ${name} cab` },
      }}
      faq={faq}
      ctaTitle={`Landing at BLR for ${name}?`}
      waText={waText}
    >
      <Section id="a2d-fares" eyebrow="Fares" title={`Bangalore Airport to ${name} cab fare`} note={`${devLeg ? 'Calculated from exact Devanahalli (KIA) OSRM road distance.' : 'Indicative estimate using city-centre distance; exact BLR pickup distance shown at checkout.'} Tolls, airport parking${permit ? ' and interstate permit' : ''} at actuals.`}>
        <DataTable
          caption={`Bangalore Airport to ${name} taxi fares`}
          columns={['Car class', 'Seats', 'One-way rate', 'Indicative fare']}
          rows={f.ow.filter((c) => c.key !== 'bus').map((c) => ({
            key: c.key,
            numeric: [2, 3],
            cells: [<span key="n"><strong>{c.label}</strong><br /><span className="muted t-small">{c.models.join(' · ')}</span></span>, `${c.seats}`, rateCell(c.car.price_per_km_one_way), formatINR(oneWayFare(c.car, refKm))],
          }))}
        />
      </Section>
      <Section id="a2d-more" eyebrow="More airport routes" title="Direct taxis from BLR Airport to nearby cities" alt>
        <ul className="areas-list">
          {AIRPORT_TO_DEST_SLUGS.filter((s) => s !== d.slug).slice(0, 12).map((s) => {
            const x = allDestinations().find((item) => item.slug === s);
            return x ? <li key={s}><Link to={`/bangalore-airport-to-${s}-cab`}>BLR Airport to {searchName(x)}</Link></li> : null;
          })}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 6. Extra Airport-From-Area */
function ExtraAirportAreaView({ page }) {
  const { area: a, off, peak, via } = page.data;
  const f = useFleet();
  const leaders = useMemo(() => {
    const byClass = {};
    f.airport.forEach((c) => {
      const k = vehicleClass(c.name);
      if (!byClass[k] || airportFare(c) < airportFare(byClass[k])) byClass[k] = c;
    });
    return Object.entries(byClass)
      .filter(([k]) => CLASS_META[k] && k !== 'bus')
      .sort(([x], [y]) => CLASS_META[x].order - CLASS_META[y].order)
      .map(([k, c]) => ({ key: k, label: CLASS_META[k].label, car: c }));
  }, [f.airport]);
  const sedanFrom = minOf(f.airport.filter((c) => vehicleClass(c.name) === 'sedan'), airportFare);
  const zone = ZONES.find((z) => z.key === a.zone);
  const links = bookLinks(a);
  const crumbs = [['Home', '/'], ['Airport taxi', '/airport'], [`${a.name} to airport`, page.path]];
  const waText = `Hi Taxi House, I need an airport cab from ${a.name}.`;
  const faq = [
    { q: `How far is Bangalore Airport from ${a.name}?`, a: `Kempegowda International Airport (BLR) is about ${a.airport.km} km by road from ${a.name}.` },
    { q: `How long does ${a.name} to KIA take?`, a: `Roughly ${fmtRange(off)} late at night or early morning, and ${fmtRange(peak)} during weekday peak traffic (7–11 AM, 5–9 PM).` },
    { q: `What is the fixed fare from ${a.name} to Bangalore Airport?`, a: sedanFrom ? `Fixed per car starting from ${formatINR(sedanFrom)} for a sedan — the same price to and from the airport. Tolls and parking are at actuals.` : 'Fixed fare per car shown upfront before you book.' },
    { q: `Do you offer 24×7 pickup from ${a.name}?`, a: `Yes. Pickups outside ${P.dutyHours.start} AM – ${P.dutyHours.end - 12} PM add one day of driver allowance, shown upfront.` },
  ];
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{
        '@type': 'TaxiService',
        name: `${a.name} to Bangalore Airport taxi`,
        url: `${BUSINESS.url}${page.path}`,
        provider: { '@id': `${BUSINESS.url}/#business` },
        areaServed: [
          { '@type': 'Place', name: `${a.name}, Bengaluru`, geo: { '@type': 'GeoCoordinates', latitude: +a.lat.toFixed(5), longitude: +a.lng.toFixed(5) } },
          { '@type': 'Airport', name: AIRPORT.name, iataCode: 'BLR' },
        ],
      }]}
      hero={{
        eyebrow: `${zone?.label || 'Bengaluru'} · KIA airport · 24×7`,
        title: `Bangalore Airport Taxi from ${a.name}`,
        lede: `Fixed-fare 24×7 cabs between ${a.name} and Kempegowda International Airport (T1 & T2). ${a.airport.km} km by road with doorstep pickup from homes, offices and apartments.`,
        facts: [
          ['To KIA airport', <><span className="num">{a.airport.km} km</span> by road</>],
          ['Late night', fmtRange(off)],
          ['Weekday peak', fmtRange(peak)],
          sedanFrom && ['Sedan, fixed fare', <>from <span className="num">{formatINR(sedanFrom)}</span></>],
        ],
        primary: { to: links.toAirport, label: `${a.name} → Airport` },
        secondary: { to: links.fromAirport, label: `Airport → ${a.name}` },
      }}
      faq={faq}
      ctaTitle={`Flying from ${a.name}?`}
      waText={waText}
    >
      <Section id="eaa-fares" eyebrow="Fixed fare" title={`${a.name} to Bangalore Airport taxi fare`} note="One fixed fare per car both ways. Tolls and airport parking at actuals.">
        <DataTable
          caption={`${a.name} to KIA airport fixed fares`}
          columns={['Car', 'Seats', 'Fixed fare']}
          rows={leaders.map((l) => ({ key: l.key, numeric: [2], cells: [<strong key="n">{l.label}</strong>, l.car.seats, formatINR(airportFare(l.car))] }))}
        />
      </Section>
      <Section id="eaa-route" eyebrow="Route" title={`Typical drive from ${a.name} to KIA`} alt>
        <div className="prose">
          <p>{via}</p>
          {a.subs?.length > 0 && <p>We pick up across {a.name}, including {a.subs.join(', ')}.</p>}
          <p><Link className="link-arrow" to={areaPath(a)}>All taxi services in {a.name} →</Link></p>
        </div>
      </Section>
      {a.nearby?.length > 0 && (
        <Section id="eaa-near" eyebrow="Nearby areas" title="More local taxi pages nearby">
          <ul className="areas-list">
            {a.nearby.map((slug) => <li key={slug}><Link to={`/taxi-service-in-${slug}`}>Taxi in {slug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase())}</Link></li>)}
          </ul>
        </Section>
      )}
    </Shell>
  );
}

/* ================================================================ 7. Transit Hubs & Pages */
function TransitHubView({ page }) {
  const { hubs } = page.data;
  const crumbs = [['Home', '/'], ['Railway & bus stand taxi', page.path]];
  const waText = 'Hi Taxi House, I need a railway station or bus stand pickup in Bangalore.';
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[itemListLd('Bengaluru railway stations and bus stands', hubs.map((h) => [h.name, `/${h.slug}`]))]}
      hero={{
        eyebrow: '24×7 station & bus pickups',
        title: 'Railway station & bus stand taxi in Bangalore',
        lede: 'Skip station queues and late-night surge pricing. Pre-book an AC sedan, SUV, Innova Crysta or Tempo Traveller at any major Bengaluru railway station or KSRTC bus hub.',
        primary: { to: '/?type=local#book', label: 'Book a pickup' },
        secondary: { to: '/airport', label: 'Airport fixed fares' },
      }}
      ctaTitle="Arriving by train or bus?"
      waText={waText}
    >
      <Section id="th-rail" eyebrow="Railway stations" title="Major railway station taxi services">
        <ul className="areas-list">
          {hubs.filter((h) => h.type === 'railway').map((h) => (
            <li key={h.slug}><Link to={`/${h.slug}`}>{h.shortName} ({h.code})</Link></li>
          ))}
        </ul>
      </Section>
      <Section id="th-bus" eyebrow="Bus stands" title="Intercity bus stand taxi services" alt>
        <ul className="areas-list">
          {hubs.filter((h) => h.type === 'bus').map((h) => (
            <li key={h.slug}><Link to={`/${h.slug}`}>{h.shortName}</Link></li>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}

function TransitDetailView({ page }) {
  const { hub: h, area: a } = page.data;
  const f = useFleet();
  const sedanFrom = minOf(f.airport.filter((c) => vehicleClass(c.name) === 'sedan'), airportFare);
  const crumbs = [['Home', '/'], ['Railway & bus stand taxi', '/railway-station-taxi-bangalore'], [h.shortName, page.path]];
  const waText = `Hi Taxi House, I need a cab pickup at ${h.name}.`;
  const faq = [
    { q: `How do I meet my driver at ${h.shortName}?`, a: h.pickupNote },
    a && { q: `How far is Bangalore Airport from ${h.shortName}?`, a: `About ${a.airport.km} km by road to Kempegowda International Airport (BLR). Fixed sedan fare starts from ${formatINR(sedanFrom || 0)}.` },
    { q: 'Are cabs available for early-morning 4–5 AM arrivals?', a: 'Yes, 24×7. Book ahead online (48h) or call/WhatsApp our desk anytime for same-day arrivals.' },
  ].filter(Boolean);
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{
        '@type': 'TaxiService',
        name: `Taxi service at ${h.name}`,
        url: `${BUSINESS.url}${page.path}`,
        provider: { '@id': `${BUSINESS.url}/#business` },
        areaServed: { '@type': 'Place', name: `${h.name}, Bengaluru` },
      }]}
      hero={{
        eyebrow: `${h.type === 'railway' ? 'Railway station' : 'Bus stand'} · ${h.code} · 24×7`,
        title: `Taxi service at ${h.name}`,
        lede: h.pickupNote,
        facts: [
          a && ['To KIA airport', <><span className="num">{a.airport.km} km</span></>],
          sedanFrom && ['Airport sedan', <>from <span className="num">{formatINR(sedanFrom)}</span></>],
          ['Local package', P.localPackage],
        ],
        primary: { to: '/?type=airport&airport=to-airport#book', label: 'Book airport transfer' },
        secondary: { to: '/?type=local#book', label: 'Book local cab' },
      }}
      faq={faq}
      ctaTitle={`Arriving at ${h.shortName}?`}
      waText={waText}
    >
      <Section id="td-tips" eyebrow="Pickup guide" title={`Tips for pickups at ${h.shortName}`}>
        <Bullets items={h.tips} />
        {a && <p className="muted area-copy"><Link className="link-arrow" to={areaPath(a)}>All taxi services in {a.name} →</Link></p>}
      </Section>
      <Section id="td-rates" eyebrow="Local & airport" title={`${P.localPackage} local packages`} alt>
        <DataTable
          caption="Local package fares"
          columns={['Car', 'Seats', P.localPackage]}
          rows={f.local.map((c) => ({ key: c.id, numeric: [2], cells: [<strong key="n">{carLabel(c)}</strong>, c.seats, formatINR(c.base_fare)] }))}
        />
      </Section>
      <Section id="td-more" eyebrow="More stations" title="Other Bengaluru stations & bus stands">
        <ul className="areas-list">
          {TRANSIT_HUBS.filter((x) => x.slug !== h.slug).map((x) => (
            <li key={x.slug}><Link to={`/${x.slug}`}>{x.shortName}</Link></li>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 8. Tech Parks */
function TechHubView({ page }) {
  const { parks } = page.data;
  const crumbs = [['Home', '/'], ['Tech park cabs', page.path]];
  const waText = 'Hi Taxi House, I need corporate cab service for a Bengaluru tech park.';
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[itemListLd('Bengaluru tech park taxi services', parks.map((p) => [p.name, `/taxi-at-${p.slug}`]))]}
      hero={{
        eyebrow: 'IT corridors · 24×7 corporate desk',
        title: 'Tech park & IT corridor taxi service in Bangalore',
        lede: 'Punctual airport transfers, executive sedans, Innova Crystas, 12-seat Tempo Travellers and 21–50 seat buses serving Bengaluru’s largest business parks.',
        primary: { to: '/contact?type=corporate', label: 'Request corporate quote' },
        secondary: { to: '/corporate-cab-service-bangalore', label: 'Corporate cabs overview' },
      }}
      ctaTitle="Corporate mobility desk"
      waText={waText}
    >
      <Section id="tp-list" eyebrow="Business hubs" title="Tech parks we serve across Bengaluru">
        <ul className="areas-list">
          {parks.map((p) => <li key={p.slug}><Link to={`/taxi-at-${p.slug}`}>{p.name}</Link></li>)}
        </ul>
      </Section>
    </Shell>
  );
}

function TechDetailView({ page }) {
  const { park: tp, area: a } = page.data;
  const f = useFleet();
  const sedanFrom = minOf(f.airport.filter((c) => vehicleClass(c.name) === 'sedan'), airportFare);
  const crumbs = [['Home', '/'], ['Tech park cabs', '/tech-park-taxi-bangalore'], [tp.name, page.path]];
  const waText = `Hi Taxi House, I need a cab pickup or corporate quote at ${tp.name}.`;
  const faq = [
    a && { q: `How far is ${tp.name} from Bangalore Airport (KIA)?`, a: `About ${a.airport.km} km by road. Allow extra time during weekday rush hours (8–11 AM and 5–9 PM).` },
    { q: 'Can you handle team offsites and airport runs for visiting executives?', a: 'Yes — sedans, Innova Crystas, 12-seater Tempo Travellers and 21–50 seater AC buses are available with advance scheduling.' },
    { q: 'Do drivers know campus visitor gates?', a: 'Yes. Mention the exact tower, block or gate number (Cab / Visitor entry) when booking so your chauffeur arrives at the right gate.' },
  ].filter(Boolean);
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{ '@type': 'TaxiService', name: `Taxi service at ${tp.name}`, url: `${BUSINESS.url}${page.path}`, provider: { '@id': `${BUSINESS.url}/#business` } }]}
      hero={{
        eyebrow: tp.corridor,
        title: `Taxi service at ${tp.name}`,
        lede: `Fixed-fare airport transfers, local chauffeur cars, outstation trips and team offsite buses (12 to 50 seats) serving companies and employees at ${tp.name}.`,
        facts: [
          a && ['To KIA airport', <><span className="num">{a.airport.km} km</span></>],
          sedanFrom && ['Airport sedan', <>from <span className="num">{formatINR(sedanFrom)}</span></>],
          ['Team fleet', 'TT & 21–50 seat bus'],
        ],
        primary: { to: '/contact?type=corporate', label: 'Request corporate quote' },
        secondary: a ? { to: bookLinks(a).toAirport, label: 'Book airport cab' } : undefined,
      }}
      faq={faq}
      ctaTitle={`Cabs for ${tp.name}?`}
      waText={waText}
    >
      <Section id="tpd-rates" eyebrow="Published tariff" title="Outstation & corporate fleet rates">
        <DataTable
          caption={`Corporate rates at ${tp.name}`}
          columns={['Vehicle', 'Seats', 'One way', 'Round trip', 'Local 8h/80km']}
          rows={f.out.filter((c) => vehicleClass(c.name) !== 'bus').map((c) => ({
            key: c.id,
            numeric: [2, 3, 4],
            cells: [<strong key="n">{carLabel(c)}</strong>, c.seats, rateCell(c.price_per_km_one_way), rateCell(c.price_per_km), c.base_fare ? formatINR(c.base_fare) : '—'],
          }))}
        />
      </Section>
      <Section id="tpd-more" eyebrow="More campuses" title="Other Bengaluru tech parks" alt>
        <ul className="areas-list">
          {TECH_PARKS.filter((x) => x.slug !== tp.slug).map((x) => (
            <li key={x.slug}><Link to={`/taxi-at-${x.slug}`}>{x.name}</Link></li>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 9. Hospitals */
function HospitalHubView({ page }) {
  const { hospitals } = page.data;
  const crumbs = [['Home', '/'], ['Hospital taxi', page.path]];
  const waText = 'Hi Taxi House, I need a comfortable cab for a hospital visit or discharge in Bangalore.';
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[itemListLd('Bengaluru hospital taxi services', hospitals.map((h) => [h.name, `/taxi-to-${h.slug}`]))]}
      hero={{
        eyebrow: '24×7 patient & family transfers',
        title: 'Hospital taxi service in Bangalore',
        lede: 'Clean, smooth AC sedans and spacious Innova Crystas for doctor visits, hospital discharges, KIA airport transfers and outstation return journeys for patients and families.',
        primary: { to: '/?type=local#book', label: 'Book a cab' },
        secondary: { to: '/airport', label: 'Airport fixed fares' },
      }}
      ctaTitle="Need a hospital pickup or drop?"
      waText={waText}
    >
      <Section id="hh-list" eyebrow="Major hospitals" title="Hospitals we serve 24×7">
        <ul className="areas-list">
          {hospitals.map((h) => <li key={h.slug}><Link to={`/taxi-to-${h.slug}`}>{h.name}</Link></li>)}
        </ul>
      </Section>
    </Shell>
  );
}

function HospitalDetailView({ page }) {
  const { hospital: hosp, area: a } = page.data;
  const f = useFleet();
  const sedanFrom = minOf(f.airport.filter((c) => vehicleClass(c.name) === 'sedan'), airportFare);
  const crumbs = [['Home', '/'], ['Hospital taxi', '/hospital-taxi-bangalore'], [hosp.name, page.path]];
  const waText = `Hi Taxi House, I need a cab to or from ${hosp.name}.`;
  const faq = [
    a && { q: `How far is ${hosp.name} from Bangalore Airport?`, a: `About ${a.airport.km} km by road. Fixed sedan airport fares start from ${formatINR(sedanFrom || 0)}.` },
    { q: 'Can I book an Innova for easy seating after discharge?', a: 'Yes. The Innova and Innova Crysta provide easier step-in height and wide reclining seats, ideal for elderly patients and attendants.' },
    { q: 'Do you do outstation drops home from the hospital?', a: 'Yes — one-way outstation drops across Karnataka, Tamil Nadu, Kerala and Andhra Pradesh with no return-km charge.' },
  ].filter(Boolean);
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{ '@type': 'TaxiService', name: `Taxi to ${hosp.name}`, url: `${BUSINESS.url}${page.path}`, provider: { '@id': `${BUSINESS.url}/#business` } }]}
      hero={{
        eyebrow: 'Patient & attendant cabs · 24×7',
        title: `Taxi to ${hosp.name}`,
        lede: hosp.note,
        facts: [
          a && ['To KIA airport', <><span className="num">{a.airport.km} km</span></>],
          sedanFrom && ['Airport sedan', <>from <span className="num">{formatINR(sedanFrom)}</span></>],
          ['Comfort fleet', 'Sedan, Ertiga & Innova'],
        ],
        primary: { to: '/?type=local#book', label: 'Book local cab' },
        secondary: { to: '/?type=outstation&trip=one-way#book', label: 'Outstation drop' },
      }}
      faq={faq}
      ctaTitle={`Transport to ${hosp.name}?`}
      waText={waText}
    >
      <Section id="hd-note" eyebrow="Comfort note" title="Why families choose our hospital transfers">
        <Bullets items={[
          'Calm, unhurried driving with zero rush on hospital pickup and discharge trips.',
          'AC sedans for quick check-ups; Innova / Crysta for wheelchair bags, luggage and attendants.',
          '24×7 phone and WhatsApp desk for discharge delays or early-morning appointment shifts.',
          'Transparent fares with no surge pricing during peak hospital hours or rain.',
        ]} />
      </Section>
      <Section id="hd-more" eyebrow="More hospitals" title="Other Bengaluru hospitals we serve" alt>
        <ul className="areas-list">
          {HOSPITALS.filter((x) => x.slug !== hosp.slug).map((x) => (
            <li key={x.slug}><Link to={`/taxi-to-${x.slug}`}>{x.name}</Link></li>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 10. Area × Outstation Combo (225 OSRM pages) */
function AreaRouteComboView({ page }) {
  const { area: a, dest: d, leg } = page.data;
  const name = searchName(d);
  const f = useFleet();
  const sedanOw = f.ow.find((c) => c.key === 'sedan')?.car;
  const owMin = sedanOw ? oneWayFare(sedanOw, leg.km) : null;
  const rtDays = leg.km <= 200 ? 1 : 2;
  const rtMin = f.rt.find((c) => c.key === 'sedan')?.car ? roundTripDays(f.rt.find((c) => c.key === 'sedan').car, leg.km, rtDays) : null;
  const permit = d.state !== 'Karnataka';
  const exitNote = EXIT_CORRIDOR[d.slug]?.[a.zone] || `Head out from ${a.name} onto the main highway corridor towards ${name}.`;
  const links = bookLinks(a);
  const crumbs = [['Home', '/'], [a.name, areaPath(a)], [`${a.name} to ${name}`, page.path]];
  const waText = `Hi Taxi House, I need a cab from ${a.name} to ${name}.`;
  const faq = [
    { q: `What is the exact distance from ${a.name} to ${name}?`, a: `About ${leg.km} km by road from ${a.name}, roughly ${fmtDuration(leg.min)} of highway driving on clear roads.` },
    { q: `How much is a cab from ${a.name} to ${name}?`, a: owMin ? `A one-way sedan drop starts around ${formatINR(owMin)} and a ${RT_LABEL[rtDays - 1].toLowerCase()} round trip starts around ${formatINR(rtMin)}, driver allowance included. Tolls, parking${permit ? ' and interstate permit' : ''} are extra at actuals.` : 'Exact fares are shown before you book.' },
    { q: `Which route is taken from ${a.name} to ${name}?`, a: exitNote },
    { q: 'Can I book a Tempo Traveller or Innova Crysta?', a: 'Yes — Innova Crysta is available both one-way and round-trip; 12-seater Tempo Travellers are available for round trips.' },
  ];
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{
        '@type': 'TaxiService',
        name: `${a.name} to ${name} cab`,
        url: `${BUSINESS.url}${page.path}`,
        provider: { '@id': `${BUSINESS.url}/#business` },
        areaServed: [
          { '@type': 'Place', name: `${a.name}, Bengaluru`, geo: { '@type': 'GeoCoordinates', latitude: +a.lat.toFixed(5), longitude: +a.lng.toFixed(5) } },
          { '@type': 'Place', name: `${d.name}, ${d.state}` },
        ],
      }]}
      hero={{
        eyebrow: `${a.name} pickup · ${leg.km} km · ${d.state}`,
        title: `${a.name} to ${bothNames(d)} cab`,
        lede: `Direct doorstep pickup in ${a.name} to ${name} — ${leg.km} km by road (~${fmtDuration(leg.min)} clear roads). ${exitNote}`,
        facts: [
          ['Distance', <><span className="num">{leg.km} km</span> by road</>],
          ['Drive time', `~${fmtDuration(leg.min)}`],
          owMin && ['Sedan, one way', <>from <span className="num">{formatINR(owMin)}</span></>],
        ],
        primary: { to: links.route({ drop: d.drop, coord: `${d.lat},${d.lng}` }), label: `Book ${a.name} → ${name}` },
        secondary: { to: destPath(d), label: `All Bangalore → ${name} fares` },
      }}
      faq={faq}
      ctaTitle={`Trip from ${a.name} to ${name}?`}
      waText={waText}
    >
      <Section id="arc-fares" eyebrow="Fares" title={`${a.name} to ${name} taxi fare`} note={`Calculated on exact ${leg.km} km road distance from ${a.name}. Tolls, parking${permit ? ' and interstate permit' : ''} at actuals.`}>
        <DataTable
          caption={`${a.name} to ${name} cab fares`}
          columns={['Car class', 'Seats', 'One way', RT_LABEL[rtDays - 1]]}
          rows={f.rt.filter((c) => c.key !== 'bus').map((cls) => {
            const owCar = f.ow.find((o) => o.key === cls.key)?.car;
            return {
              key: cls.key,
              numeric: [2, 3],
              cells: [
                <span key="n"><strong>{cls.label}</strong><br /><span className="muted t-small">{cls.models.join(' · ')}</span></span>,
                `${cls.seats}`,
                owCar ? formatINR(oneWayFare(owCar, leg.km)) : 'Round trip only',
                formatINR(roundTripDays(cls.car, leg.km, rtDays)),
              ],
            };
          })}
        />
      </Section>
      <Section id="arc-exit" eyebrow="Route note" title={`Leaving ${a.name} for ${name}`} alt>
        <div className="prose">
          <p>{exitNote}</p>
          <p>{d.about}</p>
          <p><Link className="link-arrow" to={areaPath(a)}>More cab routes from {a.name} →</Link> · <Link className="link-arrow" to={`/airport-taxi-from-${a.slug}`}>{a.name} to Airport taxi →</Link></p>
        </div>
      </Section>
    </Shell>
  );
}

/* ================================================================ 11. Vehicle-Specific Pages */
function VehicleView({ page }) {
  const v = page.data;
  const f = useFleet();
  const matched = f.all.filter((c) => c.name.toLowerCase() === v.matchName.toLowerCase());
  const base = matched[0];
  const dests = allDestinations().slice(0, 18);
  const crumbs = [['Home', '/'], ['Tariff', '/tariff'], [v.h1, page.path]];
  const waText = `Hi Taxi House, I’d like to book a ${v.matchName} cab in Bangalore.`;
  const faq = [
    base && { q: `What is the ${v.matchName} rate per km in Bangalore?`, a: `Round trips are ₹${base.price_per_km}/km (min ${P.minKmPerDayRoundTrip} km/day)${base.price_per_km_one_way ? ` and one-way drops are ₹${base.price_per_km_one_way}/km` : ''}, plus ₹${base.driver_bata || 300} driver allowance per day.` },
    base?.base_fare && { q: `What is the 8 hr / 80 km local package for ${v.matchName}?`, a: `${formatINR(base.base_fare)} fixed package price inside Bengaluru.` },
    { q: 'Does the rate include driver?', a: 'Yes, every Taxi House vehicle is chauffeur-driven — no self-drive.' },
  ].filter(Boolean);
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{ '@type': 'Service', serviceType: v.h1, url: `${BUSINESS.url}${page.path}`, provider: { '@id': `${BUSINESS.url}/#business` } }]}
      hero={{
        eyebrow: v.eyebrow,
        title: v.h1,
        lede: v.lede,
        facts: [
          base && ['Round trip', `₹${base.price_per_km}/km`],
          base?.price_per_km_one_way > 0 && ['One way', `₹${base.price_per_km_one_way}/km`],
          base?.base_fare > 0 && [P.localPackage, formatINR(base.base_fare)],
        ],
        primary: { to: '/?type=outstation&trip=one-way#book', label: `Book ${v.matchName}` },
        secondary: { to: '/taxi-rate-per-km-bangalore', label: 'Compare all cars' },
      }}
      faq={faq}
      ctaTitle={`Book a ${v.matchName} today`}
      waText={waText}
    >
      {base && (
        <Section id="vh-routes" eyebrow="Sample fares" title={`${v.matchName} outstation fares from Bangalore`} note="Driver allowance included. Tolls, parking & interstate permits at actuals.">
          <DataTable
            caption={`${v.matchName} fares from Bangalore`}
            columns={['Route', 'Distance', 'One way', 'Back next day']}
            rows={dests.map((d) => ({
              key: d.slug,
              numeric: [2, 3],
              cells: [
                <Link key="l" to={destPath(d)}>Bangalore to {searchName(d)}</Link>,
                `${d.km} km`,
                base.price_per_km_one_way ? formatINR(oneWayFare(base, d.km)) : '—',
                d.km <= 400 ? formatINR(roundTripDays(base, d.km, 2)) : `₹${base.price_per_km}/km`,
              ],
            }))}
          />
        </Section>
      )}
      <Section id="vh-more" eyebrow="Other cars" title="Explore our full fleet" alt>
        <ul className="areas-list">
          {VEHICLE_PAGES.filter((x) => x.slug !== v.slug).map((x) => <li key={x.slug}><Link to={`/${x.slug}`}>{x.h1}</Link></li>)}
          <li><Link to="/innova-crysta-rental-bangalore">Innova Crysta rental in Bangalore</Link></li>
          <li><Link to="/tempo-traveller-rental-bangalore">Tempo Traveller rental in Bangalore</Link></li>
          <li><Link to="/bus-rental-bangalore">Bus rental (21, 40 &amp; 50 seater)</Link></li>
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 12. Use-Case Pages */
function UseCaseView({ page }) {
  const u = page.data;
  const f = useFleet();
  const cars = u.filter === 'suv-plus'
    ? f.out.filter((c) => ['suv', 'crysta'].includes(vehicleClass(c.name)))
    : f.out.filter((c) => vehicleClass(c.name) !== 'bus');
  const crumbs = [['Home', '/'], [u.h1, page.path]];
  const waText = `Hi Taxi House, I’d like a quote for ${u.h1.toLowerCase()}.`;
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{ '@type': 'Service', serviceType: u.h1, url: `${BUSINESS.url}${page.path}`, provider: { '@id': `${BUSINESS.url}/#business` } }]}
      hero={{
        eyebrow: u.eyebrow,
        title: u.h1,
        lede: u.lede,
        primary: { to: '/?type=outstation&trip=two-way#book', label: 'Book a cab' },
        secondary: { to: '/outstation-cabs-bangalore', label: 'All outstation routes' },
      }}
      ctaTitle="Plan your trip with us"
      waText={waText}
    >
      <Section id="uc-points" eyebrow="Highlights" title="What’s included">
        <Bullets items={u.points} />
      </Section>
      <Section id="uc-rates" eyebrow="Rates" title="Fleet tariff" alt>
        <DataTable
          caption={`${u.h1} fleet tariff`}
          columns={['Vehicle', 'Seats', 'One way', 'Round trip', 'Driver / day']}
          rows={cars.map((c) => ({
            key: c.id,
            numeric: [2, 3, 4],
            cells: [<strong key="n">{carLabel(c)}</strong>, c.seats, rateCell(c.price_per_km_one_way), rateCell(c.price_per_km), formatINR(c.driver_bata || 300)],
          }))}
        />
      </Section>
    </Shell>
  );
}

/* ================================================================ 13. State & Theme Hubs */
function FilteredRoutesHubView({ page, list, eyebrow, note }) {
  const f = useFleet();
  const sedanOw = f.ow.find((c) => c.key === 'sedan')?.car;
  const sedanRt = f.rt.find((c) => c.key === 'sedan')?.car;
  const crumbs = [['Home', '/'], ['Outstation cabs', '/outstation-cabs-bangalore'], [page.data.h1, page.path]];
  const waText = `Hi Taxi House, I need an outstation cab for ${page.data.h1.toLowerCase()}.`;
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[itemListLd(page.data.h1, list.map((d) => [`Bangalore to ${searchName(d)} cab`, destPath(d)]))]}
      hero={{
        eyebrow,
        title: page.data.h1,
        lede: page.data.lede,
        facts: [['Routes', `${list.length} destinations`], sedanOw && ['One way from', `₹${sedanOw.price_per_km_one_way}/km`], sedanRt && ['Round trip from', `₹${sedanRt.price_per_km}/km`]],
        primary: { to: '/?type=outstation&trip=one-way#book', label: 'Book outstation cab' },
        secondary: { to: '/routes-directory', label: 'All routes directory' },
      }}
      ctaTitle="Ready to travel?"
      waText={waText}
    >
      <Section id="fr-table" eyebrow="All routes & fares" title={`${list.length} destinations from Bangalore`} note={note}>
        <DataTable
          caption={page.data.h1}
          columns={['Destination', 'State', 'Distance', 'Drive time', 'Sedan one-way']}
          rows={list.map((d) => ({
            key: d.slug,
            numeric: [4],
            cells: [
              <Link key="l" to={destPath(d)}>Bangalore to {bothNames(d)}</Link>,
              d.state,
              `${d.km} km`,
              `~${fmtDuration(d.min)}`,
              sedanOw ? formatINR(oneWayFare(sedanOw, d.km)) : '—',
            ],
          }))}
        />
      </Section>
      <Section id="fr-more" eyebrow="Browse more" title="Explore by state or trip theme" alt>
        <ul className="areas-list">
          {STATE_HUBS.map((s) => <li key={s.slug}><Link to={`/${s.slug}`}>{s.h1}</Link></li>)}
          {THEME_HUBS.map((t) => <li key={t.slug}><Link to={`/${t.slug}`}>{t.h1}</Link></li>)}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 14. Multi-City Tour Packages */
function TourPackageView({ page }) {
  const pkg = page.data;
  const f = useFleet();
  const crumbs = [['Home', '/'], ['Outstation cabs', '/outstation-cabs-bangalore'], [pkg.h1, page.path]];
  const waText = `Hi Taxi House, I need a quote for ${pkg.h1}.`;
  const fleetRows = f.out.filter((c) => ['sedan', 'suv', 'crysta', 'tempo'].includes(vehicleClass(c.name)));
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      ldExtra={[{ '@type': 'Service', serviceType: pkg.h1, url: `${BUSINESS.url}${page.path}`, provider: { '@id': `${BUSINESS.url}/#business` } }]}
      hero={{
        eyebrow: pkg.eyebrow,
        title: pkg.h1,
        lede: pkg.note,
        facts: [['Approx. distance', `~${pkg.totalKm} km`], ['Recommended', `${pkg.days} days`], ['Permits', pkg.permit ? 'Actuals' : 'None (KA)']],
        primary: { to: '/?type=outstation&trip=two-way#book', label: 'Book this circuit' },
        secondary: { to: '/contact', label: 'Custom itinerary quote' },
      }}
      ctaTitle="Customise this road trip"
      waText={waText}
    >
      <Section id="tp-itin" eyebrow="Suggested itinerary" title="Day-by-day plan">
        <DataTable
          caption={`${pkg.h1} itinerary`}
          columns={['Day', 'Plan']}
          rows={pkg.itinerary.map(([day, plan]) => ({ key: day, cells: [<strong key="d">{day}</strong>, plan] }))}
        />
      </Section>
      <Section id="tp-fares" eyebrow="Estimated cab cost" title="Estimated round-trip fare by car" alt note={`Based on ~${pkg.totalKm} km over ${pkg.days} days including driver allowance. Tolls, parking${pkg.permit ? ' and interstate permits' : ''} at actuals.`}>
        <DataTable
          caption={`${pkg.h1} fares`}
          columns={['Vehicle', 'Seats', 'Per km', 'Est. total']}
          rows={fleetRows.map((c) => ({
            key: c.id,
            numeric: [2, 3],
            cells: [
              <strong key="n">{carLabel(c)}</strong>,
              `${c.seats}`,
              rateCell(c.price_per_km),
              formatINR(roundTripDays(c, pkg.totalKm / 2, pkg.days)),
            ],
          }))}
        />
      </Section>
      <Section id="tp-more" eyebrow="More circuits" title="Other popular multi-city cab tours">
        <ul className="areas-list">
          {TOUR_PACKAGES.filter((x) => x.slug !== pkg.slug).map((x) => <li key={x.slug}><Link to={`/${x.slug}`}>{x.h1}</Link></li>)}
        </ul>
      </Section>
    </Shell>
  );
}

/* ================================================================ 15. Master Directory */
function DirectoryView({ page }) {
  const all = allProgrammaticPages().filter((p) => p.type !== 'directory');
  const groups = [
    ['Bus Rental Services & Hubs', all.filter((p) => p.type === 'bus-service')],
    ['Outstation Bus Rental Routes', all.filter((p) => p.type === 'bus-route')],
    ['Innova Crysta Outstation Routes', all.filter((p) => p.type === 'innova-route')],
    ['Multi-City Tour Circuits', all.filter((p) => p.type === 'tour-package')],
    ['State & Trip Theme Hubs', all.filter((p) => p.type === 'state-hub' || p.type === 'theme-hub')],
    ['Vehicle & Service Pages', all.filter((p) => p.type === 'vehicle-page' || p.type === 'use-case')],
    ['Railway Stations & Bus Stands', all.filter((p) => p.type === 'transit-hub' || p.type === 'transit-page')],
    ['Tech Parks & IT Corridors', all.filter((p) => p.type === 'tech-hub' || p.type === 'tech-page')],
    ['Hospital Transfers', all.filter((p) => p.type === 'hospital-hub' || p.type === 'hospital-page')],
    ['Bangalore Airport (BLR) to Outstation', all.filter((p) => p.type === 'airport-to-dest')],
    ['Return / Reverse One-Way Cabs to Bangalore', all.filter((p) => p.type === 'reverse-route')],
    ['Additional Airport Taxi Areas', all.filter((p) => p.type === 'extra-airport-area')],
    ['Bengaluru Area to Outstation Combos', all.filter((p) => p.type === 'area-route-combo')],
  ];
  const crumbs = [['Home', '/'], ['Routes directory', page.path]];
  return (
    <Shell
      page={page}
      crumbs={crumbs}
      hero={{
        eyebrow: `${all.length}+ dedicated landing pages`,
        title: 'All routes, buses, transit & airport taxi pages',
        lede: 'Browse every Taxi House Bengaluru service hub, outstation route, return drop, bus rental, airport corridor, railway station, tech park and hospital transfer page.',
        primary: { to: '/?type=outstation&trip=one-way#book', label: 'Book a cab' },
        secondary: { to: '/areas', label: 'All 275 Bengaluru areas' },
      }}
      ctaTitle="Need help choosing a vehicle?"
      waText="Hi Taxi House, I need help planning a trip from Bangalore."
    >
      {groups.map(([label, items], i) => (
        <Section key={label} id={`dir-${i}`} eyebrow={`${items.length} pages`} title={label} alt={i % 2 === 1}>
          <ul className="areas-list">
            {items.map((item) => (
              <li key={item.path}><Link to={item.path}>{item.title.split('|')[0].split('–')[0].trim()}</Link></li>
            ))}
          </ul>
        </Section>
      ))}
    </Shell>
  );
}

/* ================================================================ dispatcher */
export default function ProgrammaticSeoPage() {
  const { pathname } = useLocation();
  const page = findProgrammaticPage(pathname);
  if (!page) return <NotFound />;

  switch (page.type) {
    case 'bus-service': return <BusServiceView key={page.path} page={page} />;
    case 'bus-route': return <BusRouteView key={page.path} page={page} />;
    case 'innova-route': return <InnovaRouteView key={page.path} page={page} />;
    case 'reverse-route': return <ReverseRouteView key={page.path} page={page} />;
    case 'airport-to-dest': return <AirportToDestView key={page.path} page={page} />;
    case 'extra-airport-area': return <ExtraAirportAreaView key={page.path} page={page} />;
    case 'transit-hub': return <TransitHubView key={page.path} page={page} />;
    case 'transit-page': return <TransitDetailView key={page.path} page={page} />;
    case 'tech-hub': return <TechHubView key={page.path} page={page} />;
    case 'tech-page': return <TechDetailView key={page.path} page={page} />;
    case 'hospital-hub': return <HospitalHubView key={page.path} page={page} />;
    case 'hospital-page': return <HospitalDetailView key={page.path} page={page} />;
    case 'area-route-combo': return <AreaRouteComboView key={page.path} page={page} />;
    case 'vehicle-page': return <VehicleView key={page.path} page={page} />;
    case 'use-case': return <UseCaseView key={page.path} page={page} />;
    case 'state-hub': {
      const list = allDestinations().filter((d) => d.state === page.data.state);
      return <FilteredRoutesHubView key={page.path} page={page} list={list} eyebrow={`${page.data.state} · ${list.length} routes`} note={`All routes from central Bengaluru to ${page.data.state}. Tolls, parking${page.data.state !== 'Karnataka' ? ' & interstate permits' : ''} at actuals.`} />;
    }
    case 'theme-hub': {
      const list = page.data.maxKm
        ? allDestinations().filter((d) => d.km <= page.data.maxKm)
        : allDestinations().filter((d) => d.kind === page.data.kind);
      return <FilteredRoutesHubView key={page.path} page={page} list={list} eyebrow={`Curated trips · ${list.length} routes`} note="Indicative one-way sedan fares from central Bengaluru including driver allowance." />;
    }
    case 'tour-package': return <TourPackageView key={page.path} page={page} />;
    case 'directory': return <DirectoryView key={page.path} page={page} />;
    default: return <NotFound />;
  }
}
