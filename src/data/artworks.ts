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
    id: 'low-tide-study-iv',
    title: 'Low Tide Study IV',
    category: 'Paintings',
    medium: 'Oil and cold wax on Belgian linen',
    dimensions: '36 × 48 in',
    year: 2026,
    image: '/art/low-tide-study.jpg',
    status: 'Available',
    description:
      'Built across twelve translucent mineral glazes and scraped back with a wide steel knife to echo receding coastal flats at first light.',
  },
  {
    id: 'kelp-drift-midlength',
    title: "Kelp Drift (7'4\" Mid-Length)",
    category: 'Surfboard Art',
    medium: 'Pigmented resin tint and acrylic ink under fiberglass',
    dimensions: '88 × 21.5 in',
    year: 2026,
    image: '/art/kelp-drift-board.jpg',
    status: 'Sold',
    description:
      'Botanical kelp silhouettes painted directly onto a hand-shaped single-fin blank before sealing in a smoky translucent resin lamination.',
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
    id: 'dusk-over-bluffs',
    title: 'Dusk Over the Bluffs',
    category: 'Paintings',
    medium: 'Acrylic, raw charcoal, and earth pigment on birch panel',
    dimensions: '30 × 30 in',
    year: 2025,
    image: '/art/dusk-over-bluffs.jpg',
    status: 'Available',
    description:
      'Warm ochre washes and raw charcoal lines balanced against bare wood grain, capturing the brief stillness after sunset along the headland.',
  },
  {
    id: 'monsoon-twin-fish',
    title: "Monsoon Line (5'10\" Twin Fish)",
    category: 'Surfboard Art',
    medium: 'Hand-painted India ink and satin resin over PU foam',
    dimensions: '70 × 20.75 in',
    year: 2025,
    image: '/art/monsoon-twin-fish.jpg',
    status: 'NFS',
    description:
      'Fluid sumi-style India ink strokes applied freehand across a classic swallowtail twin fish prior to glassing. Held in the artist studio collection.',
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
    id: 'winter-swell-nocturne',
    title: 'Winter Swell Nocturne',
    category: 'Paintings',
    medium: 'Oil on raw Belgian linen',
    dimensions: '40 × 54 in',
    year: 2024,
    image: '/art/winter-swell-nocturne.jpg',
    status: 'Sold',
    description:
      'A restrained study of deep winter groundswell under an overcast silver sky, painted wet-on-wet with dry-brushed titanium highlights.',
  },
  {
    id: 'ochre-and-salt-noserider',
    title: "Ochre & Salt (9'6\" Noserider)",
    category: 'Surfboard Art',
    medium: 'Freehand brush enamel, mineral wash, and gloss resin',
    dimensions: '114 × 23 in',
    year: 2024,
    image: '/art/ochre-noserider.jpg',
    status: 'Available',
    description:
      'Color-field bands in burnt ochre, bone white, and charcoal laminated across a traditional single-fin noserider—built to ride or hang.',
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
