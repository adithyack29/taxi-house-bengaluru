/**
 * Curated, high-intent route & area lists for programmatic SEO pages.
 * Every destination slug exists in data/destinations.json and every pickup area slug exists in data/areas.json.
 * Road distances, drive times, and fares are computed from those verified data files and lib/fares.js.
 */

export const BUS_ROUTE_SLUGS = [
  'mysuru', 'coorg', 'ooty', 'tirupati', 'chikkamagaluru', 'wayanad', 'kodaikanal',
  'hampi', 'dharmasthala', 'kukke-subramanya', 'shravanabelagola', 'mantralayam',
  'puducherry', 'chennai', 'munnar', 'gokarna', 'murudeshwar', 'udupi',
  'sakleshpur', 'yercaud', 'madurai', 'rameswaram', 'nandi-hills', 'shivanasamudra',
  'velankanni',
];

export const INNOVA_ROUTE_SLUGS = [
  'mysuru', 'coorg', 'ooty', 'tirupati', 'chikkamagaluru', 'wayanad', 'kodaikanal',
  'chennai', 'puducherry', 'hampi', 'kabini', 'bandipur', 'sakleshpur', 'dharmasthala',
  'kukke-subramanya', 'udupi', 'sringeri', 'horanadu', 'mangaluru', 'gokarna',
  'murudeshwar', 'munnar', 'kochi', 'alleppey', 'thekkady', 'madurai', 'coimbatore',
  'yercaud', 'yelagiri', 'vellore', 'kanchipuram', 'mahabalipuram', 'tiruvannamalai',
  'nandi-hills', 'shivanasamudra', 'lepakshi', 'puttaparthi', 'mantralayam',
  'badami', 'dandeli', 'belur', 'shravanabelagola', 'hosur', 'salem', 'rameswaram',
];

export const AIRPORT_TO_DEST_SLUGS = [
  'mysuru', 'coorg', 'ooty', 'chikkamagaluru', 'tirupati', 'wayanad', 'hosur',
  'tumakuru', 'mandya', 'ramanagara', 'chikkaballapur', 'nandi-hills', 'kolar',
  'krishnagiri', 'salem', 'vellore', 'chennai', 'puducherry', 'coimbatore',
  'kodaikanal', 'yercaud', 'yelagiri', 'hassan', 'belur', 'sakleshpur', 'kabini',
  'bandipur', 'dharmasthala', 'kukke-subramanya', 'udupi', 'mangaluru', 'sringeri',
  'horanadu', 'shivamogga', 'hampi', 'davanagere', 'hubballi', 'puttaparthi',
  'lepakshi', 'anantapur', 'srirangapatna', 'shivanasamudra', 'br-hills', 'bylakuppe',
  'chitradurga', 'shravanabelagola', 'tiruvannamalai', 'kanchipuram', 'mahabalipuram',
  'mantralayam',
];

/** Top 25 highest-demand Bengaluru pickup areas × 9 OSRM routes in areas.json = 225 verified combo pages. */
export const COMBO_AREA_SLUGS = [
  'whitefield', 'electronic-city', 'hsr-layout', 'koramangala', 'marathahalli',
  'bellandur', 'indiranagar', 'btm-layout', 'jp-nagar', 'jayanagar',
  'hebbal', 'yelahanka', 'sarjapur-road', 'bannerghatta-road', 'banashankari',
  'kanakapura-road', 'kr-puram', 'rajajinagar', 'malleswaram', 'yeshwanthpur',
  'vijayanagar', 'kengeri', 'mahadevapura', 'devanahalli', 'rajarajeshwari-nagar',
];

export const COMBO_ROUTE_SLUGS = [
  'mysuru', 'coorg', 'ooty', 'chikkamagaluru', 'tirupati', 'wayanad',
  'chennai', 'puducherry', 'hampi',
];

/** Zone-specific highway exit notes for area-to-outstation combo pages. */
export const EXIT_CORRIDOR = {
  mysuru: {
    central: 'Head out via Mysuru Road to join the Bengaluru–Mysuru Expressway (NH 275).',
    south: 'Take NICE Road west from Hosur Road / Bannerghatta Road to bypass city traffic straight onto the Bengaluru–Mysuru Expressway.',
    west: 'Quick exit straight onto Mysuru Road and the Bengaluru–Mysuru Expressway via Kengeri and Bidadi.',
    east: 'Cross via the Outer Ring Road or Intermediate Ring Road to NICE Road, joining the Bengaluru–Mysuru Expressway past Kengeri.',
    north: 'Use the Outer Ring Road via Yeshwanthpur to Tumakuru Road and NICE Road down to the Mysuru Expressway.',
  },
  coorg: {
    central: 'Exit along Mysuru Road and the expressway, branching after Srirangapatna towards Kushalnagar and Madikeri.',
    south: 'NICE Road straight to the Mysuru Expressway, continuing past Srirangapatna and Bylakuppe into Kodagu.',
    west: 'Direct start on the Mysuru Expressway through Bidadi and Mandya before climbing to Madikeri.',
    east: 'Outer Ring Road to NICE Road and the Mysuru Expressway; leaving before 6 AM saves 45–60 minutes.',
    north: 'Outer Ring Road / NICE Road west to join the Mysuru corridor, or via Hassan on NH 75 for North Coorg stays.',
  },
  ooty: {
    central: 'Mysuru Expressway to Mysuru Ring Road, then Nanjangud, Gundlupet and Bandipur–Mudumalai (remember the 9 PM–6 AM forest gate closure).',
    south: 'NICE Road to the Mysuru Expressway, continuing south through Nanjangud and Bandipur. Leave by 5–6 AM to cross the ghat in daylight.',
    west: 'Fastest side of the city for the Mysuru Expressway and the Nilgiris highway via Gundlupet.',
    east: 'Connect through NICE Road to Mysuru Expressway; plan a morning start so you enter Bandipur well before 9 PM.',
    north: 'Take the Outer Ring Road or NICE Road to Mysuru Road; early departure helps beat Hebbal and expressway exits.',
  },
  chikkamagaluru: {
    central: 'Exit north-west via Tumakuru Road (NH 48) to Nelamangala, then NH 75 through Hassan and Belur.',
    south: 'NICE Road north-west to Tumakuru Road at Nelamangala, avoiding city junctions before turning onto NH 75.',
    west: 'Shortest connection to Tumakuru Road (NH 48) and the smooth Hassan–Chikmagalur highway.',
    east: 'Outer Ring Road via Hebbal and Yeshwanthpur to NH 48, continuing through Nelamangala and Kunigal.',
    north: 'Join NH 48 west via Yeshwanthpur or Nelamangala for a clean run past Hassan to Chikmagalur.',
  },
  tirupati: {
    central: 'Exit east via Old Madras Road (NH 75) through KR Puram, Hoskote, Kolar, Mulbagal and Chittoor.',
    east: 'Ideal side of Bengaluru for Tirupati — straight out on Old Madras Road via Hoskote and Kolar with zero cross-city driving.',
    north: 'Use the Hennur/Budigere road or STRR to connect to Hoskote and NH 75, skipping city traffic.',
    south: 'Connect east via Outer Ring Road or Sarjapur–Hoskote road to join NH 75 past KR Puram.',
    west: 'Early departure via Mekhri Circle and Old Madras Road gets you past KR Puram before office hours.',
  },
  wayanad: {
    central: 'Mysuru Expressway to Mysuru Ring Road, continuing past Gundlupet through Muthanga / Sultan Bathery into Kalpetta (night ban 9 PM–6 AM).',
    south: 'NICE Road to Mysuru Expressway and south via Gundlupet; ideal for a 5 AM departure to beat the Bandipur forest closure.',
    west: 'Direct access to the Mysuru Expressway and onwards to Nanjangud, Gundlupet and Wayanad.',
    east: 'NICE Road connector to Mysuru Expressway; plan departure so you reach Muthanga checkpost well before 9 PM.',
    north: 'Take the Outer Ring Road and NICE Road to Mysuru Road, leaving early to reach Wayanad by early afternoon.',
  },
  chennai: {
    central: 'Hosur Road (NH 44/48) via Krishnagiri, Vellore and Sriperumbudur, or Old Madras Road via Chittoor and Ranipet.',
    south: 'Shortest exit in Bengaluru — straight onto Hosur Road through Electronic City and Attibele towards Krishnagiri and Vellore.',
    east: 'Old Madras Road (NH 75) via Hoskote and Kolar connects quickly to Chittoor/Ranipet, avoiding Silk Board.',
    north: 'Use the eastern Budigere–Hoskote corridor to reach Old Madras Road, or STRR to Hosur Road.',
    west: 'NICE Road south to Hosur Road (NH 44) skips inner-city bottlenecks on the run to Krishnagiri and Chennai.',
  },
  puducherry: {
    central: 'Hosur Road via Krishnagiri, then either Tiruvannamalai (shorter) or Vellore–Tindivanam (four-lane highway).',
    south: 'Direct exit down Hosur Road past Attibele and Krishnagiri — the fastest side of Bengaluru for Pondicherry.',
    east: 'Sarjapur–Attibele or Hoskote route connects smoothly to NH 44/77 towards Tiruvannamalai and Pondicherry.',
    north: 'Eastern bypass via Hoskote or STRR to Hosur Road keeps you out of central traffic.',
    west: 'NICE Road south straight to Hosur Road past Electronic City towards Krishnagiri and Tiruvannamalai.',
  },
  hampi: {
    central: 'Tumakuru Road (NH 48) through Chitradurga, then NH 50 north straight to Hosapete and Hampi.',
    west: 'Direct start on Tumakuru Road (NH 48) via Yeshwanthpur and Nelamangala for a smooth four-lane highway run.',
    north: 'Quick connection via Yeshwanthpur or Doddaballapur–Nelamangala onto NH 48 towards Chitradurga.',
    south: 'NICE Road north straight to Nelamangala on Tumakuru Road — saves up to an hour versus crossing the city.',
    east: 'Outer Ring Road via Hebbal and Yeshwanthpur to NH 48; early morning starts keep total drive time down.',
  },
};
