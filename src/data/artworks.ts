export type ArtworkCategory = 'Paintings' | 'Surfboard Art' | 'Stencils';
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
  'Stencils',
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
    id: 'salt-wall-no-2',
    title: 'Salt Wall No. 2',
    category: 'Stencils',
    medium: 'Four-layer hand-cut stencil and aerosol pigment on cotton rag',
    dimensions: '24 × 30 in',
    year: 2025,
    image: '/art/salt-wall-stencil.jpg',
    status: 'Available',
    description:
      'Cut from archival mylar and dusted in restrained passes of charcoal, slate gray, and sand ochre to preserve soft atmospheric overspray.',
  },
  {
    id: 'duck-dive-study',
    title: 'Duck Dive',
    category: 'Paintings',
    medium: 'Ink and colored pencil on archival paper, framed',
    dimensions: 'Framed original',
    year: 2026,
    image: '/art/dusk-over-bluffs.jpg',
    status: 'Available',
    description:
      'Signed figurative surf drawing capturing the poised moment of paddling into a steep, luminous turquoise swell.',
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
    id: 'tidal-erosion-study',
    title: 'Tidal Erosion Study',
    category: 'Stencils',
    medium: 'Multi-layer hand-cut mylar stencil and matte acrylic on archival paper',
    dimensions: '22 × 28 in',
    year: 2025,
    image: '/art/tidal-erosion-stencil.jpg',
    status: 'Sold',
    description:
      'Topographic tide contours distilled into four interlocking hand-cut layers, shifting from cool stone gray into weathered rust sienna.',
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
  {
    id: 'coastal-grid-07',
    title: 'Coastal Grid 07',
    category: 'Stencils',
    medium: 'Hand-cut stencil, graphite, and matte aerosol on birch panel',
    dimensions: '24 × 24 in',
    year: 2024,
    image: '/art/coastal-grid-stencil.jpg',
    status: 'Available',
    description:
      'Architectural horizon grids overlaid with halftone mist and hand-drawn graphite intervals on sanded birch.',
  },
];
