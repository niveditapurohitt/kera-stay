// Model files are used exactly as supplied (public/models/*.glb).
// s = scale, x/z = position on the table. h = relative bottle height (hotspot anchors).
export const MODELS = {
  shampoo: { file: 'models/NEW SHAMPOO 1.glb', h: 1, solo: { s: 2.7, x: 0, z: 0 }, trio: { s: 2, x: 0.25, z: -0.7 } },
  mask: { file: 'models/mask1.glb', h: 0.77, solo: { s: 2.5, x: 0, z: 0 }, trio: { s: 1.1, x: -0.95, z: 1.1 } },
  serum: { file: 'models/serum1.glb', h: 1, solo: { s: 2.7, x: 0, z: 0 }, trio: { s: 1.1, x: 1.4, z: 1 } },
}

export const VIEWS = [
  {
    id: 'shampoo', tab: 'Shampoo', sub: '500 ml', show: ['shampoo'], mode: 'solo',
    facts: [['Size', '500 ml'], ['Hair', 'Treated'], ['Actives', '3']],
    eyebrow: 'Fusion · Professional shampoo', title: 'Ultra Smooth, Deep Repair', vol: '500 ml',
    desc: 'A professional shampoo made for chemically treated hair, labelled as a 10X Protection shampoo and built on argan oil, jojoba seed oil and goji berry.',
    useK: 'Made for', useP: 'Chemically treated hair that needs smoothness and repair.',
    chips: ['Argan oil', 'Jojoba seed oil', 'Goji berry'],
    items: [
      { side: 'r', k: 'Protection', title: '10X Protection', text: 'The pack names it a 10X Protection shampoo for chemically treated hair.', p: 'shampoo', f: 0.84, r: 0.1 },
      { side: 'r', k: 'Actives', title: 'Argan, jojoba, goji', text: 'The three actives are printed in a band across the front label.', p: 'shampoo', f: 0.55, r: 0.165 },
      { side: 'r', k: 'Result', title: 'Ultra smooth, deep repair', text: 'The promise on the front of the bottle, for hair that has been through colour or straightening.', p: 'shampoo', f: 0.24, r: 0.165 },
    ],
  },
  {
    id: 'mask', tab: 'Hair Mask', sub: '500 ml', show: ['mask'], mode: 'solo',
    facts: [['Size', '500 ml'], ['Leave on', '5–10 min'], ['Use', '1–2× weekly']],
    eyebrow: 'Fusion · Nourishing hair mask', title: 'Hydrate. Strengthen. Revitalize.', vol: '500 ml · 16.9 fl. oz',
    desc: 'A luxurious hair treatment enriched with argan oil, jojoba seed oil and goji berry extract. It conditions deeply, reduces frizz and restores natural shine.',
    useK: 'How to use', useP: 'Apply to clean, damp hair, focusing on mid-lengths and ends. Leave on for 5 to 10 minutes, then rinse thoroughly.',
    chips: ['Keratin', 'Silk protein', 'Aloe vera'],
    items: [
      { side: 'r', k: 'Condition', title: 'Deep conditioning', text: 'Helps repair, strengthen and revitalize hair, leaving it soft, smooth and healthy.', p: 'mask', f: 0.82, r: 0.47 },
      { side: 'r', k: 'Frizz and shine', title: 'Less frizz, more shine', text: 'Reduces frizz and brings back natural shine.', p: 'mask', f: 0.52, r: 0.5 },
      { side: 'r', k: 'Frequency', title: '1 to 2 times a week', text: 'For best results, use once or twice every week.', p: 'mask', f: 0.2, r: 0.5 },
    ],
  },
  {
    id: 'serum', tab: 'Hair Serum', sub: '50 ml', show: ['serum'], mode: 'solo',
    facts: [['Size', '50 ml'], ['Dose', '1–2 pumps'], ['Rinse', 'No']],
    eyebrow: 'Fusion · Professional hair serum', title: 'Silky Smooth Shine', vol: '50 ml',
    desc: 'A lightweight professional serum that instantly smoothens frizz, adds silky shine and improves manageability without weighing hair down.',
    useK: 'How to use', useP: 'Apply 1 to 2 pumps to damp or dry hair, focusing on mid-lengths and ends. Do not rinse.',
    chips: ['All hair types', 'Non-sticky', 'Non-greasy'],
    items: [
      { side: 'r', k: 'Shine', title: 'Silky smooth shine', text: 'Adds a glossy finish to the lengths and ends.', p: 'serum', f: 0.86, r: 0.12 },
      { side: 'r', k: 'Control', title: 'Frizz and flyaway control', text: 'Smoothens frizz at once and improves manageability.', p: 'serum', f: 0.54, r: 0.125 },
      { side: 'r', k: 'Feel', title: 'Non-sticky, non-greasy', text: 'Lightweight, and suitable for all hair types.', p: 'serum', f: 0.22, r: 0.125 },
    ],
  },
  {
    id: 'ritual', tab: 'Full ritual', sub: '3 steps', show: ['shampoo', 'mask', 'serum'], mode: 'trio',
    facts: [['Products', '3'], ['Steps', '3'], ['Actives', '3']],
    eyebrow: 'The Fusion collection', title: 'The Fusion Ritual', vol: 'Shampoo · Mask · Serum',
    desc: 'Three products built around the same actives: argan oil, jojoba seed oil and goji berry. Use them in this order.',
    useK: 'Best results', useP: 'The serum label recommends using it with Kera Stay Professional Shampoo and Hair Mask.',
    chips: ['Argan oil', 'Jojoba seed oil', 'Goji berry'],
    items: [
      { side: 'r', k: 'Step 1', title: 'Cleanse', text: 'Professional Shampoo, 500 ml. Ultra smooth, deep repair for chemically treated hair.', p: 'shampoo', f: 0.9, r: 0.08 },
      { side: 'l', k: 'Step 2', title: 'Nourish', text: 'Hair Mask, 500 ml. Leave on for 5 to 10 minutes, then rinse.', p: 'mask', f: 0.85, r: 0.45 },
      { side: 'r', k: 'Step 3', title: 'Finish', text: 'Hair Serum, 50 ml. 1 to 2 pumps on mid-lengths and ends. Do not rinse.', p: 'serum', f: 0.8, r: 0.12 },
    ],
  },
]

// ---------- Collection section ----------
// Product cards and local product detail routes.
export const SHOW_PRICE = true // set to false to hide prices in the Collection cards
export const COLLECTION = [
  {
    key: 'shampoo', no: '01', name: 'Fusion Nourishing Shampoo', size: '500 ml',
    slug: 'fusion-nourishing-shampoo',
    tagline: 'Daily cleanse, weightless finish',
    info: 'Ultra smooth, deep repair for chemically treated hair, with argan oil, jojoba seed oil and goji berry.',
    price: '₹799', amount: 799,
  },
  {
    key: 'mask', no: '02', name: 'Fusion Nourishing Hair Mask', size: '500 ml',
    slug: 'fusion-nourishing-hair-mask',
    tagline: 'Deep repair, once a week',
    info: 'Conditions deeply, reduces frizz and restores shine. Leave on 5 to 10 minutes, then rinse.',
    price: '₹1,199', amount: 1199,
  },
  {
    key: 'serum', no: '03', name: 'Fusion Nourishing Hair Serum', size: '50 ml',
    slug: 'fusion-nourishing-hair-serum',
    tagline: 'Strength while you sleep',
    info: 'Lightweight and non-greasy. Smooths frizz and adds silky shine. 1 to 2 pumps, no rinse.',
    price: '₹1,099', amount: 1099,
  },
]
export const RITUAL_PRICE = '₹3,097'
export const formatINR = (n) => '₹' + n.toLocaleString('en-IN')

export const ACTIVES = [
  ['Argan oil', 'A conditioning oil that helps hair feel soft and look glossy. Listed in the mask and printed on the shampoo.'],
  ['Jojoba seed oil', 'A light oil used to smooth the hair surface and help reduce frizz without a heavy feel.'],
  ['Goji berry', 'The third active on the front label, included as goji berry extract in the hair mask.'],
]

export const STEPS = [
  ['Shampoo', 'Professional · 500 ml', 'Ultra smooth, deep repair. A professional shampoo for chemically treated hair, labelled as a 10X Protection shampoo.'],
  ['Nourishing Hair Mask', '500 ml · 16.9 fl. oz', 'Apply to clean, damp hair, focusing on mid-lengths and ends. Leave on for 5 to 10 minutes, then rinse thoroughly. Use 1 to 2 times per week.'],
  ['Professional Hair Serum', '50 ml', 'Apply 1 to 2 pumps to damp or dry hair, focusing on mid-lengths and ends. Do not rinse.'],
]

export const modelUrl = (file) => import.meta.env.BASE_URL + encodeURI(file)
