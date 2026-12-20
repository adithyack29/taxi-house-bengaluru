import { useLocation } from 'react-router-dom';
import NotFound from './NotFound';
import AreaPage from './AreaPage';
import ZonePage from './ZonePage';
import { areaFromPath, zoneFromPath } from '../lib/areas';

/** Catch-all: /taxi-service-in-{slug} renders that area's page, /taxi-service-in-{zone}-bangalore a zone hub; anything else is a 404. */
export default function AreaRoute() {
  const { pathname } = useLocation();
  const zone = zoneFromPath(pathname);
  if (zone) return <ZonePage key={zone.key} zone={zone} />;
  const area = areaFromPath(pathname);
  return area ? <AreaPage key={area.slug} area={area} /> : <NotFound />;
}
