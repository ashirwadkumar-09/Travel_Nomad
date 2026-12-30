export type RegionId = 'north' | 'west' | 'south' | 'northeast';

export interface PlacePhotoCard {
  id: string;
  title: string;
  location: string;
  coords: string;
  description: string;
  image: string;
  fallbackImage: string;
}

export interface SpotPin {
  id: string;
  name: string;
  subtitle: string;
  coords: string;
  elevation: string;
  svgKey: string; // matches INDIA_PIN_COORDS
  highlight: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  location: string;
}

export interface StateChapter {
  id: string;
  index: string;
  name: string;
  shortTitle: string;
  region: RegionId;
  regionLabel: string;
  mapStates: string[]; // exact keys in INDIA_STATE_PATHS
  mapCenter: [number, number]; // [x, y] in 800x900 viewBox
  mapScale: number;
  badge?: string;
  coords: string;
  altitude: string;
  bestSeason: string;
  avgTemp: string;
  startingPrice: number;
  duration: string;
  tagline: string;
  lore: string;
  image: string;
  fallbackImage: string;
  gallery: string[];
  swatches: { name: string; hex: string }[];
  spots: SpotPin[];
  itinerary: ItineraryDay[];
  featuredStay: string;
  featuredStayRate: number;
  routeOrder: number;
}

export interface TravelPackage {
  id: string;
  title: string;
  stateId: string;
  stateName: string;
  region: RegionId;
  category: 'north' | 'west' | 'south' | 'northeast' | 'weekend';
  duration: string;
  nights: number;
  price: number;
  inclusions: string[];
  image: string;
  fallbackImage: string;
  rating: string;
  departureNote: string;
  highlights: string[];
  itinerary: { day: string; title: string; detail: string }[];
}

export interface BoutiqueHotel {
  id: string;
  name: string;
  location: string;
  state: string;
  region: RegionId;
  ratePerNight: number;
  style: string;
  rooms: string;
  altitudeOrSetting: string;
  image: string;
  fallbackImage: string;
  description: string;
  amenities: string[];
}

export interface CategoryTile {
  index: string;
  title: string;
  subtitle: string;
  filterKey: string;
  image: string;
  fallbackImage: string;
}

// Verified HTTP 200 Unsplash & Wikimedia photography of authentic Indian destinations
const PHOTO = {
  ladakhHero:
    'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=85',
  ladakhLake:
    'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=1400&q=85',
  himachal:
    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=85',
  uttarakhand:
    'https://images.unsplash.com/photo-1545063914-a1a6ec821c88?auto=format&fit=crop&w=1400&q=85',
  rishikesh:
    'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1400&q=85',
  kashmir:
    'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1400&q=85',
  udaipur:
    'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1400&q=85',
  udaipurLakePalace:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Udaipur_Lake_Palace.jpg/1280px-Udaipur_Lake_Palace.jpg',
  rajasthan:
    'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=85',
  jaipur:
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85',
  desert:
    'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1400&q=85',
  goa:
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85',
  kutch:
    'https://images.unsplash.com/photo-1587295656906-b06dca8f2340?auto=format&fit=crop&w=1400&q=85',
  mp:
    'https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1400&q=85',
  kerala:
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85',
  munnar:
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1400&q=85',
  hampi:
    'https://images.unsplash.com/photo-1609920658906-8223bd289001?auto=format&fit=crop&w=1400&q=85',
  tamilnadu:
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1400&q=85',
  dawkiWiki:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Dawki_River%2C_Meghalaya.jpg/1280px-Dawki_River%2C_Meghalaya.jpg',
  rootBridgeWiki:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg/1280px-Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg',
  tawangWiki:
    'https://upload.wikimedia.org/wikipedia/commons/9/92/TawangMonastery.jpg',
  dzukouWiki:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_%28edit%29.jpg/1280px-Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_%28edit%29.jpg',
  waterfall:
    'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1400&q=85',
  meghalayaAlt:
    'https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?auto=format&fit=crop&w=1400&q=85',
  sikkim:
    'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1400&q=85',
  assam:
    'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1400&q=85',
  arunachalAlt:
    'https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=1400&q=85',
  mistyValley:
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=85',
  peaks:
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=85',
  dramaticPeaks:
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85',
  lushHills:
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85',
  camp:
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1400&q=85',
  bike:
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=85',
  cabin:
    'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85',
  bamboo:
    'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=85',
  luxuryPool:
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85',
  hotelNight:
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=85',
  villa:
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85',
  resort:
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85',
  himalayaHotel:
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85',
  heritageIndia:
    'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=85',
  fortDetail:
    'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1400&q=85',
  monasteryRoad:
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=85',
  tajMahal:
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=85',
};

export interface HeroSlide {
  id: string;
  stateId: string;
  kicker: string;
  displayTop: string;
  displayMain: string;
  coords: string;
  season: string;
  altitude: string;
  avgTemp: string;
  tagline: string;
  subtitle: string;
  image: string;
  fallbackImage: string;
  accentHex: string;
  priceFrom: number;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-ladakh',
    stateId: 'ladakh',
    kicker: 'Union Territory of Ladakh · Northern Frontier',
    displayTop: 'INDIA',
    displayMain: 'LADAKH',
    coords: '33.7595° N · 78.6674° E',
    season: 'MAY – SEP',
    altitude: '4,250 M',
    avgTemp: '6°C / -4°C',
    tagline: 'STILLNESS · ALTITUDE · DISCOVERY',
    subtitle: 'High-altitude cobalt lakes, prayer-flagged passes, and star-filled desert sanctuaries across India’s northern crown.',
    image: PHOTO.ladakhHero,
    fallbackImage: PHOTO.peaks,
    accentHex: '#C8A97E',
    priceFrom: 24999,
  },
  {
    id: 'slide-arunachal',
    stateId: 'arunachal',
    kicker: 'Arunachal Pradesh · Eastern Himalayas',
    displayTop: 'NORTHEAST',
    displayMain: 'TAWANG',
    coords: '27.5861° N · 91.8594° E',
    season: 'OCT – MAY',
    altitude: '3,048 M',
    avgTemp: '5°C / 16°C',
    tagline: 'DAWN · MONASTERIES · CLOUDS',
    subtitle: 'India’s first sunrise spilling over 400-year-old golden gompas, frozen Sela Pass lakes, and Apatani pine valleys.',
    image: PHOTO.tawangWiki,
    fallbackImage: PHOTO.arunachalAlt,
    accentHex: '#D49A5A',
    priceFrom: 28500,
  },
  {
    id: 'slide-meghalaya',
    stateId: 'meghalaya',
    kicker: 'Meghalaya · Abode of Clouds',
    displayTop: 'NORTHEAST',
    displayMain: 'DAWKI',
    coords: '25.1846° N · 92.0180° E',
    season: 'OCT – APR',
    altitude: '1,484 M',
    avgTemp: '14°C / 23°C',
    tagline: 'MIST · ROOTS · EMERALD',
    subtitle: 'Drift across glass-clear emerald rivers, descend to living fig-root bridges, and wake above drifting canyon clouds.',
    image: PHOTO.dawkiWiki,
    fallbackImage: PHOTO.waterfall,
    accentHex: '#9AC8B8',
    priceFrom: 19800,
  },
  {
    id: 'slide-rajasthan',
    stateId: 'rajasthan',
    kicker: 'Rajasthan · Royal Mewar & Thar',
    displayTop: 'WEST INDIA',
    displayMain: 'UDAIPUR',
    coords: '24.5854° N · 73.7125° E',
    season: 'OCT – MAR',
    altitude: '598 M',
    avgTemp: '14°C / 26°C',
    tagline: 'MARBLE · LANTERNS · DUNES',
    subtitle: 'Carved sandstone lake palaces reflected in still twilight waters, opening westward to golden Thar desert camps.',
    image: PHOTO.udaipurLakePalace,
    fallbackImage: PHOTO.udaipur,
    accentHex: '#D49A5A',
    priceFrom: 19500,
  },
  {
    id: 'slide-kerala',
    stateId: 'kerala',
    kicker: 'Kerala · Western Ghats & Coast',
    displayTop: 'SOUTH INDIA',
    displayMain: 'MUNNAR',
    coords: '10.0889° N · 77.0595° E',
    season: 'SEP – MAR',
    altitude: '1,600 M',
    avgTemp: '22°C / 29°C',
    tagline: 'TEA MIST · CANALS · CALM',
    subtitle: 'Glass forest cabins hovering over sculpted emerald tea slopes descending to quiet palm-lined Alleppey lagoons.',
    image: PHOTO.kerala,
    fallbackImage: PHOTO.munnar,
    accentHex: '#C8A97E',
    priceFrom: 18500,
  },
];

export const HERO_DATA = HERO_SLIDES[0];

export const REGIONS: { id: RegionId; index: string; label: string; subtitle: string; firstStateId: string }[] = [
  { id: 'north', index: '01', label: 'North', subtitle: 'Himalayan Passes & Lakes', firstStateId: 'ladakh' },
  { id: 'west', index: '02', label: 'West & Central', subtitle: 'Deserts, Forts & Forests', firstStateId: 'rajasthan' },
  { id: 'south', index: '03', label: 'South', subtitle: 'Backwaters, Ruins & Hills', firstStateId: 'kerala' },
  { id: 'northeast', index: '04', label: 'Northeast', subtitle: 'Cloud States & Valleys', firstStateId: 'meghalaya' },
];

export const STATE_CHAPTERS: StateChapter[] = [
  // ── NORTH INDIA ──
  {
    id: 'ladakh',
    index: '01',
    name: 'Ladakh (UT)',
    shortTitle: 'LADAKH',
    region: 'north',
    regionLabel: 'North India',
    mapStates: ['Ladakh'],
    mapCenter: [245, 105],
    mapScale: 2.3,
    coords: '33.7595° N · 78.6674° E',
    altitude: '4,250 M',
    bestSeason: 'May – Sep',
    avgTemp: '4°C / 16°C',
    startingPrice: 24999,
    duration: '6N / 7D',
    tagline: 'Where high-altitude cobalt mirrors the sky.',
    lore: 'Across Chang La and Khardung La, prayer flags snap above ochre valleys and salt lakes that shift from glacial indigo to burnished gold before dusk.',
    image: PHOTO.ladakhLake,
    fallbackImage: PHOTO.ladakhHero,
    gallery: [PHOTO.ladakhHero, PHOTO.ladakhLake, PHOTO.dramaticPeaks, PHOTO.camp],
    swatches: [
      { name: 'Pangong Slate', hex: '#1E3440' },
      { name: 'Granite Pass', hex: '#4B5054' },
      { name: 'Ochre Drift', hex: '#C8A97E' },
      { name: 'Prayer Gold', hex: '#D49A5A' },
      { name: 'Gompa Clay', hex: '#7A4E32' },
    ],
    spots: [
      { id: 'pangong', name: 'Pangong Tso', subtitle: 'High-Altitude Salt Lake', coords: '33.7595° N · 78.6674° E', elevation: '4,225 M', svgKey: 'pangong', highlight: 'Stargazing shoreline camps with zero light pollution.' },
      { id: 'nubra', name: 'Nubra Valley', subtitle: 'Cold Desert Sand Dunes', coords: '34.6863° N · 77.5673° E', elevation: '3,048 M', svgKey: 'nubra', highlight: 'Double-humped Bactrian camels beneath karakoram walls.' },
      { id: 'hanle', name: 'Hanle Dark Sky', subtitle: 'Astrotourism Reserve', coords: '32.7795° N · 78.9830° E', elevation: '4,500 M', svgKey: 'hanle', highlight: 'India’s first designated dark sky sanctuary.' },
      { id: 'leh', name: 'Leh Town', subtitle: 'Monastic Heart', coords: '34.1526° N · 77.5771° E', elevation: '3,524 M', svgKey: 'leh', highlight: 'Acclimatization alleys, Shanti Stupa, and Ladakhi kitchens.' },
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Leh & Acclimatize', description: 'Private transfer to mud-brick boutique lodge; quiet dusk walk around Shanti Stupa.', location: 'Leh' },
      { day: 2, title: 'Sham Valley & Monasteries', description: 'Indus confluence, Alchi murals, and apricot orchards along the river bend.', location: 'Leh · Alchi' },
      { day: 3, title: 'Khardung La to Nubra', description: 'Cross the high pass into Hunder’s silver dunes and Diskit monastery.', location: 'Nubra Valley' },
      { day: 4, title: 'Shyok Route to Pangong Tso', description: 'Follow the turquoise glacial river straight to the shifting shoreline of Pangong.', location: 'Pangong Tso' },
      { day: 5, title: 'Hanle Observatory Dawn', description: 'Drive deep into Changthang for the clearest Milky Way horizon in India.', location: 'Hanle' },
    ],
    featuredStay: 'The Himalayan Lodge, Leh',
    featuredStayRate: 8500,
    routeOrder: 1,
  },
  {
    id: 'himachal',
    index: '02',
    name: 'Himachal Pradesh',
    shortTitle: 'HIMACHAL',
    region: 'north',
    regionLabel: 'North India',
    mapStates: ['Himachal Pradesh'],
    mapCenter: [266, 184],
    mapScale: 2.9,
    coords: '32.2461° N · 78.0349° E',
    altitude: '3,800 M',
    bestSeason: 'May – Oct',
    avgTemp: '8°C / 18°C',
    startingPrice: 18900,
    duration: '5N / 6D',
    tagline: 'Timber valleys, fossil ridges, and silent gompas.',
    lore: 'From cedar-scented trout rivers in Tirthan to the lunar canyons of Spiti, Himachal holds centuries of cliffside Tibetan heritage.',
    image: PHOTO.himachal,
    fallbackImage: PHOTO.monasteryRoad,
    gallery: [PHOTO.himachal, PHOTO.monasteryRoad, PHOTO.peaks, PHOTO.cabin],
    swatches: [
      { name: 'Spiti Shale', hex: '#2D3439' },
      { name: 'Deodar Pine', hex: '#394A40' },
      { name: 'Chorten Stone', hex: '#B8A892' },
      { name: 'Apricot Glow', hex: '#C8A97E' },
      { name: 'Maroon Robe', hex: '#6C342B' },
    ],
    spots: [
      { id: 'spiti', name: 'Spiti Valley', subtitle: 'Middle Land Desert', coords: '32.2461° N · 78.0349° E', elevation: '3,800 M', svgKey: 'spiti', highlight: 'Fossil villages and stark limestone amphitheaters.' },
      { id: 'keyMonastery', name: 'Key Monastery', subtitle: '11th-Century Gompa', coords: '32.2977° N · 78.0121° E', elevation: '4,166 M', svgKey: 'keyMonastery', highlight: 'Morning butter-tea and chanting overlooking the Spiti basin.' },
      { id: 'jibhi', name: 'Jibhi & Tirthan', subtitle: 'Cedar River Valley', coords: '31.6300° N · 77.3500° E', elevation: '1,600 M', svgKey: 'jibhi', highlight: 'Kath-kuni timber cabins beside glacial cascades.' },
    ],
    itinerary: [
      { day: 1, title: 'Jibhi Cedar Sanctuary', description: 'Check into a riverside stone-and-deodar cabin beneath Jalori Pass.', location: 'Jibhi' },
      { day: 2, title: 'Kinnaur Gorge Drive', description: 'Cliff-carved Himalayan roads tracing the Sutlej river upstream.', location: 'Kalpa' },
      { day: 3, title: 'Tabo to Kaza', description: 'Explore the 1,000-year-old earthen murals of Tabo Monastery.', location: 'Kaza' },
      { day: 4, title: 'Key, Kibber & Langza', description: 'Visit the hilltop gompa and send a postcard from Hikkim post office.', location: 'Spiti' },
      { day: 5, title: 'Chandratal Moon Lake', description: 'Camp beneath high-altitude ridges glowing silver at dusk.', location: 'Chandratal' },
    ],
    featuredStay: 'Tirthan Slate Retreat, Jibhi',
    featuredStayRate: 6200,
    routeOrder: 2,
  },
  {
    id: 'uttarakhand',
    index: '03',
    name: 'Uttarakhand',
    shortTitle: 'UTTARAKHAND',
    region: 'north',
    regionLabel: 'North India',
    mapStates: ['Uttarakhand'],
    mapCenter: [316, 231],
    mapScale: 3.0,
    coords: '30.4872° N · 79.1973° E',
    altitude: '2,680 M',
    bestSeason: 'Mar – Jun · Oct – Nov',
    avgTemp: '11°C / 22°C',
    startingPrice: 13500,
    duration: '4N / 5D',
    tagline: 'Emerald rivers meeting snow-crowned sanctuaries.',
    lore: 'Where morning mist drapes oak ridges above Chopta and the emerald Ganges echoes with twilight brass bells along Rishikesh’s forested ghats.',
    image: PHOTO.uttarakhand,
    fallbackImage: PHOTO.rishikesh,
    gallery: [PHOTO.uttarakhand, PHOTO.rishikesh, PHOTO.mistyValley, PHOTO.peaks],
    swatches: [
      { name: 'Ganga Jade', hex: '#1F3B3A' },
      { name: 'Oak Mist', hex: '#4B5850' },
      { name: 'Cloud Ridge', hex: '#B5AEA1' },
      { name: 'Brass Aarti', hex: '#D49A5A' },
      { name: 'Cedar Bark', hex: '#63432F' },
    ],
    spots: [
      { id: 'chopta', name: 'Chopta Tungnath', subtitle: 'Alpine Meadow Trail', coords: '30.4872° N · 79.1973° E', elevation: '3,680 M', svgKey: 'chopta', highlight: 'Sunrise panorama across Chaukhamba and Nanda Devi.' },
      { id: 'rishikesh', name: 'Rishikesh', subtitle: 'River Gorge Retreat', coords: '30.0869° N · 78.2676° E', elevation: '372 M', svgKey: 'rishikesh', highlight: 'Private riverfront stillness and evening sound rituals.' },
      { id: 'nainital', name: 'Nainital & Kumaon', subtitle: 'Lake District Hills', coords: '29.3919° N · 79.4636° E', elevation: '2,084 M', svgKey: 'nainital', highlight: 'Heritage stone estates surrounded by pine forests.' },
    ],
    itinerary: [
      { day: 1, title: 'Rishikesh Riverbend', description: 'Check in upstream of the town amidst silent sal forest.', location: 'Rishikesh' },
      { day: 2, title: 'Drive to Chopta Meadows', description: 'Follow the Alaknanda gorge into rhododendron ridges.', location: 'Chopta' },
      { day: 3, title: 'Tungnath & Chandrashila', description: 'Dawn ridge hike to 360-degree Himalayan amphitheaters.', location: 'Chandrashila' },
      { day: 4, title: 'Kumaon Tea & Pine', description: 'Slow afternoon overlooking tranquil Naini and Pangot valleys.', location: 'Kumaon' },
      { day: 5, title: 'Sunrise Return', description: 'Quiet riverside breakfast before departure.', location: 'Dehradun' },
    ],
    featuredStay: 'Sattal Forest Lodge, Kumaon',
    featuredStayRate: 5800,
    routeOrder: 3,
  },
  {
    id: 'kashmir',
    index: '04',
    name: 'Jammu & Kashmir',
    shortTitle: 'KASHMIR',
    region: 'north',
    regionLabel: 'North India',
    mapStates: ['Jammu & Kashmir'],
    mapCenter: [213, 133],
    mapScale: 2.85,
    coords: '34.1130° N · 74.8610° E',
    altitude: '2,650 M',
    bestSeason: 'Apr – Oct · Dec – Feb',
    avgTemp: '7°C / 19°C',
    startingPrice: 21500,
    duration: '5N / 6D',
    tagline: 'Carved walnut houseboats and chinar mirrors.',
    lore: 'Mist drifts past cedar shikaras on Dal Lake at sunrise, ascending through pine meadows toward Pahalgam’s glaciers and Gulmarg’s white timber ridges.',
    image: PHOTO.kashmir,
    fallbackImage: PHOTO.dramaticPeaks,
    gallery: [PHOTO.kashmir, PHOTO.dramaticPeaks, PHOTO.peaks, PHOTO.cabin],
    swatches: [
      { name: 'Dal Mirror', hex: '#1B2D36' },
      { name: 'Pine Shadow', hex: '#34473E' },
      { name: 'Walnut Silk', hex: '#9D8364' },
      { name: 'Saffron Mist', hex: '#D49A5A' },
      { name: 'Chinar Rust', hex: '#86422A' },
    ],
    spots: [
      { id: 'dalLake', name: 'Dal Lake', subtitle: 'Cedar Houseboats', coords: '34.1130° N · 74.8610° E', elevation: '1,583 M', svgKey: 'dalLake', highlight: 'Dawn floating flower market and Kashmiri kahwa.' },
      { id: 'gulmarg', name: 'Gulmarg', subtitle: 'Meadow of Flowers', coords: '34.0484° N · 74.3805° E', elevation: '2,650 M', svgKey: 'gulmarg', highlight: 'Apharwat ridge gondola above endless fir forests.' },
      { id: 'pahalgam', name: 'Pahalgam', subtitle: 'Lidder River Valley', coords: '34.0161° N · 75.3150° E', elevation: '2,740 M', svgKey: 'pahalgam', highlight: 'Emerald alpine streams and quiet shepherd trails.' },
    ],
    itinerary: [
      { day: 1, title: 'Srinagar Houseboat Welcome', description: 'Private shikara transfer to a restored cedar-wood houseboat.', location: 'Dal Lake' },
      { day: 2, title: 'Old City & Mughal Terraces', description: 'Shalimar Bagh fountains and saffron artisan studios.', location: 'Srinagar' },
      { day: 3, title: 'Gulmarg Pine Ridges', description: 'Ascend Apharwat peak for sweeping Pir Panjal vistas.', location: 'Gulmarg' },
      { day: 4, title: 'Pahalgam & Betaab Valley', description: 'Walk glacier-fed meadows framed by cedar forests.', location: 'Pahalgam' },
      { day: 5, title: 'Wazwan Farewell', description: 'Private courtyard dinner before morning flight.', location: 'Srinagar' },
    ],
    featuredStay: 'Cedar Heritage Houseboat, Dal Lake',
    featuredStayRate: 8200,
    routeOrder: 4,
  },

  // ── WEST & CENTRAL INDIA ──
  {
    id: 'rajasthan',
    index: '05',
    name: 'Rajasthan',
    shortTitle: 'RAJASTHAN',
    region: 'west',
    regionLabel: 'West India',
    mapStates: ['Rajasthan'],
    mapCenter: [183, 323],
    mapScale: 2.15,
    coords: '24.5854° N · 73.7125° E',
    altitude: '598 M',
    bestSeason: 'Oct – Mar',
    avgTemp: '14°C / 26°C',
    startingPrice: 19500,
    duration: '5N / 6D',
    tagline: 'Marble lake palaces and lantern-lit desert dunes.',
    lore: 'Sandstone ramparts rise directly from shimmering lakes in Udaipur while golden Sam dunes cool under velvet Thar skies around Jaisalmer.',
    image: PHOTO.udaipurLakePalace,
    fallbackImage: PHOTO.udaipur,
    gallery: [PHOTO.udaipurLakePalace, PHOTO.rajasthan, PHOTO.jaipur, PHOTO.desert],
    swatches: [
      { name: 'Indigo Haveli', hex: '#1F2F42' },
      { name: 'Thar Dusk', hex: '#5D4C3E' },
      { name: 'Sandstone', hex: '#C8A97E' },
      { name: 'Marigold Gold', hex: '#D49A5A' },
      { name: 'Terracotta', hex: '#8F4C33' },
    ],
    spots: [
      { id: 'udaipur', name: 'Udaipur', subtitle: 'Lake Pichola Palaces', coords: '24.5854° N · 73.7125° E', elevation: '598 M', svgKey: 'udaipur', highlight: 'Private sunset boat past marble ghats and island pavilions.' },
      { id: 'jaisalmer', name: 'Jaisalmer', subtitle: 'Golden Sam Dunes', coords: '26.9157° N · 70.9083° E', elevation: '225 M', svgKey: 'jaisalmer', highlight: 'Candlelit desert tents and living medieval fort lanes.' },
      { id: 'jodhpur', name: 'Jodhpur', subtitle: 'Blue City Ramparts', coords: '26.2389° N · 73.0243° E', elevation: '231 M', svgKey: 'jodhpur', highlight: 'Mehrangarh sandstone vistas over cobalt old-town roofs.' },
    ],
    itinerary: [
      { day: 1, title: 'Udaipur Lakefront Check-in', description: 'Lantern-lit courtyard arrival overlooking Lake Pichola.', location: 'Udaipur' },
      { day: 2, title: 'City Palace & Craft Studios', description: 'Miniature painting ateliers and private sunset ferry.', location: 'Udaipur' },
      { day: 3, title: 'Ranakpur to Jodhpur', description: 'Intricately carved marble pillars en route to the Blue City.', location: 'Jodhpur' },
      { day: 4, title: 'Jaisalmer Golden Fort', description: 'Explore merchant havelis and Patwon ki Haveli carvings.', location: 'Jaisalmer' },
      { day: 5, title: 'Sam Dunes Under Stars', description: 'Folk musicians around desert firepits and luxury tent stay.', location: 'Thar Desert' },
    ],
    featuredStay: 'Lakefront Courtyard Haveli, Udaipur',
    featuredStayRate: 9800,
    routeOrder: 5,
  },
  {
    id: 'goa',
    index: '06',
    name: 'Goa',
    shortTitle: 'GOA',
    region: 'west',
    regionLabel: 'West India',
    mapStates: ['Goa'],
    mapCenter: [186, 626],
    mapScale: 3.35,
    coords: '15.1400° N · 73.9814° E',
    altitude: '12 M',
    bestSeason: 'Nov – Mar',
    avgTemp: '24°C / 31°C',
    startingPrice: 14999,
    duration: '4N / 5D',
    tagline: 'Quiet laterite cliffs, Latin alleys, and emerald falls.',
    lore: 'Far from crowded north strips, South Goa unfolds in palm-shaded coves, Portuguese pastel lanes of Fontainhas, and thunderous Western Ghat waterfalls.',
    image: PHOTO.goa,
    fallbackImage: PHOTO.bamboo,
    gallery: [PHOTO.goa, PHOTO.bamboo, PHOTO.waterfall, PHOTO.luxuryPool],
    swatches: [
      { name: 'Arabian Dusk', hex: '#18323B' },
      { name: 'Palm Shade', hex: '#2F463B' },
      { name: 'Shell Sand', hex: '#C6B49A' },
      { name: 'Sunset Amber', hex: '#D49A5A' },
      { name: 'Laterite Red', hex: '#8A402E' },
    ],
    spots: [
      { id: 'southGoa', name: 'South Goa Cliffs', subtitle: 'Private Palm Coves', coords: '15.1400° N · 73.9814° E', elevation: '18 M', svgKey: 'southGoa', highlight: 'Silent golden beaches framed by black volcanic boulders.' },
      { id: 'dudhsagar', name: 'Dudhsagar Falls', subtitle: 'Western Ghat Cascade', coords: '15.3144° N · 74.3144° E', elevation: '310 M', svgKey: 'dudhsagar', highlight: 'Four-tiered rainforest cataract on the Goan border.' },
    ],
    itinerary: [
      { day: 1, title: 'South Goa Coastal Villa', description: 'Check into a restored Portuguese bungalow minutes from the cove.', location: 'Palolem' },
      { day: 2, title: 'Fontainhas Latin Quarter', description: 'Guided architectural walk through ochre tiled Panjim alleys.', location: 'Panjim' },
      { day: 3, title: 'Dudhsagar & Spice Estates', description: 'Morning forest trail and organic cardamom plantation lunch.', location: 'Mollem' },
      { day: 4, title: 'Sunset Catamaran & Dinner', description: 'Quiet Arabian Sea sail with chef-grilled coastal fare.', location: 'Agonda' },
      { day: 5, title: 'Slow Coastal Morning', description: 'Fresh filter coffee beneath swaying palms before transfer.', location: 'South Goa' },
    ],
    featuredStay: 'Laterite Cliff Bungalow, Agonda',
    featuredStayRate: 7400,
    routeOrder: 6,
  },
  {
    id: 'gujarat',
    index: '07',
    name: 'Gujarat',
    shortTitle: 'GUJARAT',
    region: 'west',
    regionLabel: 'West India',
    mapStates: ['Gujarat'],
    mapCenter: [121, 437],
    mapScale: 2.35,
    coords: '23.7337° N · 69.8597° E',
    altitude: '45 M',
    bestSeason: 'Nov – Feb',
    avgTemp: '16°C / 28°C',
    startingPrice: 17800,
    duration: '4N / 5D',
    tagline: 'Infinite salt horizons and wild teak sanctuaries.',
    lore: 'Under full moonlight the Great Rann of Kutch turns to a boundless silver mirror, framed by embroidered mud bhungas and Gir’s golden lions.',
    image: PHOTO.kutch,
    fallbackImage: PHOTO.desert,
    gallery: [PHOTO.kutch, PHOTO.desert, PHOTO.heritageIndia, PHOTO.camp],
    swatches: [
      { name: 'Salt Horizon', hex: '#232C35' },
      { name: 'Gir Teak', hex: '#4B4438' },
      { name: 'Rann Chalk', hex: '#DDD4C6' },
      { name: 'Mirror Work', hex: '#C8A97E' },
      { name: 'Ajrakh Earth', hex: '#7C3E2D' },
    ],
    spots: [
      { id: 'kutch', name: 'Rann of Kutch', subtitle: 'White Salt Desert', coords: '23.7337° N · 69.8597° E', elevation: '15 M', svgKey: 'kutch', highlight: 'Moonrise walks over crystalline geometric salt flats.' },
      { id: 'gir', name: 'Gir Forest', subtitle: 'Asiatic Lion Sanctuary', coords: '21.1243° N · 70.8242° E', elevation: '152 M', svgKey: 'gir', highlight: 'Private dawn game drives through dry deciduous teak.' },
      { id: 'somnath', name: 'Somnath Coast', subtitle: 'Arabian Sea Shrine', coords: '20.8880° N · 70.4012° E', elevation: '8 M', svgKey: 'somnath', highlight: 'Centuries-old stone spire where ocean spray meets bell chime.' },
    ],
    itinerary: [
      { day: 1, title: 'Bhuj Artisan Villages', description: 'Meet block-print and copper-bell masters across Hodka.', location: 'Bhuj' },
      { day: 2, title: 'White Rann Sunset', description: 'Twilight walk across endless silver salt flats with Kutchi music.', location: 'Rann of Kutch' },
      { day: 3, title: 'Kala Dungar Ridge', description: 'Panoramic ridge view over the desert meeting the sea.', location: 'Kutch' },
      { day: 4, title: 'Gir Dawn Safari', description: 'Guided naturalist drive tracking wild Asiatic lions.', location: 'Gir Forest' },
      { day: 5, title: 'Somnath Shoreline', description: 'Quiet morning ocean breeze before departing.', location: 'Somnath' },
    ],
    featuredStay: 'White Salt Bhunga Suite, Hodka',
    featuredStayRate: 6900,
    routeOrder: 7,
  },
  {
    id: 'madhya-pradesh',
    index: '08',
    name: 'Madhya Pradesh',
    shortTitle: 'MADHYA PRADESH',
    region: 'west',
    regionLabel: 'Central India',
    mapStates: ['Madhya Pradesh'],
    mapCenter: [293, 395],
    mapScale: 2.15,
    coords: '24.8318° N · 79.9199° E',
    altitude: '283 M',
    bestSeason: 'Oct – Apr',
    avgTemp: '15°C / 29°C',
    startingPrice: 16200,
    duration: '4N / 5D',
    tagline: 'Carved sandstone symphonies and sal-forest tigers.',
    lore: 'The heart of India bridges luminous riverside cenotaphs in Orchha, thousand-year temple friezes in Khajuraho, and misty morning tiger tracks in Bandhavgarh.',
    image: PHOTO.mp,
    fallbackImage: PHOTO.heritageIndia,
    gallery: [PHOTO.mp, PHOTO.heritageIndia, PHOTO.mistyValley, PHOTO.fortDetail],
    swatches: [
      { name: 'Sal Canopy', hex: '#26342D' },
      { name: 'Betwa Stone', hex: '#544A42' },
      { name: 'Carved Frieze', hex: '#C2B094' },
      { name: 'Tiger Amber', hex: '#D49A5A' },
      { name: 'Ochre Fort', hex: '#7E5035' },
    ],
    spots: [
      { id: 'khajuraho', name: 'Khajuraho', subtitle: 'Sculpted Heritage', coords: '24.8318° N · 79.9199° E', elevation: '283 M', svgKey: 'khajuraho', highlight: 'Golden-hour temple silhouettes with zero crowds.' },
      { id: 'bandhavgarh', name: 'Bandhavgarh', subtitle: 'Tiger Reserve', coords: '23.7224° N · 81.0238° E', elevation: '811 M', svgKey: 'bandhavgarh', highlight: 'Highest Royal Bengal tiger density in historic sal forests.' },
      { id: 'orchha', name: 'Orchha', subtitle: 'Riverside Chhatris', coords: '25.3519° N · 78.6403° E', elevation: '218 M', svgKey: 'orchha', highlight: 'Forgotten Bundela domes reflected along the Betwa river.' },
    ],
    itinerary: [
      { day: 1, title: 'Orchha River Chhatris', description: 'Private sunset reflection walk along the quiet Betwa bank.', location: 'Orchha' },
      { day: 2, title: 'Khajuraho Golden Hour', description: 'Art-historian walk through Western Group sandstone spires.', location: 'Khajuraho' },
      { day: 3, title: 'Bandhavgarh Forest Lodge', description: 'Dusk campfire briefing with resident wildlife naturalists.', location: 'Bandhavgarh' },
      { day: 4, title: 'Twin Jeep Safaris', description: 'Dawn mist tracking through bamboo meadows and cliff forts.', location: 'Bandhavgarh' },
      { day: 5, title: 'Morning Birding Walk', description: 'Leisurely breakfast before transfer.', location: 'Jabalpur' },
    ],
    featuredStay: 'Sal Canopy Safari Camp, Bandhavgarh',
    featuredStayRate: 8900,
    routeOrder: 8,
  },

  // ── SOUTH INDIA ──
  {
    id: 'kerala',
    index: '09',
    name: 'Kerala',
    shortTitle: 'KERALA',
    region: 'south',
    regionLabel: 'South India',
    mapStates: ['Kerala'],
    mapCenter: [239, 755],
    mapScale: 2.95,
    coords: '10.0889° N · 77.0595° E',
    altitude: '1,600 M',
    bestSeason: 'Sep – Mar',
    avgTemp: '22°C / 29°C',
    startingPrice: 18500,
    duration: '5N / 6D',
    tagline: 'Emerald tea ridges descending into liquid silver.',
    lore: 'Mist glides across sculptural Munnar tea gardens before tumbling down cardamom slopes to teak kettuvallams drifting through Alleppey’s palm lagoons.',
    image: PHOTO.kerala,
    fallbackImage: PHOTO.munnar,
    gallery: [PHOTO.kerala, PHOTO.munnar, PHOTO.villa, PHOTO.lushHills],
    swatches: [
      { name: 'Backwater Deep', hex: '#1B3532' },
      { name: 'Cardamom Leaf', hex: '#344F3D' },
      { name: 'Coir Rope', hex: '#B49F7E' },
      { name: 'Kasavu Gold', hex: '#C8A97E' },
      { name: 'Malabar Spice', hex: '#6A422B' },
    ],
    spots: [
      { id: 'munnar', name: 'Munnar Tea Hills', subtitle: 'Western Ghat Mist', coords: '10.0889° N · 77.0595° E', elevation: '1,600 M', svgKey: 'munnar', highlight: 'Glass forest cabins hovering above endless emerald tea contours.' },
      { id: 'alleppey', name: 'Alleppey', subtitle: 'Heritage Backwaters', coords: '9.4981° N · 76.3388° E', elevation: '2 M', svgKey: 'alleppey', highlight: 'Private hand-stitched wooden houseboats and village canals.' },
      { id: 'varkala', name: 'Varkala Cliffs', subtitle: 'Red Laterite Coast', coords: '8.7379° N · 76.7163° E', elevation: '28 M', svgKey: 'varkala', highlight: 'Sunset perches towering over quiet crescent Arabian surf.' },
    ],
    itinerary: [
      { day: 1, title: 'Ascend to Munnar', description: 'Check into a glass-walled cabin nestled in misty tea slopes.', location: 'Munnar' },
      { day: 2, title: 'Sunrise Ridge Estate Walk', description: 'Tasting tour through single-origin high-altitude tea gardens.', location: 'Munnar' },
      { day: 3, title: 'Alleppey Private Houseboat', description: 'Cruise shaded canals with freshly caught karimeen meals.', location: 'Alleppey' },
      { day: 4, title: 'Varkala Cliffside Dusk', description: 'Coastal promenade overlooking red cliffs and warm surf.', location: 'Varkala' },
      { day: 5, title: 'Ayurvedic Morning & Depart', description: 'Herbal tea overlooking the palms before Kochi transfer.', location: 'Kochi' },
    ],
    featuredStay: 'Backwater Heritage Villa, Alleppey',
    featuredStayRate: 7200,
    routeOrder: 9,
  },
  {
    id: 'karnataka',
    index: '10',
    name: 'Karnataka',
    shortTitle: 'KARNATAKA',
    region: 'south',
    regionLabel: 'South India',
    mapStates: ['Karnataka'],
    mapCenter: [243, 635],
    mapScale: 2.35,
    coords: '15.3350° N · 76.4600° E',
    altitude: '900 M',
    bestSeason: 'Oct – Mar',
    avgTemp: '19°C / 29°C',
    startingPrice: 14200,
    duration: '4N / 5D',
    tagline: 'Granite empires, coffee fog, and hidden coves.',
    lore: 'Hampi’s sunlit boulder kingdoms glow crimson over the Tungabhadra, balanced by misty shade-grown coffee bungalows in Coorg and quiet cliff coves at Gokarna.',
    image: PHOTO.hampi,
    fallbackImage: PHOTO.lushHills,
    gallery: [PHOTO.hampi, PHOTO.lushHills, PHOTO.goa, PHOTO.cabin],
    swatches: [
      { name: 'Granite Shadow', hex: '#2B2B2E' },
      { name: 'Coffee Shade', hex: '#384639' },
      { name: 'Boulder Warm', hex: '#BC9F7B' },
      { name: 'Ruins Ochre', hex: '#D49A5A' },
      { name: 'Roast Bean', hex: '#5D3A26' },
    ],
    spots: [
      { id: 'hampi', name: 'Hampi Ruins', subtitle: 'Vijayanagara Boulders', coords: '15.3350° N · 76.4600° E', elevation: '467 M', svgKey: 'hampi', highlight: 'Coracle river rides past 15th-century stone chariots.' },
      { id: 'coorg', name: 'Coorg Hills', subtitle: 'Estate Coffee Mist', coords: '12.4244° N · 75.7382° E', elevation: '1,170 M', svgKey: 'coorg', highlight: 'Cloud-draped Kodava estates serving dark single-estate pours.' },
      { id: 'gokarna', name: 'Gokarna Coast', subtitle: 'Quiet Cliff Trails', coords: '14.5479° N · 74.3188° E', elevation: '10 M', svgKey: 'gokarna', highlight: 'Headland hike connecting five secluded golden coves.' },
    ],
    itinerary: [
      { day: 1, title: 'Hampi Boulder Sunrise', description: 'Private heritage walk through Vittala and Virupaksha ruins.', location: 'Hampi' },
      { day: 2, title: 'Tungabhadra Coracle Dusk', description: 'Cross the river by basket boat for glowing sunset cliffs.', location: 'Hampi' },
      { day: 3, title: 'Coorg Coffee Bungalow', description: 'Roastery session amid silver oak and pepper vines.', location: 'Coorg' },
      { day: 4, title: 'Gokarna Headland Trail', description: 'Coastal trek linking Om, Half-Moon, and Paradise beaches.', location: 'Gokarna' },
      { day: 5, title: 'Return with Estate Coffee', description: 'Leisurely morning terrace breakfast.', location: 'Mangalore' },
    ],
    featuredStay: 'Granite Terrace Stay, Hampi',
    featuredStayRate: 5600,
    routeOrder: 10,
  },
  {
    id: 'tamil-nadu',
    index: '11',
    name: 'Tamil Nadu',
    shortTitle: 'TAMIL NADU',
    region: 'south',
    regionLabel: 'South India',
    mapStates: ['Tamil Nadu'],
    mapCenter: [290, 748],
    mapScale: 2.4,
    coords: '12.6208° N · 80.1945° E',
    altitude: '2,133 M',
    bestSeason: 'Oct – Mar',
    avgTemp: '21°C / 30°C',
    startingPrice: 15000,
    duration: '4N / 5D',
    tagline: 'Shore-carved monoliths and misty shola ridges.',
    lore: 'Salt spray strikes Pallava granite at Mahabalipuram while Chettinad’s Burmese-teak mansions and Kodaikanal’s pine lakes preserve timeless southern grace.',
    image: PHOTO.tamilnadu,
    fallbackImage: PHOTO.heritageIndia,
    gallery: [PHOTO.tamilnadu, PHOTO.heritageIndia, PHOTO.mistyValley, PHOTO.villa],
    swatches: [
      { name: 'Bay Slate', hex: '#1B2A32' },
      { name: 'Shola Forest', hex: '#314539' },
      { name: 'Pallava Sand', hex: '#B9A58D' },
      { name: 'Temple Lamp', hex: '#C8A97E' },
      { name: 'Burma Teak', hex: '#6A402A' },
    ],
    spots: [
      { id: 'mahabalipuram', name: 'Mahabalipuram', subtitle: 'Coastal Shore Temple', coords: '12.6208° N · 80.1945° E', elevation: '12 M', svgKey: 'mahabalipuram', highlight: 'Sunrise granite silhouettes washed by Bay of Bengal tide.' },
      { id: 'chettinad', name: 'Chettinad', subtitle: 'Heritage Mansions', coords: '10.1726° N · 78.7745° E', elevation: '110 M', svgKey: 'chettinad', highlight: 'Athangudi tile courtyards and celebrated heirloom cuisine.' },
      { id: 'kodaikanal', name: 'Kodaikanal', subtitle: 'Princess of Hill Stations', coords: '10.2381° N · 77.4892° E', elevation: '2,133 M', svgKey: 'kodaikanal', highlight: 'Eucalyptus fog, quiet lakes, and crisp mountain air.' },
    ],
    itinerary: [
      { day: 1, title: 'Mahabalipuram Shore Dawn', description: 'Private sunrise visit to the sea-facing Pallava temples.', location: 'Mahabalipuram' },
      { day: 2, title: 'Chettinad Mansion Stay', description: 'Tour ornate teak pillars and tile-making family workshops.', location: 'Karaikudi' },
      { day: 3, title: 'Ascend to Kodaikanal', description: 'Wind through Palani pine forests to a misty lake ridge.', location: 'Kodaikanal' },
      { day: 4, title: 'Shola Forest Walk', description: 'Guided cliff walk around Pillar Rocks and pine valleys.', location: 'Kodaikanal' },
      { day: 5, title: 'Filter Coffee Farewell', description: 'Unrushed morning overlook before Madurai departure.', location: 'Madurai' },
    ],
    featuredStay: 'Courtyard Teak Mansion, Chettinad',
    featuredStayRate: 6100,
    routeOrder: 11,
  },

  // ── NORTHEAST INDIA (DEDICATED HIGHLIGHT CIRCUIT) ──
  {
    id: 'meghalaya',
    index: '12',
    name: 'Meghalaya',
    shortTitle: 'MEGHALAYA',
    region: 'northeast',
    regionLabel: 'Northeast India',
    mapStates: ['Meghalaya'],
    mapCenter: [607, 352],
    mapScale: 3.4,
    badge: 'Northeast Highlight',
    coords: '25.2702° N · 91.7323° E',
    altitude: '1,484 M',
    bestSeason: 'Oct – Apr',
    avgTemp: '14°C / 23°C',
    startingPrice: 19800,
    duration: '5N / 6D',
    tagline: 'Living bridges, glass rivers, and clouds underfoot.',
    lore: 'Known as the Abode of Clouds, Meghalaya conceals centuries-old living root bridges woven by Khasi elders, plunging canyon waterfalls, and the crystal emerald Umngot river at Dawki.',
    image: PHOTO.dawkiWiki,
    fallbackImage: PHOTO.waterfall,
    gallery: [PHOTO.dawkiWiki, PHOTO.rootBridgeWiki, PHOTO.waterfall, PHOTO.meghalayaAlt],
    swatches: [
      { name: 'Umngot Glass', hex: '#1E4340' },
      { name: 'Khasi Moss', hex: '#385741' },
      { name: 'Canyon Fog', hex: '#B9BFB8' },
      { name: 'Bamboo Amber', hex: '#C8A97E' },
      { name: 'Root Bark', hex: '#5D4332' },
    ],
    spots: [
      { id: 'dawki', name: 'Dawki · Umngot', subtitle: 'Crystal Emerald River', coords: '25.1846° N · 92.0180° E', elevation: '120 M', svgKey: 'dawki', highlight: 'Boats appear suspended in mid-air above smooth river pebbles.' },
      { id: 'nongriat', name: 'Nongriat Root Bridge', subtitle: 'Double-Decker Living Bridge', coords: '25.2508° N · 91.6719° E', elevation: '450 M', svgKey: 'nongriat', highlight: 'Hand-trained rubber fig roots spanning turquoise plunge pools.' },
      { id: 'cherrapunji', name: 'Cherrapunji', subtitle: 'Nohkalikai Gorge', coords: '25.2702° N · 91.7323° E', elevation: '1,484 M', svgKey: 'cherrapunji', highlight: 'India’s tallest plunge waterfall roaring over deep limestone walls.' },
      { id: 'mawlynnong', name: 'Mawlynnong', subtitle: 'Garden Hamlet', coords: '25.2016° N · 91.9163° E', elevation: '1,210 M', svgKey: 'mawlynnong', highlight: 'Spotless Khasi bamboo pathways overlooking distant plains.' },
    ],
    itinerary: [
      { day: 1, title: 'Guwahati to Shillong Hills', description: 'Umiam Lake sunset overlook and Khasi hearth dinner.', location: 'Shillong' },
      { day: 2, title: 'Cherrapunji & Nohkalikai', description: 'Seven Sisters canyon edges and limestone cave explorations.', location: 'Sohra' },
      { day: 3, title: 'Nongriat Living Root Trail', description: 'Descend 3,000 stone steps to the double-decker root bridge.', location: 'Nongriat' },
      { day: 4, title: 'Dawki Umngot & Mawlynnong', description: 'Morning kayak over crystal water and bamboo-village walk.', location: 'Dawki' },
      { day: 5, title: 'Krang Suri & Return', description: 'Swim in sapphire waterfall pools before scenic exit.', location: 'Jaintia Hills' },
    ],
    featuredStay: 'Cliffside Bamboo Retreat, Dawki',
    featuredStayRate: 5900,
    routeOrder: 12,
  },
  {
    id: 'arunachal',
    index: '13',
    name: 'Arunachal Pradesh',
    shortTitle: 'ARUNACHAL',
    region: 'northeast',
    regionLabel: 'Northeast India',
    mapStates: ['Arunachal Pradesh'],
    mapCenter: [685, 285],
    mapScale: 2.85,
    badge: 'Northeast Highlight',
    coords: '27.5861° N · 91.8594° E',
    altitude: '3,048 M',
    bestSeason: 'Oct – May',
    avgTemp: '5°C / 16°C',
    startingPrice: 28500,
    duration: '6N / 7D',
    tagline: 'India’s first sunrise over golden monastic peaks.',
    lore: 'Beyond the snow-lined arch of Sela Pass lies Tawang, India’s grandest Buddhist monastery, alongside the pine-ringed terraced rice bowls of Apatani Ziro Valley.',
    image: PHOTO.tawangWiki,
    fallbackImage: PHOTO.arunachalAlt,
    gallery: [PHOTO.tawangWiki, PHOTO.arunachalAlt, PHOTO.peaks, PHOTO.monasteryRoad],
    swatches: [
      { name: 'Sela Slate', hex: '#1F2C38' },
      { name: 'Ziro Pine', hex: '#394D3E' },
      { name: 'Mist Cloud', hex: '#C6C3BB' },
      { name: 'Monk Saffron', hex: '#D49A5A' },
      { name: 'Tawang Roof', hex: '#7A3E2A' },
    ],
    spots: [
      { id: 'tawang', name: 'Tawang Monastery', subtitle: '400-Year-Old Gompa', coords: '27.5861° N · 91.8594° E', elevation: '3,048 M', svgKey: 'tawang', highlight: 'Golden sunrise horns echoing over snow-wrapped Eastern Himalayas.' },
      { id: 'sela', name: 'Sela Pass', subtitle: 'High Glacial Gateway', coords: '27.5032° N · 92.1038° E', elevation: '4,170 M', svgKey: 'sela', highlight: 'Frozen turquoise alpine lake framed by prayer flags.' },
      { id: 'ziro', name: 'Ziro Valley', subtitle: 'Apatani Rice Terraces', coords: '27.5449° N · 93.8196° E', elevation: '1,572 M', svgKey: 'ziro', highlight: 'Pine-clad valley famous for acoustic festivals and bamboo craft.' },
    ],
    itinerary: [
      { day: 1, title: 'Guwahati to Dirang Valley', description: 'Follow the Kameng river into apple orchards and hot springs.', location: 'Dirang' },
      { day: 2, title: 'Cross Sela Pass to Tawang', description: 'Pause beside frozen Sela Lake at 4,170 meters elevation.', location: 'Tawang' },
      { day: 3, title: 'Tawang Monastery & Urgelling', description: 'Dawn prayers at the largest monastery in India.', location: 'Tawang' },
      { day: 4, title: 'Bum La & Madhuri Lake', description: 'Drive high mountain switchbacks to serene reflection lakes.', location: 'Bum La' },
      { day: 5, title: 'Ziro Pine Valley Retreat', description: 'Walk traditional Apatani villages and bamboo groves.', location: 'Ziro Valley' },
    ],
    featuredStay: 'Pine Valley Homestay, Ziro',
    featuredStayRate: 4800,
    routeOrder: 13,
  },
  {
    id: 'sikkim',
    index: '14',
    name: 'Sikkim',
    shortTitle: 'SIKKIM',
    region: 'northeast',
    regionLabel: 'Northeast India',
    mapStates: ['Sikkim'],
    mapCenter: [538, 297],
    mapScale: 3.55,
    badge: 'Northeast Highlight',
    coords: '27.3742° N · 88.7634° E',
    altitude: '3,753 M',
    bestSeason: 'Mar – Jun · Oct – Dec',
    avgTemp: '6°C / 17°C',
    startingPrice: 22400,
    duration: '5N / 6D',
    tagline: 'Sacred alpine mirrors beneath Kanchenjunga.',
    lore: 'An organic Himalayan jewel where glacial Tsomgo Lake, wildflower meadows of Yumthang, and cliff-perched Pelling monasteries bow toward the world’s third highest peak.',
    image: PHOTO.sikkim,
    fallbackImage: PHOTO.peaks,
    gallery: [PHOTO.sikkim, PHOTO.peaks, PHOTO.dramaticPeaks, PHOTO.mistyValley],
    swatches: [
      { name: 'Glacial Navy', hex: '#1B2D3A' },
      { name: 'Rhododendron', hex: '#4B4440' },
      { name: 'Snow Ridge', hex: '#D8D6D0' },
      { name: 'Kanchen Gold', hex: '#C8A97E' },
      { name: 'Prayer Vermilion', hex: '#8C4131' },
    ],
    spots: [
      { id: 'tsomgo', name: 'Tsomgo Lake', subtitle: 'Sacred Glacial Mirror', coords: '27.3742° N · 88.7634° E', elevation: '3,753 M', svgKey: 'tsomgo', highlight: 'Color-shifting alpine lake ringed by snow-dusted yak trails.' },
      { id: 'lachung', name: 'Lachung · Yumthang', subtitle: 'Valley of Flowers', coords: '27.6894° N · 88.7429° E', elevation: '3,564 M', svgKey: 'lachung', highlight: 'Hot springs and rhododendron carpets framed by glaciers.' },
      { id: 'pelling', name: 'Pelling', subtitle: 'Kanchenjunga Viewpoint', coords: '27.3000° N · 88.2400° E', elevation: '2,150 M', svgKey: 'pelling', highlight: 'Unobstructed first-light crimson glow on Kanchenjunga.' },
    ],
    itinerary: [
      { day: 1, title: 'Gangtok Hilltop Arrival', description: 'Check into a boutique ridge stay above the Teesta clouds.', location: 'Gangtok' },
      { day: 2, title: 'Tsomgo Glacial Morning', description: 'Permit-led excursion to the sacred lake and mountain shrines.', location: 'Tsomgo Lake' },
      { day: 3, title: 'Lachung Valley Drive', description: 'Trace plunging waterfalls into quiet northern timber hamlets.', location: 'Lachung' },
      { day: 4, title: 'Yumthang Flower Basin', description: 'Walk snowmelt streams surrounded by high Himalayan peaks.', location: 'Yumthang' },
      { day: 5, title: 'Pelling Sunrise View', description: 'Wake to Kanchenjunga reflecting golden dawn above Pemayangtse.', location: 'Pelling' },
    ],
    featuredStay: 'Cloud Crest Lodge, Pelling',
    featuredStayRate: 6400,
    routeOrder: 14,
  },
  {
    id: 'assam',
    index: '15',
    name: 'Assam',
    shortTitle: 'ASSAM',
    region: 'northeast',
    regionLabel: 'Northeast India',
    mapStates: ['Assam'],
    mapCenter: [645, 338],
    mapScale: 2.95,
    badge: 'Northeast Highlight',
    coords: '26.5775° N · 93.1711° E',
    altitude: '150 M',
    bestSeason: 'Nov – Apr',
    avgTemp: '16°C / 27°C',
    startingPrice: 16900,
    duration: '4N / 5D',
    tagline: 'Wild river islands, tall grass rhinos, and amber tea.',
    lore: 'The mighty Brahmaputra braids past dawn elephant safaris in Kaziranga, the serene satra monasteries of Majuli river island, and century-old heritage bungalows in Jorhat.',
    image: PHOTO.assam,
    fallbackImage: PHOTO.munnar,
    gallery: [PHOTO.assam, PHOTO.munnar, PHOTO.mistyValley, PHOTO.resort],
    swatches: [
      { name: 'Brahmaputra Slate', hex: '#233236' },
      { name: 'Assam Tea', hex: '#3D4F36' },
      { name: 'River Silt', hex: '#B3A48D' },
      { name: 'Amber Brew', hex: '#C8A97E' },
      { name: 'Satra Clay', hex: '#714830' },
    ],
    spots: [
      { id: 'kaziranga', name: 'Kaziranga Park', subtitle: 'One-Horned Rhino Haven', coords: '26.5775° N · 93.1711° E', elevation: '70 M', svgKey: 'kaziranga', highlight: 'Misty elephant-grass safaris at sunrise.' },
      { id: 'majuli', name: 'Majuli Island', subtitle: 'World’s Largest River Island', coords: '26.9500° N · 94.1833° E', elevation: '85 M', svgKey: 'majuli', highlight: 'Ancient mask-making monasteries floating along the Brahmaputra.' },
    ],
    itinerary: [
      { day: 1, title: 'Jorhat Heritage Tea Estate', description: 'Check into a restored planter’s bungalow surrounded by lush tea.', location: 'Jorhat' },
      { day: 2, title: 'Ferry to Majuli Island', description: 'Bicycle across bamboo villages and mask-making satras.', location: 'Majuli' },
      { day: 3, title: 'Kaziranga Central Range', description: 'Evening jeep safari through sweeping floodplains and wetlands.', location: 'Kaziranga' },
      { day: 4, title: 'Dawn Elephant Grass Safari', description: 'Spot greater one-horned rhinos and wild water buffalo.', location: 'Kaziranga' },
      { day: 5, title: 'Tea Tasting & Departure', description: 'Private golden-tip brew tasting before Guwahati flight.', location: 'Guwahati' },
    ],
    featuredStay: 'Brahmaputra Tea Bungalow, Jorhat',
    featuredStayRate: 7100,
    routeOrder: 15,
  },
  {
    id: 'nagaland',
    index: '16',
    name: 'Nagaland',
    shortTitle: 'NAGALAND',
    region: 'northeast',
    regionLabel: 'Northeast India',
    mapStates: ['Nagaland'],
    mapCenter: [681, 336],
    mapScale: 3.4,
    badge: 'Northeast Highlight',
    coords: '25.5700° N · 94.0725° E',
    altitude: '2,452 M',
    bestSeason: 'Oct – Mar',
    avgTemp: '12°C / 21°C',
    startingPrice: 23000,
    duration: '5N / 6D',
    tagline: 'Velvet ridge valleys and living tribal heritage.',
    lore: 'Above Kohima’s terraced ridges opens Dzukou Valley—a sweeping emerald amphitheater split by silver streams—while ancient stone morungs echo with Hornbill songs.',
    image: PHOTO.dzukouWiki,
    fallbackImage: PHOTO.mistyValley,
    gallery: [PHOTO.dzukouWiki, PHOTO.mistyValley, PHOTO.camp, PHOTO.dramaticPeaks],
    swatches: [
      { name: 'Ridge Dusk', hex: '#232F2D' },
      { name: 'Bamboo Carpet', hex: '#3E553A' },
      { name: 'Valley Mist', hex: '#BCB9B0' },
      { name: 'Hornbill Gold', hex: '#D49A5A' },
      { name: 'Shawl Crimson', hex: '#7A302B' },
    ],
    spots: [
      { id: 'dzukou', name: 'Dzukou Valley', subtitle: 'Emerald Ridge Sanctuary', coords: '25.5700° N · 94.0725° E', elevation: '2,452 M', svgKey: 'dzukou', highlight: 'Rolling dwarf-bamboo meadows and crystal ravine creeks.' },
      { id: 'kohima', name: 'Kohima · Kisama', subtitle: 'Hornbill Heritage Circuit', coords: '25.6751° N · 94.1086° E', elevation: '1,444 M', svgKey: 'kohima', highlight: 'Angami village walks, woodsmoke kitchens, and December festival.' },
    ],
    itinerary: [
      { day: 1, title: 'Dimapur to Kohima Ridge', description: 'Check into a hillside lodge framing mist-covered Naga peaks.', location: 'Kohima' },
      { day: 2, title: 'Khonoma Green Village', description: 'Walk India’s first conservation village with Angami elders.', location: 'Khonoma' },
      { day: 3, title: 'Trek into Dzukou Valley', description: 'Ascend pine trails opening onto the emerald valley floor.', location: 'Dzukou' },
      { day: 4, title: 'Valley Sunrise & Ridge Camp', description: 'Explore winding glacial streams and wild seasonal lilies.', location: 'Dzukou' },
      { day: 5, title: 'Kisama Heritage Village', description: 'Taste smoked pork, bamboo shoot dishes, and tribal textiles.', location: 'Kohima' },
    ],
    featuredStay: 'Khonoma Ridge Cottage, Kohima',
    featuredStayRate: 5400,
    routeOrder: 16,
  },
  {
    id: 'manipur-mizoram',
    index: '17',
    name: 'Manipur & Mizoram',
    shortTitle: 'MANIPUR · MIZORAM',
    region: 'northeast',
    regionLabel: 'Northeast India',
    mapStates: ['Manipur', 'Mizoram'],
    mapCenter: [658, 392],
    mapScale: 3.1,
    badge: 'Northeast Highlight',
    coords: '24.5597° N · 93.8147° E',
    altitude: '1,465 M',
    bestSeason: 'Oct – Apr',
    avgTemp: '15°C / 24°C',
    startingPrice: 21000,
    duration: '5N / 6D',
    tagline: 'Floating emerald islands and cloud-wrapped blue peaks.',
    lore: 'Circular phumdi islands drift across mirror-still Loktak Lake, sheltering the endangered sangai deer before routes climb south into Mizoram’s tranquil Reiek ridges.',
    image: PHOTO.lushHills,
    fallbackImage: PHOTO.dzukouWiki,
    gallery: [PHOTO.lushHills, PHOTO.dzukouWiki, PHOTO.mistyValley, PHOTO.bamboo],
    swatches: [
      { name: 'Loktak Deep', hex: '#1B3438' },
      { name: 'Phumdi Green', hex: '#39523F' },
      { name: 'Reiek Mist', hex: '#C2C1BA' },
      { name: 'Dawn Amber', hex: '#C8A97E' },
      { name: 'Handloom Rust', hex: '#764330' },
    ],
    spots: [
      { id: 'loktak', name: 'Loktak Lake', subtitle: 'Floating Phumdi Islands', coords: '24.5597° N · 93.8147° E', elevation: '768 M', svgKey: 'loktak', highlight: 'Sunrise canoe glides around Keibul Lamjao floating park.' },
      { id: 'reiek', name: 'Reiek Peak', subtitle: 'Mizoram Cloud Ridge', coords: '23.6947° N · 92.6025° E', elevation: '1,465 M', svgKey: 'reiek', highlight: 'Sweeping sunset panoramas across misty blue Mizo hills.' },
    ],
    itinerary: [
      { day: 1, title: 'Imphal to Loktak Lake', description: 'Check into a lakeview cabin overlooking Sendra island.', location: 'Moirang' },
      { day: 2, title: 'Keibul Lamjao Dawn', description: 'Boat ride searching for rare sangai deer across floating meadows.', location: 'Loktak Lake' },
      { day: 3, title: 'Aizawl Ridge Arrival', description: 'Scenic eastern flight into Mizoram’s serene hillside capital.', location: 'Aizawl' },
      { day: 4, title: 'Reiek Peak Cloud Walk', description: 'Easy forest trek ending above drifting valley fog.', location: 'Reiek' },
      { day: 5, title: 'Mizo Textile Farewell', description: 'Visit handloom weaving cooperatives before departure.', location: 'Aizawl' },
    ],
    featuredStay: 'Sendra Lakeside Pavilion, Loktak',
    featuredStayRate: 5200,
    routeOrder: 17,
  },
];

export const CATEGORY_STRIP: CategoryTile[] = [
  {
    index: '01',
    title: 'EXPEDITIONS',
    subtitle: 'High-altitude passes & treks',
    filterKey: 'north',
    image: PHOTO.dramaticPeaks,
    fallbackImage: PHOTO.peaks,
  },
  {
    index: '02',
    title: 'HERITAGE STAYS',
    subtitle: 'Palaces, forts & havelis',
    filterKey: 'west',
    image: PHOTO.udaipurLakePalace,
    fallbackImage: PHOTO.rajasthan,
  },
  {
    index: '03',
    title: 'NORTHEAST TRAILS',
    subtitle: 'Clouds, living bridges & valleys',
    filterKey: 'northeast',
    image: PHOTO.rootBridgeWiki,
    fallbackImage: PHOTO.waterfall,
  },
  {
    index: '04',
    title: 'CAMP LIVING',
    subtitle: 'Glamping & desert camps',
    filterKey: 'west',
    image: PHOTO.camp,
    fallbackImage: PHOTO.desert,
  },
  {
    index: '05',
    title: 'ROAD TRIPS',
    subtitle: 'Bike circuits & coastal drives',
    filterKey: 'weekend',
    image: PHOTO.bike,
    fallbackImage: PHOTO.monasteryRoad,
  },
];

export const PACKAGES: TravelPackage[] = [
  {
    id: 'pkg-ladakh-circuit',
    title: 'Ladakh High-Pass & Hanle Reserve',
    stateId: 'ladakh',
    stateName: 'Ladakh (UT)',
    region: 'north',
    category: 'north',
    duration: '6N / 7D',
    nights: 6,
    price: 24999,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.ladakhHero,
    fallbackImage: PHOTO.peaks,
    rating: '4.9',
    departureNote: 'Small groups (max 8) · May – Sep departures',
    highlights: ['Pangong Tso stargazing camp', 'Nubra Valley dunes & Diskit', 'Hanle Dark Sky observatory', 'Inner-line permits included'],
    itinerary: [
      { day: 'D1', title: 'Leh Arrival', detail: 'Acclimatization rest at boutique mud-brick lodge.' },
      { day: 'D2', title: 'Sham Valley', detail: 'Alchi murals, Sangam confluence, and local apricot tea.' },
      { day: 'D3', title: 'Khardung La → Nubra', detail: 'Drive across the pass into Hunder silver dunes.' },
      { day: 'D4', title: 'Shyok → Pangong', detail: 'Turquoise canyon approach to lakeside camp.' },
      { day: 'D5–D6', title: 'Hanle Reserve', detail: 'Clear-sky astrophotography night & return to Leh.' },
    ],
  },
  {
    id: 'pkg-arunachal-tawang',
    title: 'Tawang Monastery & Ziro Trail',
    stateId: 'arunachal',
    stateName: 'Arunachal Pradesh',
    region: 'northeast',
    category: 'northeast',
    duration: '6N / 7D',
    nights: 6,
    price: 28500,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.tawangWiki,
    fallbackImage: PHOTO.arunachalAlt,
    rating: '5.0',
    departureNote: 'ILP permit handled · Oct – May departures',
    highlights: ['Sela Pass snow lake (4,170m)', '400-year-old Tawang Monastery', 'Bum La high border route', 'Apatani heritage walk in Ziro'],
    itinerary: [
      { day: 'D1', title: 'Guwahati → Dirang', detail: 'Orchard valleys and mountain hot springs.' },
      { day: 'D2', title: 'Sela Pass → Tawang', detail: 'Snow gates and frozen turquoise Sela Lake.' },
      { day: 'D3', title: 'Monastery Dawn', detail: 'Morning chants, butter lamps, and library tour.' },
      { day: 'D4', title: 'High Lakes Loop', detail: 'Bum La and mirror-still Sangetsar Lake.' },
      { day: 'D5–D6', title: 'Ziro Pine Valley', detail: 'Slow village walks and bamboo homestay.' },
    ],
  },
  {
    id: 'pkg-meghalaya-clouds',
    title: 'Meghalaya Living Bridges & Dawki',
    stateId: 'meghalaya',
    stateName: 'Meghalaya',
    region: 'northeast',
    category: 'northeast',
    duration: '5N / 6D',
    nights: 5,
    price: 19800,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.dawkiWiki,
    fallbackImage: PHOTO.waterfall,
    rating: '4.9',
    departureNote: 'Weekly departures from Guwahati airport',
    highlights: ['Nongriat Double-Decker Root Bridge', 'Glass-clear Umngot River kayak', 'Nohkalikai plunge waterfall', 'Mawlynnong garden hamlet'],
    itinerary: [
      { day: 'D1', title: 'Umiam & Shillong', detail: 'Pine hills, live acoustic cafés, Khasi supper.' },
      { day: 'D2', title: 'Sohra Waterfalls', detail: 'Nohkalikai cliff viewpoints and limestone caves.' },
      { day: 'D3', title: 'Nongriat Trek', detail: 'Guided stone-stair trail to living fig-root bridges.' },
      { day: 'D4', title: 'Dawki Glass River', detail: 'Crystal boat drift & cliffside bamboo retreat.' },
      { day: 'D5', title: 'Krang Suri Exit', detail: 'Sapphire pools before Guwahati transfer.' },
    ],
  },
  {
    id: 'pkg-spiti-monasteries',
    title: 'Spiti Valley & Key Gompa Circuit',
    stateId: 'himachal',
    stateName: 'Himachal Pradesh',
    region: 'north',
    category: 'north',
    duration: '5N / 6D',
    nights: 5,
    price: 18900,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.himachal,
    fallbackImage: PHOTO.monasteryRoad,
    rating: '4.8',
    departureNote: '4x4 SUV expedition · May – Oct',
    highlights: ['11th-century Key Monastery', 'Tabo earthen frescoes', 'Hikkim highest post office', 'Chandratal lakeside camp'],
    itinerary: [
      { day: 'D1', title: 'Shimla → Sangla', detail: 'Cedar gorges entering Kinnaur valley.' },
      { day: 'D2', title: 'Tabo → Kaza', detail: 'Ancient clay gompas framed by fossil cliffs.' },
      { day: 'D3', title: 'Key & Kibber', detail: 'Dawn chanting and high-altitude snow-leopard ridge.' },
      { day: 'D4', title: 'Langza & Komic', detail: 'High village homestay lunch and fossils.' },
      { day: 'D5', title: 'Chandratal Dusk', detail: 'Silver crescent lake under alpine stars.' },
    ],
  },
  {
    id: 'pkg-rajasthan-royal',
    title: 'Udaipur Palaces & Thar Dunes',
    stateId: 'rajasthan',
    stateName: 'Rajasthan',
    region: 'west',
    category: 'west',
    duration: '5N / 6D',
    nights: 5,
    price: 19500,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.udaipurLakePalace,
    fallbackImage: PHOTO.rajasthan,
    rating: '4.9',
    departureNote: 'Private chauffeur · Oct – Mar',
    highlights: ['Lake Pichola heritage haveli', 'Jodhpur Mehrangarh sunrise', 'Jaisalmer golden fort alleys', 'Luxury Sam desert tent dinner'],
    itinerary: [
      { day: 'D1', title: 'Udaipur Arrival', detail: 'Courtyard welcome and sunset lake ferry.' },
      { day: 'D2', title: 'Palace & Ateliers', detail: 'City Palace corridors and miniature art studios.' },
      { day: 'D3', title: 'Blue City Drive', detail: 'Ranakpur marble temples en route to Jodhpur.' },
      { day: 'D4', title: 'Jaisalmer Fort', detail: 'Sandstone merchant havelis and golden hour.' },
      { day: 'D5', title: 'Sam Dunes Camp', detail: 'Acoustic folk music under clear desert skies.' },
    ],
  },
  {
    id: 'pkg-kerala-backwaters',
    title: 'Munnar Mist & Alleppey Backwaters',
    stateId: 'kerala',
    stateName: 'Kerala',
    region: 'south',
    category: 'south',
    duration: '5N / 6D',
    nights: 5,
    price: 18500,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.kerala,
    fallbackImage: PHOTO.munnar,
    rating: '4.9',
    departureNote: 'Private houseboat included · Year-round',
    highlights: ['Glass forest cabin in Munnar', 'Private Kettuvallam cruise', 'Spice plantation table lunch', 'Varkala cliffside dusk'],
    itinerary: [
      { day: 'D1', title: 'Munnar Tea Slopes', detail: 'Check into mist-wrapped estate cabin.' },
      { day: 'D2', title: 'Eravikulam & Tea Walk', detail: 'Single-origin tasting and cloud ridges.' },
      { day: 'D3', title: 'Alleppey Cruise', detail: 'Private teak houseboat with chef-cooked meals.' },
      { day: 'D4', title: 'Varkala Cliffs', detail: 'Golden Arabian sunset above red laterite rocks.' },
      { day: 'D5', title: 'Kochi Departure', detail: 'Fort Kochi heritage stroll before airport.' },
    ],
  },
  {
    id: 'pkg-sikkim-alpine',
    title: 'Sikkim Lakes & Yumthang Valley',
    stateId: 'sikkim',
    stateName: 'Sikkim',
    region: 'northeast',
    category: 'northeast',
    duration: '5N / 6D',
    nights: 5,
    price: 22400,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.sikkim,
    fallbackImage: PHOTO.peaks,
    rating: '4.8',
    departureNote: 'Organic stays · Mar – Jun & Oct – Dec',
    highlights: ['Tsomgo glacial lake excursion', 'Lachung timber hamlet', 'Yumthang flower meadows', 'Kanchenjunga dawn in Pelling'],
    itinerary: [
      { day: 'D1', title: 'Gangtok Arrival', detail: 'Ridge boutique stay above cloud valleys.' },
      { day: 'D2', title: 'Tsomgo & Baba Shrine', detail: 'Alpine mirror lake at 3,753 meters.' },
      { day: 'D3', title: 'Lachung Valley', detail: 'Waterfalls, wooden bridges, quiet hearth dinner.' },
      { day: 'D4', title: 'Yumthang Meadows', detail: 'Glacial streams and wild rhododendron slopes.' },
      { day: 'D5', title: 'Pelling Sunrise', detail: 'Kanchenjunga morning glow & Pemayangtse.' },
    ],
  },
  {
    id: 'pkg-nagaland-dzukou',
    title: 'Dzukou Valley & Kohima Heritage',
    stateId: 'nagaland',
    stateName: 'Nagaland',
    region: 'northeast',
    category: 'northeast',
    duration: '5N / 6D',
    nights: 5,
    price: 23000,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.dzukouWiki,
    fallbackImage: PHOTO.mistyValley,
    rating: '4.9',
    departureNote: 'Hornbill Festival slots open for December',
    highlights: ['Guided Dzukou ridge hike', 'Khonoma green village stay', 'Angami woodsmoke cuisine', 'Traditional textile studios'],
    itinerary: [
      { day: 'D1', title: 'Kohima Hillside', detail: 'Scenic climb from Dimapur into Naga ridges.' },
      { day: 'D2', title: 'Khonoma Village', detail: 'Conservation walk with local community hosts.' },
      { day: 'D3', title: 'Dzukou Valley Trek', detail: 'Open emerald meadows carved by winding streams.' },
      { day: 'D4', title: 'Valley Sunrise', detail: 'Unrushed morning hike back via Viswema trail.' },
      { day: 'D5', title: 'Kisama Heritage', detail: 'Traditional morung architecture & Naga feast.' },
    ],
  },
  {
    id: 'pkg-chopta-weekend',
    title: 'Chopta Tungnath Alpine Escape',
    stateId: 'uttarakhand',
    stateName: 'Uttarakhand',
    region: 'north',
    category: 'weekend',
    duration: '3N / 4D',
    nights: 3,
    price: 13500,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.uttarakhand,
    fallbackImage: PHOTO.rishikesh,
    rating: '4.8',
    departureNote: 'Friday–Monday weekend departures from Delhi/Dehradun',
    highlights: ['Chandrashila 360° peak sunrise', 'Deoria Tal forest reflection lake', 'Boutique oak-ridge glamping', 'Riverside bonfire dinner'],
    itinerary: [
      { day: 'D1', title: 'Rishikesh → Chopta', detail: 'Ganga gorge drive up into pine meadows.' },
      { day: 'D2', title: 'Tungnath & Chandrashila', detail: 'Summit sunrise across Chaukhamba range.' },
      { day: 'D3', title: 'Deoria Tal Reflection', detail: 'Short forest hike and peaceful lake camp.' },
    ],
  },
  {
    id: 'pkg-goa-weekend',
    title: 'South Goa Cliffs & Latin Quarter',
    stateId: 'goa',
    stateName: 'Goa',
    region: 'west',
    category: 'weekend',
    duration: '3N / 4D',
    nights: 3,
    price: 14999,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.goa,
    fallbackImage: PHOTO.bamboo,
    rating: '4.8',
    departureNote: 'Boutique villa stay · Nov – Mar',
    highlights: ['Quiet Agonda cliff bungalow', 'Fontainhas heritage walk', 'Sunset catamaran sail', 'Artisanal spice farm lunch'],
    itinerary: [
      { day: 'D1', title: 'Villa Check-In', detail: 'Private coastal hammock hour and seafood grill.' },
      { day: 'D2', title: 'Fontainhas & Panjim', detail: 'Portuguese pastel lanes and bakeries.' },
      { day: 'D3', title: 'Arabian Dusk Sail', detail: 'Dolphin waters and quiet golden horizon.' },
    ],
  },
  {
    id: 'pkg-hampi-weekend',
    title: 'Hampi Ruins & Boulder Sunsets',
    stateId: 'karnataka',
    stateName: 'Karnataka',
    region: 'south',
    category: 'weekend',
    duration: '3N / 4D',
    nights: 3,
    price: 14200,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.hampi,
    fallbackImage: PHOTO.lushHills,
    rating: '4.9',
    departureNote: 'Curated historian guide included',
    highlights: ['Vittala stone chariot sunrise', 'Coracle ride across Tungabhadra', 'Hippie Island paddy cycling', 'Evening lantern terrace dinner'],
    itinerary: [
      { day: 'D1', title: 'Hampi Heritage Arrival', detail: 'Sunset climb at Matanga Hill boulders.' },
      { day: 'D2', title: 'Royal Enclosure', detail: 'Stone chariot, Lotus Mahal, and stepwells.' },
      { day: 'D3', title: 'River Coracle & Exit', detail: 'Morning river drift past granite shrines.' },
    ],
  },
  {
    id: 'pkg-assam-kaziranga',
    title: 'Kaziranga Safari & Majuli Island',
    stateId: 'assam',
    stateName: 'Assam',
    region: 'northeast',
    category: 'northeast',
    duration: '4N / 5D',
    nights: 4,
    price: 16900,
    inclusions: ['Transfers', 'Stay', 'Breakfast', 'Local Guide'],
    image: PHOTO.assam,
    fallbackImage: PHOTO.munnar,
    rating: '4.8',
    departureNote: 'Private gypsy safari permits · Nov – Apr',
    highlights: ['Kaziranga rhino & elephant safari', 'Majuli monastery river island', 'Jorhat heritage tea bungalow', 'Single-estate brew tasting'],
    itinerary: [
      { day: 'D1', title: 'Jorhat Tea Bungalow', detail: 'Afternoon stroll across colonial tea lawns.' },
      { day: 'D2', title: 'Majuli River Island', detail: 'Country ferry to ancient satras and mask workshops.' },
      { day: 'D3', title: 'Kaziranga Grasslands', detail: 'Dusk wetland safari with wildlife tracker.' },
      { day: 'D4', title: 'Dawn Rhino Range', detail: 'Golden morning fog across tall elephant grass.' },
    ],
  },
];

export const BOUTIQUE_HOTELS: BoutiqueHotel[] = [
  {
    id: 'hotel-leh',
    name: 'The Himalayan Lodge',
    location: 'Leh',
    state: 'Ladakh',
    region: 'north',
    ratePerNight: 8500,
    style: 'Mud-Brick Mountain Sanctuary',
    rooms: '14 Suites',
    altitudeOrSetting: '3,524 M · Indus Valley',
    image: PHOTO.himalayaHotel,
    fallbackImage: PHOTO.ladakhHero,
    description: 'Hand-plastered earthen suites with floor-to-ceiling Stok Kangri views, apricot courtyard fires, and solar-heated timber floors.',
    amenities: ['Stok Kangri View', 'Oxygenated Suites', 'Organic Ladakhi Kitchen', 'Firepit Courtyard'],
  },
  {
    id: 'hotel-dawki',
    name: 'Cliffside Bamboo Retreat',
    location: 'Dawki',
    state: 'Meghalaya',
    region: 'northeast',
    ratePerNight: 5900,
    style: 'Woven Bamboo Cliff Cabin',
    rooms: '8 Cottages',
    altitudeOrSetting: '120 M · Umngot Gorge',
    image: PHOTO.bamboo,
    fallbackImage: PHOTO.dawkiWiki,
    description: 'Locally crafted bamboo pavilions suspended over the crystalline emerald Umngot river with private lantern decks and dawn river mist.',
    amenities: ['Private River Access', 'Khasi Hearth Dining', 'Kayak Launch', 'Cloud Terrace'],
  },
  {
    id: 'hotel-alleppey',
    name: 'Backwater Heritage Villa',
    location: 'Alleppey',
    state: 'Kerala',
    region: 'south',
    ratePerNight: 7200,
    style: 'Restored Nalukettu Timber Villa',
    rooms: '6 Waterfront Villas',
    altitudeOrSetting: '2 M · Vembanad Canal',
    image: PHOTO.villa,
    fallbackImage: PHOTO.kerala,
    description: 'Century-old rosewood veranda overlooking quiet palm lagoons, private canoe jetty, and slow-cooked Malabar coastal tasting menus.',
    amenities: ['Private Canoe Jetty', 'Ayurveda Pavilion', 'Infinity Lagoon Pool', 'Chef Coastal Table'],
  },
  {
    id: 'hotel-udaipur',
    name: 'Lakefront Courtyard Haveli',
    location: 'Udaipur',
    state: 'Rajasthan',
    region: 'west',
    ratePerNight: 9800,
    style: '19th-Century Sandstone Haveli',
    rooms: '12 Heritage Rooms',
    altitudeOrSetting: '598 M · Lake Pichola',
    image: PHOTO.luxuryPool,
    fallbackImage: PHOTO.udaipurLakePalace,
    description: 'Carved jharokha balconies rising directly above shimmering Pichola waters, lit nightly with brass oil lamps and rooftop Aravalli views.',
    amenities: ['Private Sunset Boat', 'Rooftop Dining', 'Carved Marble Tubs', 'Heritage Courtyard'],
  },
  {
    id: 'hotel-ziro',
    name: 'Pine Valley Homestay',
    location: 'Ziro',
    state: 'Arunachal Pradesh',
    region: 'northeast',
    ratePerNight: 4800,
    style: 'Apatani Timber & Pine Lodge',
    rooms: '5 Private Rooms',
    altitudeOrSetting: '1,572 M · Ziro Plateau',
    image: PHOTO.hotelNight,
    fallbackImage: PHOTO.tawangWiki,
    description: 'Intimate pine-clad sanctuary opening directly onto golden terraced rice fields, wood-fired hearths, and warm Apatani hospitality.',
    amenities: ['Rice Terrace View', 'Wood-Fired Hearth', 'Guided Village Walks', 'Homemade Rice Beer'],
  },
  {
    id: 'hotel-munnar',
    name: 'Glass Forest Cabin',
    location: 'Munnar',
    state: 'Kerala',
    region: 'south',
    ratePerNight: 6400,
    style: 'Minimalist Glass Tea Estate Cabin',
    rooms: '7 Forest Cabins',
    altitudeOrSetting: '1,600 M · Western Ghats',
    image: PHOTO.cabin,
    fallbackImage: PHOTO.munnar,
    description: 'Architect-designed cantilevered glass rooms hovering amidst drifting eucalyptus fog and terraced silver-tip tea gardens.',
    amenities: ['Floor-to-Ceiling Glass', 'Private Tea Walk', 'Stargazing Deck', 'Indoor Fireplace'],
  },
];

export const JOURNAL_SHOTS = [
  { label: 'Wide Establishing Shot', spec: '16mm · Dawn Mist', stateId: 'ladakh' },
  { label: 'Following Trail Frame', spec: '35mm · Handheld', stateId: 'meghalaya' },
  { label: 'Monastic Detail Study', spec: '85mm · Warm Incense', stateId: 'arunachal' },
  { label: 'Aerial Valley Sweep', spec: 'Drone · Golden Light', stateId: 'rajasthan' },
];

export const TRUST_METRICS = [
  { value: '98%', label: 'Traveler satisfaction', detail: 'Across 4,200+ verified departures' },
  { value: '20+', label: 'Indian states & UTs', detail: 'Full Seven Sisters & Sikkim coverage' },
  { value: '24/7', label: 'On-ground support', detail: 'Direct local coordinators & permits' },
  { value: '100%', label: 'Transparent INR pricing', detail: 'Zero hidden surcharges or middlemen' },
];

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}
