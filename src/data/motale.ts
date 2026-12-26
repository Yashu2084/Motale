export type SectionId =
  | 'hero'
  | 'the-form'
  | 'the-handle'
  | 'the-texture'
  | 'the-neck'
  | 'the-steel-base'
  | 'the-experience';

export interface StoryKeyframe {
  id: SectionId;
  index: number;
  label: string;
  sectionTag: string;
  headline: string;
  description: string;
  rightLabel: string;
  rightDetail: string;
  calloutBadge?: {
    title: string;
    subtitle: string;
    side: 'left' | 'right';
    verticalPct: number;
  };
  /** Target bottle rotation around Y in radians (progresses 0 -> 2*PI across story) */
  rotationY: number;
  /** Subtle tilt around X in radians */
  tiltX: number;
  /** Subtle roll around Z in radians */
  tiltZ: number;
  /** Bottle vertical offset in world units */
  bottleOffsetY: number;
  /** Camera world position */
  cameraPos: [number, number, number];
  /** Camera lookAt target */
  cameraTarget: [number, number, number];
  /** Field of view */
  fov: number;
  /** Page background hex */
  bgHex: string;
  /** Primary text hex */
  textHex: string;
  /** Muted secondary text hex */
  mutedHex: string;
  /** Accent hex */
  accentHex: string;
  /** Warmth / key light intensity multiplier */
  keyIntensity: number;
  /** Rim light color hex */
  rimHex: string;
  /** Which 3D feature ring to highlight, if any */
  highlightPart: 'none' | 'form' | 'handle' | 'texture' | 'neck' | 'base' | 'all';
}

export const NAV_LINKS = [
  { label: 'Our Story', href: '#the-form', sectionId: 'the-form' as SectionId },
  { label: 'The Bottle', href: '#the-neck', sectionId: 'the-neck' as SectionId },
  { label: 'Craftsmanship', href: '#the-texture', sectionId: 'the-texture' as SectionId },
  { label: 'Contact', href: '#contact', sectionId: null },
] as const;

export const STORY_KEYFRAMES: StoryKeyframe[] = [
  {
    id: 'hero',
    index: 0,
    label: 'MOTALE',
    sectionTag: 'SCULPTURAL FORM · 1 LITRE',
    headline: 'Every Bottle Has a Story.',
    description: 'Inspired by Earth. Designed for Today.',
    rightLabel: 'SCULPTURAL FORM',
    rightDetail: '1 LITRE · TERRACOTTA EDITION',
    rotationY: 0.28, // Slight introductory depth angle (~16 deg) after reveal
    tiltX: 0.02,
    tiltZ: -0.02,
    bottleOffsetY: -0.05,
    cameraPos: [0, 0.15, 5.15],
    cameraTarget: [0, 0.05, 0],
    fov: 34,
    bgHex: '#F4EFE5', // Warm Ivory
    textHex: '#30251F', // Earth Brown
    mutedHex: '#6B594E',
    accentHex: '#A65337', // Terracotta
    keyIntensity: 1.45,
    rimHex: '#FFE8D4',
    highlightPart: 'none',
  },
  {
    id: 'the-form',
    index: 1,
    label: 'SECTION A — THE FORM',
    sectionTag: '01 / SILHOUETTE',
    headline: 'A Shape That Tells a Story.',
    description:
      'Inspired by the timeless curves of traditional Indian pottery, reimagined for the rhythm of modern life.',
    rightLabel: 'ORGANIC HOURGLASS',
    rightDetail: 'Matka-proportioned balance that rests naturally in hand.',
    calloutBadge: {
      title: 'Matka Proportions',
      subtitle: 'Tactile sculpted waist & lower belly',
      side: 'left',
      verticalPct: 54,
    },
    rotationY: Math.PI * 0.48, // Front to sculptural side profile (~86 deg)
    tiltX: 0.04,
    tiltZ: 0.03,
    bottleOffsetY: -0.04,
    cameraPos: [0.15, 0.18, 4.95],
    cameraTarget: [0, 0.02, 0],
    fov: 33,
    bgHex: '#EADCCB', // Sandstone transition
    textHex: '#30251F',
    mutedHex: '#5E4D42',
    accentHex: '#A65337',
    keyIntensity: 1.5,
    rimHex: '#F7D7BC',
    highlightPart: 'form',
  },
  {
    id: 'the-handle',
    index: 2,
    label: 'SECTION B — THE HANDLE',
    sectionTag: '02 / ERGONOMICS',
    headline: 'Designed to Go With You.',
    description:
      'A sculptural integrated handle designed for a comfortable and effortless carry.',
    rightLabel: 'INTEGRATED LOOP',
    rightDetail: 'Continuous arch engineered for balanced two-finger carry.',
    calloutBadge: {
      title: 'Ergonomic Loop',
      subtitle: 'Integrated cap carry geometry',
      side: 'right',
      verticalPct: 26,
    },
    rotationY: Math.PI * 0.92, // ~165 deg showing loop arch depth
    tiltX: 0.16,
    tiltZ: -0.04,
    bottleOffsetY: -0.68,
    cameraPos: [0.35, 0.62, 2.85],
    cameraTarget: [0, 0.72, 0],
    fov: 30,
    bgHex: '#D8C4A5', // Sandstone
    textHex: '#30251F',
    mutedHex: '#56463B',
    accentHex: '#A65337',
    keyIntensity: 1.6,
    rimHex: '#FFF0E0',
    highlightPart: 'handle',
  },
  {
    id: 'the-texture',
    index: 3,
    label: 'SECTION C — THE TEXTURE',
    sectionTag: '03 / SURFACE',
    headline: 'Feel the Difference.',
    description:
      'A distinctive terracotta-inspired textured exterior brings warmth, character and a tactile identity to every bottle.',
    rightLabel: 'MATTE CLAY FINISH',
    rightDetail: 'Mineral grain & potter’s-wheel micro-relief with embossed MOTALE mark.',
    calloutBadge: {
      title: 'Fired Clay Tactility',
      subtitle: 'Matte terracotta mineral grain',
      side: 'left',
      verticalPct: 48,
    },
    rotationY: Math.PI * 1.32, // Rotating across side-to-back-to-front texture reveal
    tiltX: -0.06,
    tiltZ: 0.05,
    bottleOffsetY: 0.08,
    cameraPos: [-0.28, 0.05, 2.55],
    cameraTarget: [0, -0.02, 0],
    fov: 28,
    bgHex: '#8E432C', // Deep Terracotta studio mood
    textHex: '#F4EFE5', // Warm Ivory text
    mutedHex: '#E5D3BF',
    accentHex: '#D8C4A5',
    keyIntensity: 1.75,
    rimHex: '#FFCCA8',
    highlightPart: 'texture',
  },
  {
    id: 'the-neck',
    index: 4,
    label: 'SECTION D — THE NECK',
    sectionTag: '04 / PRECISION CLOSURE',
    headline: 'Every Detail Matters.',
    description:
      'A refined neck and precision-designed closure bring together functional convenience and elegant detailing.',
    rightLabel: 'METALLIC SEALING RING',
    rightDetail: 'Improved narrow neck paired with a brushed collar & leak-resistant closure.',
    calloutBadge: {
      title: 'Precision Collar',
      subtitle: 'Narrow neck & metallic sealing ring',
      side: 'right',
      verticalPct: 36,
    },
    rotationY: Math.PI * 1.66, // ~300 deg
    tiltX: 0.11,
    tiltZ: 0.02,
    bottleOffsetY: -0.45,
    cameraPos: [0.22, 0.42, 2.7],
    cameraTarget: [0, 0.48, 0],
    fov: 29,
    bgHex: '#3A402E', // Muted Olive / Deep Earth
    textHex: '#F4EFE5',
    mutedHex: '#D8CEBF',
    accentHex: '#D8C4A5',
    keyIntensity: 1.65,
    rimHex: '#E8EFE2',
    highlightPart: 'neck',
  },
  {
    id: 'the-steel-base',
    index: 5,
    label: 'SECTION E — THE STEEL BASE',
    sectionTag: '05 / FOUNDATION',
    headline: 'Strength at Its Foundation.',
    description:
      'A carefully engineered stainless steel base adds durability and protection to the sculptural exterior.',
    rightLabel: 'BRUSHED STAINLESS STEEL',
    rightDetail: 'Precision-machined lower shield engineered for everyday resilience.',
    calloutBadge: {
      title: 'Machined Steel Base',
      subtitle: 'Brushed 360° protective foot ring',
      side: 'left',
      verticalPct: 68,
    },
    rotationY: Math.PI * 1.88, // ~338 deg
    tiltX: -0.34, // Tilted backward slightly to reveal brushed steel base & foot ring
    tiltZ: -0.06,
    bottleOffsetY: 0.65,
    cameraPos: [-0.2, -0.35, 3.05],
    cameraTarget: [0, -0.48, 0],
    fov: 31,
    bgHex: '#30251F', // Earth Brown
    textHex: '#F4EFE5',
    mutedHex: '#D3C3B4',
    accentHex: '#D8C4A5',
    keyIntensity: 1.85,
    rimHex: '#D8E0E5',
    highlightPart: 'base',
  },
  {
    id: 'the-experience',
    index: 6,
    label: 'SECTION F — THE COMPLETE EXPERIENCE',
    sectionTag: '06 / ROOTED IN EARTH',
    headline: 'One Bottle. A Thousand Stories.',
    description:
      'A distinctive everyday companion, inspired by our roots and designed for tomorrow.',
    rightLabel: 'MOTALE SCULPTURAL FORM',
    rightDetail: 'Full 360° revelation · Ready for your daily ritual.',
    rotationY: Math.PI * 2 + 0.0, // Exact full 360-degree upright return facing +Z (embossed MOTALE forward!)
    tiltX: 0,
    tiltZ: 0,
    bottleOffsetY: -0.04,
    cameraPos: [0, 0.1, 4.95],
    cameraTarget: [0, 0.02, 0],
    fov: 34,
    bgHex: '#F4EFE5', // Returns to Warm Ivory
    textHex: '#30251F',
    mutedHex: '#6B594E',
    accentHex: '#A65337',
    keyIntensity: 1.5,
    rimHex: '#FFE8D4',
    highlightPart: 'all',
  },
];

export interface SpecItem {
  label: string;
  value: string;
  note: string;
  status: 'specified' | 'design-intention';
}

export const PRODUCT_SPECS: SpecItem[] = [
  {
    label: 'Product',
    value: 'MOTALE Sculptural Form',
    note: 'Signature first-edition vessel inspired by the traditional Indian matka.',
    status: 'specified',
  },
  {
    label: 'Capacity',
    value: '1 Litre',
    note: 'Balanced daily volume housed within a sculptural hourglass silhouette.',
    status: 'specified',
  },
  {
    label: 'Exterior',
    value: 'Terracotta-inspired textured finish',
    note: 'Matte earthy mineral finish with embossed MOTALE wordmark.',
    status: 'specified',
  },
  {
    label: 'Base',
    value: 'Stainless Steel',
    note: 'Brushed metallic lower foundation engineered for impact protection.',
    status: 'specified',
  },
  {
    label: 'Handle',
    value: 'Integrated ergonomic loop',
    note: 'Sculptural cap-integrated carry arch for effortless daily transport.',
    status: 'specified',
  },
  {
    label: 'Closure',
    value: 'Leak-resistant cap system',
    note: 'Improved narrow neck paired with a precision metallic sealing ring (design intention pending formal laboratory testing).',
    status: 'design-intention',
  },
];

export const DESIGN_INTENTIONS = [
  {
    title: 'Thermal & Material Testing',
    detail:
      'Exact insulation duration, food-contact certification, and BPA-free verification are active design intentions scheduled for third-party laboratory validation prior to commercial release.',
  },
  {
    title: 'Care & Seal Validation',
    detail:
      'Dishwasher compatibility and pressurized leak-proof ratings are not claimed until physical production samples complete endurance testing.',
  },
] as const;

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    paragraphs: [
      'MOTALE respects your quiet space. Any contact details shared through our early-access or inquiry forms are stored solely in your current session or used strictly to communicate product launch updates when you opt in.',
      'We do not sell, rent, or trade personal information to third-party data brokers, and we do not deploy invasive cross-site advertising trackers on this experience.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective December 2026',
    paragraphs: [
      'All product imagery, sculptural 3D forms, and specifications presented for the MOTALE Sculptural Form represent our signature design language and pre-production engineering intentions.',
      'Final dimensions, surface textures, and performance certifications will be published alongside verified batch documentation upon official retail availability.',
    ],
  },
  shipping: {
    title: 'Shipping & Returns',
    updated: 'Pre-Launch Guidance',
    paragraphs: [
      'MOTALE is preparing small-batch fulfillment across India and select international destinations with plastic-free moulded pulp packaging.',
      'Once orders open, unused vessels in original packaging will qualify for a 14-day inspection and return window. Join our launch dispatch to receive shipping timelines first.',
    ],
  },
} as const;
