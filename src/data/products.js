// ===========================================================================
// PLACEHOLDER CONTENT. This whole file is invented demo data.
//
// * The brand name "HoldFast Co." is a PLACEHOLDER (a nod to holding fast in
//   recovery plus a stubby holder pun). Replace with the real brand when known.
// * All product slogans are PLACEHOLDERS written for the demo.
// * All prices, stats, descriptions and copy are PLACEHOLDERS.
// ===========================================================================

export const BRAND = {
  name: 'HoldFast Co.', // PLACEHOLDER brand name
  tagline: 'Every purchase funds recovery.',
}

// PLACEHOLDER impact statistics (shown in the "Our Cause" section)
export const STATS = [
  { value: '12,400+', label: 'People supported' },
  { value: '$480k', label: 'Donated to recovery' },
  { value: '350+', label: 'Stores stocking us' },
  { value: '27', label: 'Programs funded' },
]

// PLACEHOLDER testimonials. Clearly fictional and for layout only.
export const TESTIMONIALS = [
  {
    quote:
      'Eighteen months sober and the counselling that got me here was funded by programs like these. Seeing these holders at my local bottle-o honestly made me tear up.',
    name: 'Dave M.',
    detail: 'Recovery program participant · Placeholder story',
  },
  {
    quote:
      "My son got into a residential program when we couldn't afford one. Knowing a stubby holder helped pay for that still blows my mind.",
    name: 'Karen T.',
    detail: 'Parent of a participant · Placeholder story',
  },
  {
    quote:
      'I bought one as a joke at the grocery store. Two years later that slogan is what I repeat on the hard days. One day at a time.',
    name: 'Jess P.',
    detail: 'Customer and community member · Placeholder story',
  },
]

// ---------------------------------------------------------------------------
// Products. Exactly three, each with five colour options.
// `sloganLines` is the slogan split into short lines so it prints nicely on
// the SVG mockups. Each colour has a main hex, a darker hex for rims and
// caps plus a text colour that keeps the printed slogan readable.
// ---------------------------------------------------------------------------
export const PRODUCTS = [
  {
    id: 'stubby-holder',
    name: 'Stubby Holder',
    type: 'stubby',
    price: 11.95,
    badge: 'Flagship',
    slogan: 'Hold Fast, Mate', // PLACEHOLDER slogan
    sloganLines: ['HOLD FAST,', 'MATE'],
    description:
      'Our flagship product and the Aussie classic. Soft neoprene keeps your can cold and your grip comfy while the printed message does the talking. Made to live by the barbecue, the esky and the register of your local bottlo.',
    specs: [
      { label: 'Fits', value: 'Standard 375ml cans and stubbies' },
      { label: 'Material', value: '5mm neoprene with stitched seams' },
      { label: 'Care', value: 'Machine wash cold. Air dry in the shade.' },
    ],
    colors: [
      { name: 'Sunrise Orange', hex: '#F97316', hexDark: '#C2410C', textColor: '#FFFFFF' },
      { name: 'Golden Yellow', hex: '#FACC15', hexDark: '#CA8A04', textColor: '#713F12' },
      { name: 'Classic White', hex: '#F8FAFC', hexDark: '#CBD5E1', textColor: '#334155' },
      { name: 'Midnight Slate', hex: '#334155', hexDark: '#1E293B', textColor: '#FFFFFF' },
      { name: 'Eucalyptus Green', hex: '#10B981', hexDark: '#047857', textColor: '#FFFFFF' },
    ],
  },
  {
    id: 'metal-bottle',
    name: 'Premium Insulated Metal Bottle',
    type: 'metal',
    price: 35.0,
    slogan: 'Stronger Every Sunrise', // PLACEHOLDER slogan
    sloganLines: ['STRONGER', 'EVERY', 'SUNRISE'],
    description:
      'Our premium bottle. Double walled stainless steel with a tough powder coated finish keeps your water icy cold all day at the beach, the gym or the worksite. It stays sweat free in your hand and the printed message starts conversations that matter.',
    specs: [
      { label: 'Capacity', value: '750ml' },
      { label: 'Material', value: 'Double walled 304 stainless steel' },
      { label: 'Keeps drinks', value: 'Cold for 24 hours or hot for 12' },
      { label: 'Care', value: 'Hand wash with warm soapy water. Not dishwasher safe.' },
    ],
    colors: [
      { name: 'Sunrise Orange', hex: '#F97316', hexDark: '#C2410C', textColor: '#FFFFFF' },
      { name: 'Golden Yellow', hex: '#FACC15', hexDark: '#CA8A04', textColor: '#713F12' },
      { name: 'Brushed Steel', hex: '#CBD5E1', hexDark: '#94A3B8', textColor: '#334155' },
      { name: 'Charcoal', hex: '#334155', hexDark: '#1E293B', textColor: '#FFFFFF' },
      { name: 'Reef Teal', hex: '#14B8A6', hexDark: '#0F766E', textColor: '#FFFFFF' },
    ],
  },
  {
    id: 'clear-bottle',
    name: 'Clear Plastic Water Bottle',
    type: 'plastic',
    price: 17.95,
    slogan: 'One Day at a Time', // PLACEHOLDER slogan
    sloganLines: ['ONE DAY', 'AT A TIME'],
    description:
      'All the message at a lighter price. Durable BPA free plastic shrugs off drops and scratches while staying light enough to carry anywhere. The clear body shows exactly how much water is left and the printed slogan keeps hope in plain sight.',
    specs: [
      { label: 'Capacity', value: '1 litre' },
      { label: 'Material', value: 'BPA free impact resistant clear plastic' },
      { label: 'Weight', value: 'Under 150 grams' },
      { label: 'Care', value: 'Top rack dishwasher safe. Keep away from boiling liquids.' },
    ],
    colors: [
      { name: 'Crystal Clear', hex: '#E2E8F0', hexDark: '#94A3B8', textColor: '#475569' },
      { name: 'Sunrise Tint', hex: '#FB923C', hexDark: '#EA580C', textColor: '#7C2D12' },
      { name: 'Sunshine Tint', hex: '#FDE047', hexDark: '#CA8A04', textColor: '#713F12' },
      { name: 'Ocean Tint', hex: '#38BDF8', hexDark: '#0284C7', textColor: '#0C4A6E' },
      { name: 'Smoke Grey', hex: '#94A3B8', hexDark: '#475569', textColor: '#1E293B' },
    ],
  },
]

// Shared AUD currency formatter
export const formatAUD = (value) =>
  new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(value)
