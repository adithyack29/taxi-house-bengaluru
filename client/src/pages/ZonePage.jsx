import { Link } from 'react-router-dom';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';
import ActionBar from '../components/site/ActionBar';
import Seo from '../components/site/Seo';
import {
  CtaBand, DataTable, Facts, FaqSection, HeroActions, JsonLd, PageHero,
} from '../components/landing/Blocks';
import { AIRPORT_AREA_SLUGS, airportAreaPath } from '../data/airport-areas';
import { BUSINESS } from '../data/business';
import {
  AIRPORT, areaPath, fmtMin, ZONE_NOTES, zoneAreas, zoneMeta, zonePath, ZONES,
} from '../lib/areas';
import { breadcrumbLd, faqLd, ldGraph } from '../lib/landing';

/** Hub page for one part of the city: every area in it, with airport distance, and how trips start from that side. */
export default function ZonePage({ zone: z }) {
  const meta = zoneMeta(z);
  const list = zoneAreas(z.key);
  const notes = ZONE_NOTES[z.key];
  const name = z.label.replace('Bengaluru', 'Bangalore');
  const nearest = list[0];
  const farthest = list[list.length - 1];
  const crumbs = [['Home', '/'], ['Areas we serve', '/areas'], [`Taxi service in ${name}`, meta.path]];
  const faq = [
    {
      q: `Which areas of ${name} do you cover?`,
      a: `All of them: ${list.length} areas, from ${nearest.name} (${nearest.airport.km} km from the airport) to ${farthest.name} (${farthest.airport.km} km). Pickups are from your door at any hour.`,
    },
    {
      q: `How far is Bangalore airport from ${name}?`,
      a: `Between ${nearest.airport.km} and ${farthest.airport.km} km by road, depending on the area. The table on this page gives the distance for each one.`,
    },
    {
      q: 'Is the airport fare fixed?',
      a: 'Yes. Airport transfers are one fixed fare per car, shown before you book, whatever the traffic. Tolls and parking are paid at actuals.',
    },
    {
      q: 'Can I book a cab right now?',
      a: `Online bookings open 48 hours ahead. For a cab sooner, call or WhatsApp ${BUSINESS.phoneDisplay}: the desk is open 24×7.`,
    },
  ];
  const waText = `Hi Taxi House, I need a cab in ${name}.`;
  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} />
      <JsonLd data={ldGraph(
        breadcrumbLd(crumbs),
        {
          '@type': 'TaxiService', name: `Taxi service in ${name}`, url: `${BUSINESS.url}${meta.path}`,
          provider: { '@id': `${BUSINESS.url}/#business` }, areaServed: list.map((a) => ({ '@type': 'Place', name: `${a.name}, Bengaluru` })),
        },
        faqLd(faq),
      )} />
      <SiteHeader tone="white" />
      <main id="main">
        <PageHero crumbs={crumbs} eyebrow={`${list.length} areas · 24×7`} title={`Taxi service in ${name}`} lede={notes.lede}>
          <Facts items={[['Areas', String(list.length)], ['To the airport', `${nearest.airport.km}–${farthest.airport.km} km`], ['Desk', '24×7']]} />
          <HeroActions primary={{ to: '/#book', label: 'Book a cab' }} waText={waText} />
        </PageHero>
        <section className="section" aria-labelledby="zone-roads">
          <div className="wrap">
            <h2 id="zone-roads" className="h2">Trips from {name}</h2>
            <ul className="ticks ticks--col svc-points">{notes.roads.map((t) => <li key={t.slice(0, 30)}>{t}</li>)}</ul>
          </div>
        </section>
        <section className="section bg-paper-2" aria-labelledby="zone-areas">
          <div className="wrap">
            <h2 id="zone-areas" className="h2">Areas in {name} and their distance to the airport</h2>
            <DataTable
              caption={`Areas in ${name} with road distance to ${AIRPORT.short}`}
              columns={['Area', 'To the airport', 'Clear roads', 'Airport taxi']}
              rows={list.map((a) => ({
                key: a.slug,
                numeric: [1, 2],
                cells: [
                  <Link key="a" to={areaPath(a)}>{a.name}</Link>,
                  `${a.airport.km} km`,
                  `~${fmtMin(a.airport.min)}`,
                  AIRPORT_AREA_SLUGS.has(a.slug) ? <Link key="t" to={airportAreaPath(a.slug)}>Drive times</Link> : '—',
                ],
              }))}
            />
            <p className="muted area-copy">Clear-road times are for light traffic, such as late at night. At peak hours allow up to twice as long.</p>
          </div>
        </section>
        <section className="section" aria-labelledby="zone-more">
          <div className="wrap">
            <h2 id="zone-more" className="h2">Other parts of Bangalore</h2>
            <ul className="chips">
              {ZONES.filter((x) => x.key !== z.key).map((x) => (
                <li key={x.key}><Link className="chip" to={zonePath(x.key)}>{x.label.replace('Bengaluru', 'Bangalore')}</Link></li>
              ))}
              <li><Link className="chip" to="/areas">All areas</Link></li>
              <li><Link className="chip" to="/airport">Airport taxi</Link></li>
              <li><Link className="chip" to="/taxi-rate-per-km-bangalore">Rates per km</Link></li>
            </ul>
          </div>
        </section>
        <section className="section" aria-labelledby="faq-title">
          <FaqSection title="Straight answers" faq={faq} />
          <CtaBand title="Talk to the desk" waText={waText} />
        </section>
      </main>
      <SiteFooter />
      <ActionBar />
    </>
  );
}
