const IMG = 'https://images.unsplash.com'

/** Build a responsive, auto-formatted Unsplash URL */
export const img = (id, w = 1400, q = 74) =>
  `${IMG}/${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const srcSet = (id, widths = [640, 960, 1400, 1920]) =>
  widths.map((w) => `${img(id, w)} ${w}w`).join(', ')

/** Plain, maximally cacheable variant used as a retry when the responsive URL fails. */
export const imgFallback = (id, w = 1200) => `${IMG}/${id}?fit=crop&w=${w}&q=72&fm=jpg`

/* ---------------- Navigation ---------------- */
export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Our Services', href: '#services' },
  { label: 'Design Gallery', href: '#gallery' },
  { label: 'Projects', href: '#projects' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/* ---------------- Hero ---------------- */
export const hero = {
  image: 'photo-1618221195710-dd6b41faaea6',
  eyebrow: 'Interior Architecture & Design',
  title: 'Spaces That Tell Your Story.',
  subtitle: 'We transform ordinary spaces into extraordinary living experiences.',
  stats: [
    { value: 240, suffix: '+', label: 'Homes delivered' },
    { value: 18, suffix: '', label: 'Years of practice' },
    { value: 12, suffix: '', label: 'Cities' },
  ],
}

/* ---------------- Services ---------------- */
export const services = [
  {
    n: '01',
    title: 'Full Home Interiors',
    desc: 'Turnkey homes designed from the first sketch to the final styled shelf.',
    image: 'photo-1600210492486-724fe5c67fb0',
    tags: ['Design', 'Execution', 'Styling'],
    note: 'From ₹8.5L',
  },
  {
    n: '02',
    title: 'Modular Kitchens',
    desc: 'Precision-engineered kitchens with soft-close hardware and honed stone.',
    image: 'photo-1556911220-bff31c812dba',
    tags: ['Ergonomics', 'Storage', 'Stone'],
    note: 'From ₹2.4L',
  },
  {
    n: '03',
    title: 'Living Room Design',
    desc: 'Rooms built around conversation, light and the way you actually live.',
    image: 'photo-1616486338812-3dadae4b4ace',
    tags: ['Layout', 'Lighting', 'Layering'],
    note: 'From ₹1.8L',
  },
  {
    n: '04',
    title: 'Bedroom Interiors',
    desc: 'Quiet, textural retreats — joinery, linen, and light that dims right.',
    image: 'photo-1616594039964-ae9021a400a0',
    tags: ['Joinery', 'Textiles', 'Calm'],
    note: 'From ₹1.6L',
  },
  {
    n: '05',
    title: 'Wardrobe Design',
    desc: 'Walk-ins and built-ins tailored to the exact rhythm of your wardrobe.',
    image: 'photo-1631679706909-1844bbd07221',
    tags: ['Bespoke', 'Storage', 'Finishes'],
    note: 'From ₹95K',
  },
  {
    n: '06',
    title: 'Office Interiors',
    desc: 'Workspaces that employees photograph instead of tolerating.',
    image: 'photo-1497366754035-f200968a6e72',
    tags: ['Commercial', 'Acoustics', 'Brand'],
    note: 'On request',
  },
  {
    n: '07',
    title: 'Home Renovation',
    desc: 'Structural, plumbing and layout changes handled by one accountable team.',
    image: 'photo-1586023492125-27b2c045efd7',
    tags: ['Civil', 'MEP', 'Restoration'],
    note: 'From ₹6.2L',
  },
  {
    n: '08',
    title: 'Luxury Interior Design',
    desc: 'Signature projects with commissioned art, joinery and imported surfaces.',
    image: 'photo-1600607687939-ce8a6c25118c',
    tags: ['Art-led', 'Imported', 'Signature'],
    note: 'By invitation',
  },
]

/* ---------------- Gallery (Pinterest-style) ---------------- */
export const gallery = [
  { image: 'photo-1600585154340-be6161a56a0c', title: 'Warm Modern Living', place: 'Bandra, Mumbai', span: 'tall' },
  { image: 'photo-1556909114-f6e7ad7d3136', title: 'Stone & Brass Kitchen', place: 'Koramangala', span: 'short' },
  { image: 'photo-1502005229762-cf1b2da7c5d6', title: 'Quiet Bedroom', place: 'Jubilee Hills', span: 'mid' },
  { image: 'photo-1600121848594-d8644e57abab', title: 'Sculptural Stair', place: 'Alibaug Villa', span: 'tall' },
  { image: 'photo-1600566753086-00f18fb6b3ea', title: 'Terrazzo Bath', place: 'Panchshil', span: 'mid' },
  { image: 'photo-1493809842364-78817add7ffb', title: 'Compact & Calm', place: 'Powai 1BHK', span: 'short' },
  { image: 'photo-1615529182904-14819c35db37', title: 'Reading Corner', place: 'Lucknow', span: 'mid' },
  { image: 'photo-1600607687920-4e2a09cf159d', title: 'Dining in Oak', place: 'Gurugram', span: 'tall' },
  { image: 'photo-1521782462922-9318be1cfd04', title: 'Layered Neutrals', place: 'Kolkata', span: 'short' },
  { image: 'photo-1595526114035-0d45ed16cfbf', title: 'Guest Suite', place: 'Pune', span: 'mid' },
]

/* ---------------- Projects ---------------- */
export const projects = [
  {
    name: 'The Amber House',
    location: 'Alibaug, Maharashtra',
    type: '4BHK Villa',
    style: 'Warm Minimalism',
    year: '2024',
    image: 'photo-1600607687939-ce8a6c25118c',
    wide: 'photo-1600585154340-be6161a56a0c',
    blurb:
      'A sea-facing villa stripped back to lime plaster, cane and teak — with a courtyard that catches the afternoon light.',
  },
  {
    name: 'Casa Verano',
    location: 'Bandra West, Mumbai',
    type: '3BHK Apartment',
    style: 'Quiet Contemporary',
    year: '2024',
    image: 'photo-1600210492486-724fe5c67fb0',
    wide: 'photo-1616486338812-3dadae4b4ace',
    blurb:
      'A compact city apartment opened into one fluid living spine, with joinery that hides everything a family owns.',
  },
  {
    name: 'Villa Serein',
    location: 'Jubilee Hills, Hyderabad',
    type: '5BHK Villa',
    style: 'Modern Mediterranean',
    year: '2023',
    image: 'photo-1600566753086-00f18fb6b3ea',
    wide: 'photo-1600121848594-d8644e57abab',
    blurb:
      'Lime-washed walls, arched thresholds and a stone kitchen at the heart of a home built for long dinners.',
  },
  {
    name: 'The Quiet Loft',
    location: 'Koramangala, Bengaluru',
    type: '2BHK Loft',
    style: 'Japandi',
    year: '2023',
    image: 'photo-1616594039964-ae9021a400a0',
    wide: 'photo-1502005229762-cf1b2da7c5d6',
    blurb:
      'Six hundred square feet of restraint: paper lighting, low profiles, and one remarkable window.',
  },
]

/* ---------------- How it works ---------------- */
export const steps = [
  {
    n: '01',
    title: 'Share Your Vision',
    desc: 'A 30-minute call about your home, your habits and how you want mornings to feel.',
    icon: 'MessageSquare',
    detail: 'Free · Online or in-studio',
  },
  {
    n: '02',
    title: 'Meet Our Designers',
    desc: 'You are paired with a lead designer and a project architect who stay with you start to finish.',
    icon: 'Users',
    detail: 'Within 48 hours',
  },
  {
    n: '03',
    title: 'Visualize Your Dream Home',
    desc: 'Photoreal 3D walkthroughs, material boards and a fixed, itemised quote before a single nail.',
    icon: 'Compass',
    detail: '3D + BOQ in 10 days',
  },
  {
    n: '04',
    title: 'Transform Your Space',
    desc: 'One accountable team executes, inspects and hands over — dusted, styled and move-in ready.',
    icon: 'Sparkles',
    detail: '45–90 days typical',
  },
]

/* ---------------- Why choose us ---------------- */
export const reasons = [
  {
    title: 'Experienced designers',
    desc: 'Every project is led by a designer with 8+ years in residential interiors.',
    icon: 'PenTool',
  },
  {
    title: 'Personalized designs',
    desc: 'No catalogues. Each plan starts from your floor plate and your routine.',
    icon: 'Fingerprint',
  },
  {
    title: 'Premium materials',
    desc: 'BWP-grade ply, branded hardware and surfaces we would use in our own homes.',
    icon: 'Layers',
  },
  {
    title: 'Transparent pricing',
    desc: 'A line-itemed quote, locked for the project. No surprise additions.',
    icon: 'ReceiptText',
  },
  {
    title: 'End-to-end execution',
    desc: 'Civil, MEP, joinery, painting and styling — under one contract.',
    icon: 'Hammer',
  },
  {
    title: 'Quality assurance',
    desc: '142-point checks at three stages, signed off before handover.',
    icon: 'BadgeCheck',
  },
]

export const stats = [
  { value: 240, suffix: '+', label: 'Homes delivered', note: 'across 12 cities' },
  { value: 96, suffix: '%', label: 'On-time handover', note: 'past 24 months' },
  { value: 18, suffix: '', label: 'Years of practice', note: 'since 2006' },
  { value: 142, suffix: '', label: 'Quality checkpoints', note: 'per project' },
]

/* ---------------- Estimator ---------------- */
// SAMPLE pricing assumptions (illustrative only, not a real quote)
export const estimator = {
  types: [
    { id: '1bhk', label: '1 BHK', base: 420000, sqftDefault: 620 },
    { id: '2bhk', label: '2 BHK', base: 680000, sqftDefault: 1050 },
    { id: '3bhk', label: '3 BHK', base: 940000, sqftDefault: 1480 },
    { id: 'villa', label: 'Villa', base: 1650000, sqftDefault: 2800 },
  ],
  styles: [
    { id: 'minimal', label: 'Warm Minimal', mult: 0.92 },
    { id: 'modern', label: 'Modern Contemporary', mult: 1 },
    { id: 'japandi', label: 'Japandi', mult: 1.08 },
    { id: 'luxury', label: 'Luxury Classic', mult: 1.26 },
  ],
  budgets: [
    { id: 'essential', label: 'Essential', mult: 0.85 },
    { id: 'balanced', label: 'Balanced', mult: 1 },
    { id: 'premium', label: 'Premium', mult: 1.22 },
  ],
  perSqft: 620,
  rangeSpread: 0.12,
}

export const testimonials = [
  {
    name: 'Ananya Mehra',
    location: 'Bandra West, Mumbai · 3BHK',
    quote:
      'They asked better questions than any architect we spoke to. Two years in, the house still works exactly the way they promised in that first meeting.',
    image: 'photo-1600210492486-724fe5c67fb0',
  },
  {
    name: 'Rohan & Sana Kapoor',
    location: 'Golf Course Road, Gurugram · 4BHK',
    quote:
      'The 3D walkthrough was so close to the finished flat that our daughter thought we had already moved in. Handover landed four days early.',
    image: 'photo-1600607687920-4e2a09cf159d',
  },
  {
    name: 'Meera Iyer',
    location: 'Adyar, Chennai · Villa',
    quote:
      'One team, one quote, zero chaos. The site lead sent photographs every Friday and never once asked us to make a snap decision.',
    image: 'photo-1600607687939-ce8a6c25118c',
  },
  {
    name: 'Karan Sheth',
    location: 'Koramangala, Bengaluru · 2BHK',
    quote:
      'A nine-hundred-square-foot flat that somehow fits a study, a bar and a spare bed. That is not luck, that is planning.',
    image: 'photo-1502005229762-cf1b2da7c5d6',
  },
]

export const cities = [
  'Mumbai',
  'Bengaluru',
  'Delhi NCR',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Other',
]
