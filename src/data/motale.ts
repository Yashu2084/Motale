export type SectionId =
  | 'hero'
  | 'the-idea'
  | 'the-form'
  | 'the-handle'
  | 'the-material'
  | 'the-neck'
  | 'the-steel-base';

export interface StoryTopic {
  index: string;
  title: string;
  body: string;
}

export interface ClosurePart {
  code: string;
  name: string;
  detail: string;
}

export interface StoryKeyframe {
  id: SectionId;
  index: number;
  label: string;
  sectionTag: string;
  headline: string;
  lead: string;
  paragraphs: string[];
  rightLabel: string;
  rightDetail: string;
  secondaryMicrocopy: string;
  topics?: StoryTopic[];
  closureParts?: ClosurePart[];
  calloutBadge?: {
    title: string;
    subtitle: string;
    side: 'left' | 'right';
  };
  /** Target bottle rotation around Y in radians (progresses 0 -> 2*PI across story) */
  rotationY: number;
  /** Subtle tilt around X in radians */
  tiltX: number;
  /** Subtle roll around Z in radians */
  tiltZ: number;
  /** Bottle vertical offset in world units */
  bottleOffsetY: number;
  /** Bottle horizontal offset in world units (allows asymmetric framing) */
  bottleOffsetX: number;
  /** Camera world position */
  cameraPos: [number, number, number];
  /** Camera lookAt target */
  cameraTarget: [number, number, number];
  /** Field of view */
  fov: number;
  /** Exploded closure factor (0 = sealed, 1 = exploded technical presentation) */
  explodeAmount: number;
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
  { label: 'The Idea', href: '#the-idea', sectionId: 'the-idea' as SectionId },
  { label: 'The Form', href: '#the-form', sectionId: 'the-form' as SectionId },
  { label: 'Craftsmanship', href: '#the-material', sectionId: 'the-material' as SectionId },
  { label: 'Details', href: '#the-details', sectionId: null },
  { label: 'Specifications', href: '#specifications', sectionId: null },
] as const;

export const STORY_KEYFRAMES: StoryKeyframe[] = [
  {
    id: 'hero',
    index: 0,
    label: 'MOTALE',
    sectionTag: '01 / SIGNATURE COLLECTION',
    headline: 'Every Bottle Has a Story.',
    lead: 'Rooted in Earth. Made for Today.',
    paragraphs: [
      'Named from MOTA — the traditional Indian earthen matka — and TALE — a living story, MOTALE brings familiar cultural geometry into contemporary everyday life.',
    ],
    rightLabel: 'SCULPTURAL FORM',
    rightDetail: '01 / SIGNATURE COLLECTION · 1 LITRE',
    secondaryMicrocopy: 'Terracotta Inspired · Stainless Steel Base',
    rotationY: 0.24,
    tiltX: 0.015,
    tiltZ: -0.015,
    bottleOffsetY: -0.02,
    bottleOffsetX: 0,
    cameraPos: [0, 0.04, 6.25],
    cameraTarget: [0, 0.03, 0],
    fov: 31,
    explodeAmount: 0,
    bgHex: '#F4EFE5',
    textHex: '#30251F',
    mutedHex: '#635348',
    accentHex: '#A65337',
    keyIntensity: 1.5,
    rimHex: '#FFE8D4',
    highlightPart: 'none',
  },
  {
    id: 'the-idea',
    index: 1,
    label: 'SECTION 01 — THE IDEA',
    sectionTag: '01 / THE IDEA',
    headline: 'A Different Way to Carry Water.',
    lead: 'MOTALE takes inspiration from something deeply familiar to Indian households — the traditional matka.',
    paragraphs: [
      'Its curves, tactile surface and understated presence have influenced generations of everyday objects. We reinterpret that familiar visual language through a contemporary product, designed to become part of modern everyday life.',
    ],
    rightLabel: 'MOTA (MATKA) + TALE (STORY)',
    rightDetail: 'Cultural memory distilled into quiet industrial form.',
    secondaryMicrocopy: 'Everyday Ritual · Indian Design Heritage',
    topics: [
      {
        index: '01.1',
        title: 'Inspiration Behind the Design',
        body: 'Drawn from courtyard water vessels whose balanced bellies and soft shoulders feel immediately welcoming in the hand.',
      },
      {
        index: '01.2',
        title: 'Relationship Between Form & Function',
        body: 'Every curve serves daily use: a wider lower volume for stability, a contoured waist for confident grip, and a narrowed neck for measured pouring.',
      },
      {
        index: '01.3',
        title: 'Indian Heritage & Modern Living',
        body: 'Not nostalgia or ornament — an honest contemporary object that carries architectural stillness to desks, studios, and journeys.',
      },
    ],
    calloutBadge: {
      title: 'Matka Proportion Study',
      subtitle: 'Grounded lower centre of gravity',
      side: 'left',
    },
    rotationY: Math.PI * 0.34,
    tiltX: 0.03,
    tiltZ: 0.018,
    bottleOffsetY: -0.02,
    bottleOffsetX: 0.04,
    cameraPos: [0.14, 0.10, 6.35],
    cameraTarget: [0, 0.02, 0],
    fov: 31,
    explodeAmount: 0,
    bgHex: '#EDE2D0',
    textHex: '#30251F',
    mutedHex: '#5B4A3F',
    accentHex: '#A65337',
    keyIntensity: 1.55,
    rimHex: '#F7D7BC',
    highlightPart: 'form',
  },
  {
    id: 'the-form',
    index: 2,
    label: 'SECTION 02 — THE FORM',
    sectionTag: '02 / THE FORM',
    headline: 'Not Another Ordinary Bottle.',
    lead: 'Most everyday bottles are indifferent cylinders. MOTALE is sculpted around an organic hourglass silhouette.',
    paragraphs: [
      'A poised matka-inspired lower belly flows inward through an ergonomic waist before rising into softened shoulders and a refined neck.',
      'The result is a distinctive body shape with natural hand-feel — calm on a table, unmistakable in silhouette from front, side, and rear.',
    ],
    rightLabel: 'MULTI-ANGLE ELEVATION',
    rightDetail: 'Balanced 1 Litre proportions across 360°.',
    secondaryMicrocopy: 'Ergonomic Waist · Sculptural Shoulder',
    calloutBadge: {
      title: 'Hourglass Waist',
      subtitle: 'Tactile inward contour for effortless grip',
      side: 'left',
    },
    rotationY: Math.PI * 0.65,
    tiltX: 0.03,
    tiltZ: 0.022,
    bottleOffsetY: -0.06,
    bottleOffsetX: -0.04,
    cameraPos: [-0.08, 0.04, 6.45],
    cameraTarget: [0, 0.0, 0],
    fov: 31,
    explodeAmount: 0,
    bgHex: '#DFCEB4',
    textHex: '#30251F',
    mutedHex: '#56453A',
    accentHex: '#A65337',
    keyIntensity: 1.58,
    rimHex: '#FFF0E0',
    highlightPart: 'form',
  },
  {
    id: 'the-handle',
    index: 3,
    label: 'SECTION 03 — THE HANDLE',
    sectionTag: '03 / THE HANDLE',
    headline: 'A Small Detail. A Better Experience.',
    lead: 'Integrated directly into the cap architecture, the sculpted loop transforms how the vessel moves with you.',
    paragraphs: [
      'Rather than adding an aftermarket strap or protruding plastic tab, the loop rises cleanly from the cap shoulders as one continuous geometric arch.',
      'Engineered for comfortable two-finger carry, balanced weight distribution, and effortless everyday portability between meetings, commutes, and studio tables.',
    ],
    rightLabel: 'INTEGRATED LOOP GEOMETRY',
    rightDetail: 'Continuous arch anchored directly into the cap crown.',
    secondaryMicrocopy: 'Balanced Carry · Cap Integration',
    calloutBadge: {
      title: 'Ergonomic Loop Arch',
      subtitle: 'Fillet-joined cap carry geometry',
      side: 'right',
    },
    rotationY: Math.PI * 1.05,
    tiltX: 0.14,
    tiltZ: -0.025,
    bottleOffsetY: -0.32,
    bottleOffsetX: 0,
    cameraPos: [0.28, 0.92, 3.65],
    cameraTarget: [0, 0.98, 0],
    fov: 28,
    explodeAmount: 0,
    bgHex: '#D8C4A5',
    textHex: '#30251F',
    mutedHex: '#524136',
    accentHex: '#A65337',
    keyIntensity: 1.65,
    rimHex: '#FFF1E2',
    highlightPart: 'handle',
  },
  {
    id: 'the-material',
    index: 4,
    label: 'SECTION 04 — THE MATERIAL',
    sectionTag: '04 / THE MATERIAL',
    headline: 'Inspired by the Earth.',
    lead: 'A terracotta-inspired visual language paired with a finely textured exterior that invites touch.',
    paragraphs: [
      'Drawing directly from fired earth, sunlit sandstone, and natural mineral pigment, the matte surface avoids sterile gloss in favour of quiet tactile warmth.',
      'The material direction pairs this earthen sensory experience with durable modern construction — respecting the visual poetry of clay while finalizing exact structural compounds through manufacturing validation.',
    ],
    rightLabel: 'TERRACOTTA TEXTURAL STUDY',
    rightDetail: 'Mineral grain, wheel micro-relief & embossed MOTALE mark.',
    secondaryMicrocopy: 'Colour Direction: #A65337 · #D8C4A5 · #30251F',
    calloutBadge: {
      title: 'Tactile Mineral Finish',
      subtitle: 'Warm matte surface with embossed wordmark',
      side: 'left',
    },
    rotationY: Math.PI * 1.92,
    tiltX: -0.03,
    tiltZ: 0.015,
    bottleOffsetY: 0.0,
    bottleOffsetX: 0,
    cameraPos: [-0.04, 0.14, 4.45],
    cameraTarget: [0, 0.12, 0],
    fov: 29,
    explodeAmount: 0,
    bgHex: '#843C25',
    textHex: '#F4EFE5',
    mutedHex: '#E9D8C5',
    accentHex: '#D8C4A5',
    keyIntensity: 1.78,
    rimHex: '#FFD2B0',
    highlightPart: 'texture',
  },
  {
    id: 'the-neck',
    index: 5,
    label: 'SECTION 05 — THE NECK & CLOSURE',
    sectionTag: '05 / THE NECK & CLOSURE',
    headline: 'Precision in Every Turn.',
    lead: 'Where warm organic curves meet disciplined mechanical engineering.',
    paragraphs: [
      'The narrowed neck profile offers an effortless pour and clean lip geometry, crowned by a brushed metallic sealing ring and tactile screw-cap.',
      'Inside the assembly, a dedicated silicone sealing gasket compresses smoothly on every turn to support leak-resistant daily transport without harsh torque.',
    ],
    rightLabel: 'EXPLODED CLOSURE ARCHITECTURE',
    rightDetail: 'Refined neck, metallic sealing ring, silicone gasket & screw-cap.',
    secondaryMicrocopy: 'Smooth Torque · Leak-Resistant Assembly',
    closureParts: [
      {
        code: '01',
        name: 'Integrated Screw-Cap & Loop',
        detail: 'Tactile exterior grip with balanced ergonomic arch.',
      },
      {
        code: '02',
        name: 'Silicone Sealing Gasket',
        detail: 'Precision compression seal seated beneath the cap crown.',
      },
      {
        code: '03',
        name: 'Metallic Sealing Ring',
        detail: 'Brushed steel collar framing the neck-to-cap transition.',
      },
      {
        code: '04',
        name: 'Refined Narrow Neck',
        detail: 'Multi-start thread geometry engineered for easy opening and closing.',
      },
    ],
    calloutBadge: {
      title: 'Exploded View Active',
      subtitle: 'Cap, gasket, metallic ring & threaded neck',
      side: 'right',
    },
    rotationY: Math.PI * 1.96,
    tiltX: 0.14,
    tiltZ: 0.015,
    bottleOffsetY: -0.28,
    bottleOffsetX: 0,
    cameraPos: [0.22, 0.88, 3.65],
    cameraTarget: [0, 0.96, 0],
    fov: 29,
    explodeAmount: 1,
    bgHex: '#3A402E',
    textHex: '#F4EFE5',
    mutedHex: '#DAD0C1',
    accentHex: '#D8C4A5',
    keyIntensity: 1.68,
    rimHex: '#ECF2E6',
    highlightPart: 'neck',
  },
  {
    id: 'the-steel-base',
    index: 6,
    label: 'SECTION 06 — THE STAINLESS STEEL BASE',
    sectionTag: '06 / THE STAINLESS STEEL BASE',
    headline: 'Strength Beneath the Surface.',
    lead: 'A precision-machined stainless steel base anchors the vessel in everyday durability.',
    paragraphs: [
      'Engineered to shield the lower perimeter from stone counters, car cupholders, and daily travel knocks, the brushed steel foundation creates a deliberate material contrast against the warm textured body.',
      'Overall sealing integrity relies on the complete vessel architecture and tested joints rather than the base alone — giving the foot ring its dedicated structural and protective role.',
    ],
    rightLabel: 'BRUSHED STAINLESS STEEL',
    rightDetail: 'Protective lower shield & recessed underside foot ring.',
    secondaryMicrocopy: 'Structural Shield · Material Contrast',
    calloutBadge: {
      title: 'Machined Steel Foot Ring',
      subtitle: '360° protective lower chassis',
      side: 'left',
    },
    rotationY: Math.PI * 2.02,
    tiltX: -0.46,
    tiltZ: -0.035,
    bottleOffsetY: 0.34,
    bottleOffsetX: 0,
    cameraPos: [0.0, -0.68, 4.85],
    cameraTarget: [0, -0.78, 0],
    fov: 30,
    explodeAmount: 0,
    bgHex: '#252321',
    textHex: '#F4EFE5',
    mutedHex: '#D3C5B6',
    accentHex: '#D8C4A5',
    keyIntensity: 1.88,
    rimHex: '#DCE4E8',
    highlightPart: 'base',
  },
];

export interface FormAngleView {
  id: 'front' | 'side' | 'rear';
  label: string;
  elevation: string;
  rotationY: number;
  image: string;
  caption: string;
  notes: string;
}

export const FORM_ANGLE_VIEWS: FormAngleView[] = [
  {
    id: 'front',
    label: 'Front View',
    elevation: '0° Elevation',
    rotationY: Math.PI * 2,
    image: '/images/showcase/form-front.png',
    caption: 'Symmetrical hourglass silhouette with embossed MOTALE wordmark.',
    notes: 'Broad matka belly tapers into a contoured waist and narrowed neck.',
  },
  {
    id: 'side',
    label: 'Side View',
    elevation: '90° Profile',
    rotationY: Math.PI * 2.5,
    image: '/images/showcase/form-side.png',
    caption: 'Continuous organic S-curve & slim loop handle profile.',
    notes: 'Balanced centre of mass keeps the vessel composed at rest or in motion.',
  },
  {
    id: 'rear',
    label: 'Rear View',
    elevation: '180° Elevation',
    rotationY: Math.PI * 3,
    image: '/images/showcase/form-rear.png',
    caption: 'Uninterrupted matte terracotta relief & brushed steel foundation.',
    notes: 'Clean rear expanse lets the sculptural geometry speak without visual clutter.',
  },
];

export interface MaterialSwatch {
  name: string;
  hex: string;
  source: string;
  role: string;
}

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    name: 'Terracotta',
    hex: '#A65337',
    source: 'Sun-baked river clay',
    role: 'Primary vessel finish',
  },
  {
    name: 'Sandstone',
    hex: '#D8C4A5',
    source: 'Carved courtyard stone',
    role: 'Secondary tonal warmth',
  },
  {
    name: 'Earth Brown',
    hex: '#30251F',
    source: 'Roasted kiln earth',
    role: 'Typography & seal depth',
  },
  {
    name: 'Olive',
    hex: '#4A503A',
    source: 'Botanical foliage',
    role: 'Structural accent',
  },
];

export interface DetailFrame {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  aspectClass: string;
  spanClass: string;
}

export const PRODUCT_DETAILS_GRID: DetailFrame[] = [
  {
    id: 'cap-finish',
    index: '01',
    title: 'Cap Finish',
    subtitle: 'Tactile Matte Crown',
    description:
      'Colour-matched terracotta finish with subtle micro-grain for confident grip even with damp hands.',
    image: '/images/showcase/detail-cap.png',
    aspectClass: 'aspect-[4/5]',
    spanClass: 'lg:col-span-4 lg:row-span-2',
  },
  {
    id: 'handle-geometry',
    index: '02',
    title: 'Handle Geometry',
    subtitle: 'Integrated Ergonomic Loop',
    description:
      'Smoothly filleted arch integrated into the cap shoulders — engineered for effortless everyday carry.',
    image: '/images/showcase/detail-handle.png',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'metallic-detailing',
    index: '03',
    title: 'Metallic Detailing',
    subtitle: 'Brushed Sealing Ring',
    description:
      'Precision metallic collar creating a calm architectural break between closure and body.',
    image: '/images/showcase/detail-neck.png',
    aspectClass: 'aspect-square',
    spanClass: 'lg:col-span-3',
  },
  {
    id: 'bottle-curves',
    index: '04',
    title: 'Bottle Curves',
    subtitle: 'Hourglass Waist & Shoulder',
    description:
      'Sculpted inward waist inspired by traditional matka curves, offering poise and natural hand grip.',
    image: '/images/showcase/detail-curves.png',
    aspectClass: 'aspect-[16/11]',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'textured-surface',
    index: '05',
    title: 'Textured Surface',
    subtitle: 'Earthen Tactile Grain',
    description:
      'Wheel-inspired horizontal striations and fine mineral texture that soften light across the body.',
    image: '/images/showcase/detail-texture.png',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'lg:col-span-3',
  },
  {
    id: 'embossed-mark',
    index: '06',
    title: 'Embossed Brand Mark',
    subtitle: 'Tonal Relief Wordmark',
    description:
      'Subtle raised MOTALE wordmark pressed into the lower curve — quiet identity without loud graphics.',
    image: '/images/showcase/detail-emboss.png',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'bottom-construction',
    index: '07',
    title: 'Bottom Construction',
    subtitle: 'Stainless Steel Chassis',
    description:
      'Radial brushed steel lower shield with recessed foot ring for impact durability on hard surfaces.',
    image: '/images/showcase/detail-base.png',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'lg:col-span-6',
  },
];

export interface PhilosophyChapter {
  number: string;
  tag: string;
  title: string;
  body: string;
  caption: string;
  image: string;
}

export const PHILOSOPHY_CHAPTERS: PhilosophyChapter[] = [
  {
    number: 'I',
    tag: 'Familiar Forms',
    title: 'Objects Should Have Character.',
    body: 'Before disposable plastics, Indian households lived alongside objects shaped by hand, clay, and brass. Water lived in the matka — a vessel whose proportions brought quiet dignity to an everyday act.',
    caption: 'MOTALE Sculptural Form in warm morning courtyard light.',
    image: '/images/showcase/still-life-1.png',
  },
  {
    number: 'II',
    tag: 'Material Honesty',
    title: 'Warmth Over Cold Utility.',
    body: 'Modern hydration vessels often look like lab equipment or athletic gear. MOTALE chooses restraint: matte earthen colour, tactile grain, and honest brushed steel where structural protection belongs.',
    caption: 'Material dialogue between matte terracotta texture and steel.',
    image: '/images/showcase/still-life-2.png',
  },
  {
    number: 'III',
    tag: 'Contemporary Ritual',
    title: 'Rooted in Earth. Made for Today.',
    body: 'Designed to belong equally beside architectural sketches on a studio table, in a linen tote on a morning commute, or at home in warm afternoon shadow. Every bottle carries a quiet story.',
    caption: 'Sculptural Form 1 Litre — designed for unhurried daily life.',
    image: '/images/showcase/still-life-3.png',
  },
];

export interface SpecItem {
  label: string;
  value: string;
  note: string;
  status: 'specified' | 'pending-testing';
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
    note: 'Balanced daily hydration volume housed within an hourglass silhouette.',
    status: 'specified',
  },
  {
    label: 'Exterior',
    value: 'Terracotta-inspired textured finish',
    note: 'Matte mineral tactile finish with subtle embossed MOTALE wordmark.',
    status: 'specified',
  },
  {
    label: 'Base',
    value: 'Stainless steel',
    note: 'Brushed metallic lower shield with recessed protective foot ring.',
    status: 'specified',
  },
  {
    label: 'Handle',
    value: 'Integrated ergonomic loop',
    note: 'Continuous sculptural loop integrated into the cap crown for effortless carry.',
    status: 'specified',
  },
  {
    label: 'Closure',
    value: 'Screw-cap with sealing gasket design',
    note: 'Refined narrow neck paired with a metallic sealing ring and compression gasket.',
    status: 'specified',
  },
  {
    label: 'Material construction',
    value: 'To be finalized after manufacturing and material testing',
    note: 'Exact structural core alloys, food-contact certifications, and thermal performance metrics will be published following physical sample validation.',
    status: 'pending-testing',
  },
];

export const DESIGN_INTENTIONS = [
  {
    title: 'Material & Food-Contact Validation',
    detail:
      'Final substrate selection, inner wall construction, and food-contact compliance testing are scheduled during manufacturing tooling.',
  },
  {
    title: 'Seal & Durability Testing',
    detail:
      'Leak-resistance, drop durability, and thermal retention claims will only be published after independent laboratory testing of production units.',
  },
] as const;

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    paragraphs: [
      'MOTALE respects your quiet space. Any contact details shared through our early-access or inquiry forms are stored solely in your current session or used strictly to communicate product launch updates when you opt in.',
      'We do not sell, rent, or trade personal information to third-party data brokers, and we do not deploy cross-site advertising trackers on this experience.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective December 2026',
    paragraphs: [
      'All product imagery, sculptural 3D forms, and specifications presented for the MOTALE Sculptural Form represent our signature design language and pre-production engineering direction.',
      'Final material construction, exact tolerances, and certified performance metrics will be published alongside verified batch documentation upon official retail release.',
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
