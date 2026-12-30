import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { processEntries, type ProcessEntry } from '../data/site';

function ProcessCard({ entry }: { entry: ProcessEntry }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [embedActive, setEmbedActive] = useState(false);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-subtle">
        {/* Embedded video clip (Vimeo / YouTube) — click-to-load for zero page bloat */}
        {entry.embedUrl ? (
          embedActive ? (
            <iframe
              src={entry.embedUrl}
              title={entry.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEmbedActive(true)}
              aria-label={`Play ${entry.title} studio video`}
              className="group relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-ink"
            >
              <img
                src={entry.poster}
                alt={entry.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/15 transition-colors group-hover:bg-ink/25">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper/90 text-ink transition-transform duration-300 group-hover:scale-105">
                  <Play className="h-4 w-4 translate-x-0.5 fill-ink stroke-ink" />
                </span>
              </span>
            </button>
          )
        ) : entry.videoSrc && !videoFailed ? (
          /* Local silent .mp4 studio loop */
          <>
            <video
              ref={videoRef}
              src={entry.videoSrc}
              poster={entry.poster}
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={isPlaying ? `Pause ${entry.title}` : `Play ${entry.title}`}
              className="absolute right-3 bottom-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-paper/85 text-ink backdrop-blur-xs transition-opacity hover:bg-paper"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 stroke-[1.75]" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-px stroke-[1.75]" />
              )}
            </button>
          </>
        ) : (
          /* Studio photograph / poster frame */
          <img
            src={entry.poster}
            alt={entry.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="mt-5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          {entry.discipline}
        </p>
        <h3 className="mt-1.5 font-serif text-[1.45rem] font-normal leading-snug text-ink">
          {entry.title}
        </h3>
        <p className="mt-2.5 text-sm leading-[1.7] text-ink-muted">
          {entry.caption}
        </p>
      </div>
    </article>
  );
}

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto max-w-[1440px] scroll-mt-20 border-t border-hairline px-6 py-24 sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="max-w-xl">
        <p className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          Studio
        </p>
        <h2
          id="process-heading"
          className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink"
        >
          Process
        </h2>
        <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-ink-muted">
          Notes and studies from the studio—mixing coastal palettes, hand-painting
          custom surfboards, and distilling surf movement into crisp pen-and-ink
          line studies.
        </p>
      </div>

      <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-12">
        {processEntries.map((entry) => (
          <ProcessCard key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
}
