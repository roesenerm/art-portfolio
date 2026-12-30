export type ArtworkCategory = 'Paintings' | 'Surfboard Art' | 'Drawings';
export type ArtworkStatus = 'Available' | 'Sold' | 'NFS';

export interface Artwork {
  id: string;
  title: string;
  category: ArtworkCategory;
  medium: string;
  dimensions: string;
  year: number;
  image: string;
  status: ArtworkStatus;
  description: string;
}

export const ARTWORK_CATEGORIES: readonly ('All' | ArtworkCategory)[] = [
  'All',
  'Paintings',
  'Surfboard Art',
  'Drawings',
] as const;

/**
 * Portfolio catalog.
 *
 * To add a new piece:
 * 1. Place your image inside `public/art/` (e.g., `public/art/my-piece.jpg`).
 * 2. Add a new object to the `artworks` array below with `image: '/art/my-piece.jpg'`.
 * Items appear in the exact order listed here (newest or featured first works best).
 */
export const artworks: Artwork[] = [
  {
    id: 'water-lilies-bridge',
    title: 'Water Lilies & Blue Bridge',
    category: 'Paintings',
    medium: 'Acrylic on canvas, framed in walnut',
    dimensions: 'Framed original',
    year: 2026,
    image: '/art/low-tide-study.jpg',
    status: 'Available',
    description:
      'Impressionist study of an arched cerulean footbridge reflected over layered water lilies, dappled canopy greens, and warm afternoon light.',
  },
  {
    id: 'tropical-botanicals-board',
    title: 'Tropical Botanicals',
    category: 'Surfboard Art',
    medium: 'Hand-painted acrylic on custom surfboard',
    dimensions: 'Custom surfboard',
    year: 2026,
    image: '/art/kelp-drift-board.jpg',
    status: 'Available',
    description:
      'Birds of paradise, red ginger blossoms, and layered coastal palm fronds painted across a bright off-white board.',
  },
  {
    id: 'surfer-form-study',
    title: 'Surfer Study — Form to Line',
    category: 'Drawings',
    medium: 'Pen and ink on archival paper, framed',
    dimensions: 'Framed original',
    year: 2026,
    image: '/art/surfer-form-study.jpg',
    status: 'Available',
    description:
      'Signed three-stage figurative study moving from detailed ink cross-hatching to simplified contours and minimal geometric line abstraction.',
  },
  {
    id: 'cobalt-plumeria-board',
    title: 'Cobalt Plumeria',
    category: 'Surfboard Art',
    medium: 'Hand-painted acrylic on surfboard',
    dimensions: 'Custom surfboard',
    year: 2026,
    image: '/art/monsoon-twin-fish.jpg',
    status: 'Available',
    description:
      'Deep cobalt blue deck layered with shadow palm fronds, a crisp white center stringer stripe, and hand-painted plumeria blossoms.',
  },
  {
    id: 'duck-dive-study',
    title: 'Duck Dive',
    category: 'Drawings',
    medium: 'Ink and colored pencil on archival paper, framed',
    dimensions: 'Framed original',
    year: 2026,
    image: '/art/dusk-over-bluffs.jpg',
    status: 'Available',
    description:
      'Signed figurative surf drawing capturing the poised moment of paddling into a steep, luminous turquoise swell.',
  },
  {
    id: 'coral-roof-palms',
    title: 'Coral Roof & Palms',
    category: 'Paintings',
    medium: 'Acrylic on canvas, framed in hardwood',
    dimensions: 'Framed original',
    year: 2026,
    image: '/art/palm-cottage-painting.jpg',
    status: 'Available',
    description:
      'Sunlit study of a golden coastal bungalow with coral-pink roofs, deep cobalt and teal palm trunks, and vibrant tropical garden blooms under an island sky.',
  },
  {
    id: 'moonrise-swell-installation',
    title: 'Moonrise & Swell — Coastal View',
    category: 'Surfboard Art',
    medium: 'Hand-painted acrylic on longboard',
    dimensions: 'Custom longboard',
    year: 2026,
    image: '/art/winter-swell-nocturne.jpg',
    status: 'Available',
    description:
      'Interior architectural view of the Moonrise & Swell longboard framed beneath tropical palms and natural coastal light.',
  },
  {
    id: 'kolea-cobalt-board',
    title: 'Kōlea — Cobalt Surfboard',
    category: 'Surfboard Art',
    medium: 'Hand-painted acrylic on surfboard',
    dimensions: 'Custom surfboard',
    year: 2026,
    image: '/art/kolea-surfboard.jpg',
    status: 'Available',
    description:
      'Close-up study of hand-painted Pacific golden plovers (kōlea) with finely speckled ochre, ivory, and charcoal plumage across a deep cobalt blue deck.',
  },
  {
    id: 'moonrise-swell-longboard',
    title: 'Moonrise & Swell Longboard',
    category: 'Surfboard Art',
    medium: 'Hand-painted acrylic on longboard',
    dimensions: 'Custom longboard',
    year: 2026,
    image: '/art/ochre-noserider.jpg',
    status: 'Available',
    description:
      'Full-length custom longboard transitioning from a starlit crescent moon and vivid sunset sky to a curling turquoise wave and hand-painted sea life below.',
  },
];
