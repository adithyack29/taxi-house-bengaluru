"""
Adds service areas to client/src/data/areas.json without rebuilding the whole file
(build-areas.py needs the original groups.json / geo.json, which are not kept in the repo).

Same method as build-areas.py: coordinates from OpenStreetMap Nominatim, road distance/time from the
public OSRM table service to KIA airport, the city centre and every route in data/fares.json.
"Nearby" links are recomputed for every area, so existing pages also link to the new ones.

Usage: python scripts/add-areas.py
Edit NEW below; areas whose slug already exists are skipped.
"""
import importlib.util
import json
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

client = Path(__file__).resolve().parent.parent
out = client / 'src/data/areas.json'
areas = json.loads(out.read_text(encoding='utf-8'))
fares = json.loads((client / 'src/data/fares.json').read_text(encoding='utf-8'))
UA = {'User-Agent': 'area-page-builder/1.0 (one-off batch)'}

# Reuse slugify / zone / hav from build-areas.py without running it.
src = (client / 'scripts/build-areas.py').read_text(encoding='utf-8')
helpers = src[src.index('CENTRE ='):src.index('areas, skipped, flagged')]
ns = {'fares': fares}
exec('import math, re\n' + helpers.replace('DESTS = [', 'DESTS_ = ['), ns)
slugify, zone, hav, CENTRE, AIRPORT = ns['slugify'], ns['zone'], ns['hav'], ns['CENTRE'], ns['AIRPORT']
DESTS = [('airport', AIRPORT), ('centre', CENTRE)] + [
    (r['slug'], tuple(map(float, r['coord'].split(',')))) for r in fares['routes']]

# name, Nominatim query, sub-areas shown on the page
NEW = [
    ('Koramangala', 'Koramangala, Bengaluru', ['Koramangala 1st Block', 'Koramangala 4th Block', 'Koramangala 5th Block', 'Koramangala 6th Block', 'Koramangala 8th Block', 'ST Bed Layout']),
    ('Mahadevapura', 'Mahadevapura, Bengaluru', ['ITPL Main Road', 'Phoenix Marketcity']),
    ('Frazer Town', 'Frazer Town, Bengaluru', ['Pulikeshi Nagar', 'Cox Town']),
    ('Banaswadi', 'Banaswadi, Bengaluru', ['OMBR Layout', 'Kammanahalli']),
    ('Kudlu Gate', 'Kudlu Gate, Bengaluru', ['Kudlu', 'Hosa Road']),
    ('Silk Board', 'Central Silk Board, Bengaluru', ['Madiwala', 'BTM 1st Stage']),
    ('Vidyaranyapura', 'Vidyaranyapura, Bengaluru', ['Doddabettahalli', 'MS Palya']),
    ('Sadashivanagar', 'Sadashivanagar, Bengaluru', ['Bhashyam Circle', 'Palace Orchards']),
    ('Manyata Tech Park', 'Manyata Tech Park, Bengaluru', ['Nagawara', 'Thanisandra Main Road']),
    ('Anekal', 'Anekal, Karnataka', []),
    ('Yadavanahalli', 'Yadavanahalli, Anekal, Karnataka', []),
]
NEW = [n for n in NEW if slugify(n[0]) not in {a['slug'] for a in areas}]


def geocode(q):
    url = 'https://nominatim.openstreetmap.org/search?' + urllib.parse.urlencode(
        {'q': q, 'format': 'jsonv2', 'limit': 1, 'countrycodes': 'in'})
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20) as r:
        res = json.load(r)
    time.sleep(1.1)
    return (float(res[0]['lat']), float(res[0]['lon']), res[0]['display_name'][:90]) if res else None


added = []
for name, q, subs in NEW:
    g = geocode(q)
    if not g:
        print(f'SKIP {name}: no coordinates')
        continue
    p = (g[0], g[1])
    if hav(CENTRE, p) > 48:
        print(f'SKIP {name}: {hav(CENTRE, p):.0f} km from centre ({g[2]})')
        continue
    print(f'{name:22} {p[0]:.5f},{p[1]:.5f}  {g[2]}')
    added.append({'slug': slugify(name), 'name': name, 'subs': subs, 'lat': p[0], 'lng': p[1], 'zone': zone(p)})

if not added:
    sys.exit('nothing to add')

dest_str = ';'.join(f'{lng},{lat}' for _, (lat, lng) in DESTS)
coords = ';'.join(f"{a['lng']},{a['lat']}" for a in added) + ';' + dest_str
n = len(added)
url = (f'https://router.project-osrm.org/table/v1/driving/{coords}'
       f'?sources={";".join(map(str, range(n)))}'
       f'&destinations={";".join(map(str, range(n, n + len(DESTS))))}&annotations=distance,duration')
with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
    t = json.load(r)
assert t.get('code') == 'Ok', t
for a, dist_row, dur_row in zip(added, t['distances'], t['durations']):
    a['routes'] = {}
    for (key, _), d, s in zip(DESTS, dist_row, dur_row):
        if d is None:
            continue
        val = {'km': round(d / 1000), 'min': round(s / 60)}
        if key in ('airport', 'centre'):
            a[key] = val
        else:
            a['routes'][key] = val

areas += [a for a in added if a.get('airport')]
for a in areas:
    others = sorted((hav((a['lat'], a['lng']), (b['lat'], b['lng'])), b['slug']) for b in areas if b is not a)
    a['nearby'] = [s for d, s in others[:6]]
    a['lat'] = round(a['lat'], 5)
    a['lng'] = round(a['lng'], 5)

slugs = [a['slug'] for a in areas]
assert len(slugs) == len(set(slugs)), 'duplicate slugs'
out.write_text(json.dumps(areas, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f'added {len(added)}; areas.json now has {len(areas)} areas')
