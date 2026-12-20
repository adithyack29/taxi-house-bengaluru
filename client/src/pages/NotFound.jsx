import { Link } from 'react-router-dom';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';
import ActionBar from '../components/site/ActionBar';
import Seo from '../components/site/Seo';
import { NOT_FOUND_META } from '../lib/static-meta';

/**
 * Shown for any path that is not a real page. Prerendered to dist/404.html, which Vercel serves
 * with HTTP 404, so search engines drop dead links instead of indexing a copy of the home page.
 */
export default function NotFound() {
  return (
    <>
      <Seo {...NOT_FOUND_META} />
      <SiteHeader tone="white" />
      <main id="main">
        <section className="hero hero--light area-hero" aria-labelledby="nf-title">
          <div className="wrap">
            <p className="eyebrow eyebrow--dot accent-text">Page not found</p>
            <h1 id="nf-title" className="h1 area-hero__title">We couldn't find that page</h1>
            <p className="lede muted area-hero__lede">
              The link may be old or mistyped. These pages cover most trips:
            </p>
            <ul className="chips">
              <li><Link className="chip" to="/#book">Book a cab</Link></li>
              <li><Link className="chip" to="/airport">Airport taxi</Link></li>
              <li><Link className="chip" to="/outstation-cabs-bangalore">Outstation cabs</Link></li>
              <li><Link className="chip" to="/local-taxi-bangalore">Local taxi</Link></li>
              <li><Link className="chip" to="/areas">All areas</Link></li>
              <li><Link className="chip" to="/tariff">Tariff</Link></li>
              <li><Link className="chip" to="/contact">Contact</Link></li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ActionBar />
    </>
  );
}
