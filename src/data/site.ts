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
  location: 'Coastal Studio — Original Works, Custom Surfboards & Editions',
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
    'Matthew Roesener is a contemporary visual artist working across oil and mixed-media painting, custom surfboard art, and hand-cut multi-layer stencils. Rooted in coastal light, ocean movement, and quiet material restraint, his practice explores the point where functional craft meets fine art.',
    'Each work begins with slow observation—studying shifting tides, weathered limestone bluffs, and the raw geometry of water—before translating those impressions onto Belgian linen, hand-shaped foam blanks, and archival cotton paper.',
    'Whether working with cold wax and mineral pigments, freehand India ink sealed beneath fiberglass, or precision-cut mylar stencils, the goal remains constant: let surface, line, and negative space speak without excess.',
  ],
  practiceNotes: [
    { label: 'Disciplines', value: 'Oil & Mixed Media, Surfboard Art, Hand-Cut Stencils' },
    { label: 'Commissions', value: 'Select paintings & custom shaped boards available by inquiry' },
    { label: 'Studio Visits', value: 'By appointment' },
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
    id: 'cold-wax-layering',
    title: 'Oil & Cold Wax Layering',
    discipline: 'Painting Session',
    caption:
      'Building mineral glazes on raw Belgian linen with a wide steel palette knife—adding, waiting, and scraping back until an atmospheric horizon settles.',
    poster: '/art/process-painting.jpg',
    // videoSrc: '/video/oil-layering-loop.mp4',
  },
  {
    id: 'ink-on-shaped-foam',
    title: 'Hand-Painting Kōlea on Cobalt Board',
    discipline: 'Surfboard Studio',
    caption:
      'Working directly across a deep cobalt surfboard deck with a wooden palette and fine acrylic brushwork—building each coastal shorebird layer by layer.',
    poster: '/art/process-surfboard.jpg',
    // videoSrc: '/video/surfboard-ink-loop.mp4',
  },
  {
    id: 'hand-cutting-mylar',
    title: 'Cutting Multi-Layer Stencils',
    discipline: 'Stencil Practice',
    caption:
      'Translating field sketches into three- and four-layer hand-cut mylar templates—balancing razor-crisp edges against soft, misted aerosol transitions.',
    poster: '/art/process-stencil.jpg',
    // embedUrl: 'https://player.vimeo.com/video/YOUR_VIDEO_ID?autoplay=1&title=0&byline=0&portrait=0',
  },
];
