export interface ProcessEntry {
  id: string;
  title: string;
  discipline: string;
  caption: string;
  poster: string;
  /**
   * Optional local looping clip placed inside `public/video/` (e.g. '/video/oil-study.mp4').
   * Renders as a silent, looping HTML5 video with a subtle play/pause control.
   */
  videoSrc?: string;
  /**
   * Optional Vimeo or YouTube embed URL (e.g. 'https://player.vimeo.com/video/123456789?autoplay=1').
   * Loads lazily only when the visitor clicks play.
   */
  embedUrl?: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const siteConfig = {
  artistName: 'Matthew Roesener',
  domain: 'matthewwilliamroesener.com',
  email: 'hello@matthewroesener.com',
  location: 'Oʻahu, Hawaiʻi — Original Paintings, Custom Surfboard Art & Drawings',
  /**
   * Contact form endpoint.
   * Replace `YOUR_FORM_ID` with your Formspree form ID (https://formspree.io),
   * or swap to Web3Forms (https://api.web3forms.com/submit) by updating `formProvider`.
   */
  formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
  portrait: {
    image: '/art/studio-portrait.jpg',
    alt: 'Portrait of Matthew Roesener',
    caption: 'Matthew Roesener — Oʻahu, Hawaiʻi',
  },
  bio: [
    'Matthew Roesener is a contemporary visual artist based on Oʻahu, Hawaiʻi, working across acrylic painting, hand-painted custom surfboard art, and pen-and-ink drawings on archival paper. Rooted in island light, ocean movement, and coastal flora and wildlife, his practice explores the point where functional surf craft meets fine art.',
    'Each work begins with close observation—studying shifting swells, tropical botanicals, native shorebirds, and the quiet geometry of island architecture—before translating those studies onto stretched canvas, shaped surfboards, and cotton paper.',
    'Whether layering saturated acrylics across a full-length longboard, mixing sunlit coastal palettes for framed paintings, or distilling a surfer in motion down to crisp ink linework, the aim stays constant: honor color, gesture, and craft without excess.',
  ],
  practiceNotes: [
    { label: 'Disciplines', value: 'Acrylic Paintings, Custom Surfboard Art, Ink Drawings' },
    { label: 'Commissions', value: 'Select paintings & custom hand-painted boards available by inquiry' },
    { label: 'Studio Visits', value: 'By appointment — Oʻahu, Hawaiʻi' },
  ],
  socialLinks: [
    {
      label: 'Instagram',
      handle: '@matthewroesener',
      href: 'https://instagram.com/matthewroesener',
    },
    {
      label: 'Substack',
      handle: 'Studio Notes & Process',
      href: 'https://matthewroesener.substack.com',
    },
  ] satisfies SocialLink[],
};

export const processEntries: ProcessEntry[] = [
  {
    id: 'ink-on-shaped-foam',
    title: 'Hand-Painting Kōlea on Cobalt Board',
    discipline: 'Surfboard Studio',
    caption:
      'Working directly across a deep cobalt surfboard deck with a seasoned wooden palette and fine acrylic brushwork—building each coastal shorebird layer by layer.',
    poster: '/art/process-surfboard.jpg',
    // videoSrc: '/video/surfboard-ink-loop.mp4',
  },
  {
    id: 'studio-floor-boards',
    title: 'Works in Progress — Studio Floor',
    discipline: 'Coastal Studio',
    caption:
      'Active works laid out across the studio floor—the hand-painted Kōlea board curing alongside finished Cobalt Plumeria surfboard art, pigments, and framed surf studies.',
    poster: '/art/process-studio.jpg',
    // videoSrc: '/video/studio-floor-loop.mp4',
  },
  {
    id: 'form-to-line-study',
    title: 'Distilling Gesture to Pure Line',
    discipline: 'Drawing Practice',
    caption:
      'Progressive pen-and-ink studies on archival paper—breaking a fully cross-hatched surfer in motion down into angular contours and minimal geometric line work.',
    poster: '/art/process-drawing.jpg',
    // embedUrl: 'https://player.vimeo.com/video/YOUR_VIDEO_ID?autoplay=1&title=0&byline=0&portrait=0',
  },
];
