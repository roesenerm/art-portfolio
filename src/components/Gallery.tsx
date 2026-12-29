import { useMemo, useState } from 'react';
import {
  ARTWORK_CATEGORIES,
  type Artwork,
  type ArtworkCategory,
} from '../data/artworks';
import { useColumnCount } from '../hooks/useColumnCount';

export type FilterCategory = 'All' | ArtworkCategory;

interface GalleryProps {
  artworks: Artwork[];
  activeCategory: FilterCategory;
  onCategoryChange: (category: FilterCategory) => void;
  onSelectArtwork: (artwork: Artwork) => void;
}

function ArtworkTile({
  artwork,
  onSelect,
}: {
  artwork: Artwork;
  onSelect: (artwork: Artwork) => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className="animate-gallery-in">
      <button
        type="button"
        onClick={() => onSelect(artwork)}
        aria-label={`View ${artwork.title} (${artwork.year})`}
        className="group relative block w-full cursor-pointer overflow-hidden bg-paper-subtle text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
      >
        <img
          src={artwork.image}
          alt={`${artwork.title} — ${artwork.medium}, ${artwork.year}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`block h-auto w-full transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.015] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle desktop/keyboard hover overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden sm:flex flex-col justify-end bg-gradient-to-t from-ink/65 via-ink/15 to-transparent p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <span className="font-serif text-[1.3rem] font-normal leading-snug text-paper">
            {artwork.title}
          </span>
          <span className="mt-0.5 text-[11px] tracking-[0.1em] text-paper/80 tabular-nums">
            {artwork.year}
          </span>
        </div>
      </button>

      {/* Quiet caption for touch/mobile viewports without hover */}
      <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 sm:hidden">
        <span className="font-serif text-[1.05rem] text-ink">{artwork.title}</span>
        <span className="shrink-0 text-[11px] tracking-[0.08em] text-ink-faint tabular-nums">
          {artwork.year}
        </span>
      </figcaption>
    </figure>
  );
}

export function Gallery({
  artworks,
  activeCategory,
  onCategoryChange,
  onSelectArtwork,
}: GalleryProps) {
  const columnCount = useColumnCount();

  const counts = useMemo(() => {
    const map: Record<FilterCategory, number> = {
      All: artworks.length,
      Paintings: 0,
      'Surfboard Art': 0,
      Stencils: 0,
    };
    for (const piece of artworks) {
      map[piece.category] += 1;
    }
    return map;
  }, [artworks]);

  const filteredArtworks = useMemo(() => {
    if (activeCategory === 'All') return artworks;
    return artworks.filter((piece) => piece.category === activeCategory);
  }, [artworks, activeCategory]);

  // Distribute items row-major across responsive columns so featured pieces sit across the top row
  const columns = useMemo(() => {
    const buckets: Artwork[][] = Array.from({ length: columnCount }, () => []);
    filteredArtworks.forEach((piece, index) => {
      buckets[index % columnCount].push(piece);
    });
    return buckets;
  }, [filteredArtworks, columnCount]);

  return (
    <section
      id="gallery"
      aria-label="Artwork Gallery"
      className="mx-auto max-w-[1440px] scroll-mt-20 px-6 pt-6 pb-24 sm:px-10 sm:pt-10 sm:pb-32 lg:px-14"
    >
      {/* Category Filter Bar */}
      <div className="mb-10 sm:mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <div
          role="tablist"
          aria-label="Filter works by medium"
          className="flex flex-wrap items-center gap-x-7 gap-y-3 sm:gap-x-9"
        >
          {ARTWORK_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(category)}
                className={`relative cursor-pointer pb-1 text-[12px] uppercase tracking-[0.12em] transition-colors ${
                  isSelected ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span>{category}</span>
                <span className="ml-1.5 text-[10px] text-ink-faint tabular-nums">
                  {counts[category]}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[17px] h-px bg-ink transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <p className="hidden md:block text-[11px] uppercase tracking-[0.12em] text-ink-faint">
          Selected Works
        </p>
      </div>

      {/* Variable-Aspect Masonry Grid */}
      {filteredArtworks.length === 0 ? (
        <p className="py-20 text-center text-sm text-ink-muted">
          No works currently listed in this category.
        </p>
      ) : (
        <div
          key={activeCategory}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 items-start"
        >
          {columns.map((columnItems, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-8 lg:gap-10">
              {columnItems.map((piece) => (
                <ArtworkTile
                  key={piece.id}
                  artwork={piece}
                  onSelect={onSelectArtwork}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
