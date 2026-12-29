import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Artwork, ArtworkStatus } from '../data/artworks';

interface LightboxProps {
  artworks: Artwork[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onInquire: (artwork: Artwork) => void;
}

const STATUS_META: Record<ArtworkStatus, { label: string; dotClass: string }> = {
  Available: {
    label: 'Available',
    dotClass: 'bg-status-available',
  },
  Sold: {
    label: 'Sold',
    dotClass: 'bg-status-sold',
  },
  NFS: {
    label: 'NFS — Private Collection',
    dotClass: 'bg-status-nfs',
  },
};

export function Lightbox({
  artworks,
  currentIndex,
  onClose,
  onNavigate,
  onInquire,
}: LightboxProps) {
  const artwork = artworks[currentIndex];
  const total = artworks.length;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const handlePrev = () => {
    if (total <= 1) return;
    onNavigate((currentIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    onNavigate((currentIndex + 1) % total);
  };

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (total > 1) onNavigate((currentIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (total > 1) onNavigate((currentIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [currentIndex, total, onClose, onNavigate]);

  if (!artwork) return null;

  const statusInfo = STATUS_META[artwork.status];
  const counterLabel = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${artwork.title} — Artwork details`}
      className="animate-lightbox-in fixed inset-0 z-50 flex flex-col bg-paper/98 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-hairline/70 px-6 py-4 sm:px-10 lg:px-14">
        <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint tabular-nums">
          {counterLabel}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex cursor-pointer items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
        >
          <span>Close</span>
          <X className="h-4 w-4 stroke-[1.5]" />
        </button>
      </div>

      {/* Main Viewing Stage + Metadata */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto grid min-h-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-8 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-10">
          {/* High-Res Artwork Stage */}
          <div
            className="relative flex items-center justify-center lg:col-span-8"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 48) {
                if (delta > 0) handlePrev();
                else handleNext();
              }
            }}
          >
            {total > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous artwork"
                className="absolute left-0 z-10 hidden sm:inline-flex h-11 w-11 cursor-pointer items-center justify-center text-ink-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-ink"
              >
                <ChevronLeft className="h-6 w-6 stroke-[1.25]" />
              </button>
            )}

            <div className="flex w-full items-center justify-center sm:px-14">
              <img
                key={artwork.id}
                src={artwork.image}
                alt={`${artwork.title} — ${artwork.medium}, ${artwork.year}`}
                className="animate-lightbox-in max-h-[60vh] sm:max-h-[68vh] lg:max-h-[78vh] w-auto max-w-full object-contain bg-paper-subtle"
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next artwork"
                className="absolute right-0 z-10 hidden sm:inline-flex h-11 w-11 cursor-pointer items-center justify-center text-ink-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-ink"
              >
                <ChevronRight className="h-6 w-6 stroke-[1.25]" />
              </button>
            )}
          </div>

          {/* Wall-Label Metadata */}
          <aside className="flex flex-col justify-between lg:col-span-4 lg:border-l lg:border-hairline lg:pl-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                {artwork.category}
              </p>

              <h2 className="mt-2 font-serif text-3xl sm:text-[2.25rem] font-normal leading-[1.15] text-ink">
                {artwork.title}
              </h2>

              <dl className="mt-6 space-y-3 border-t border-hairline pt-6 text-[13px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-faint">Year</dt>
                  <dd className="text-right text-ink tabular-nums">{artwork.year}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-ink-faint">Medium</dt>
                  <dd className="text-right text-ink">{artwork.medium}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-ink-faint">Dimensions</dt>
                  <dd className="text-right text-ink tabular-nums">{artwork.dimensions}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-faint">Status</dt>
                  <dd className="inline-flex items-center gap-2 text-ink">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${statusInfo.dotClass}`}
                    />
                    <span>{statusInfo.label}</span>
                  </dd>
                </div>
              </dl>

              <p className="mt-6 border-t border-hairline pt-6 text-sm leading-[1.75] text-ink-muted">
                {artwork.description}
              </p>

              <button
                type="button"
                onClick={() => onInquire(artwork)}
                className="mt-8 w-full cursor-pointer bg-ink px-6 py-3.5 text-[11px] uppercase tracking-[0.15em] text-paper transition-colors hover:bg-ink/85 focus:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
              >
                Inquire About This Piece
              </button>
            </div>

            {/* Mobile Prev/Next Controls + Desktop Keyboard Hint */}
            <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5">
              {total > 1 ? (
                <div className="flex items-center gap-6 sm:hidden">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
                  >
                    <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 stroke-[1.5]" />
                  </button>
                </div>
              ) : (
                <div className="sm:hidden" />
              )}

              <p className="hidden lg:block text-[11px] tracking-[0.06em] text-ink-faint">
                ← / → Navigate · Esc Close
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
