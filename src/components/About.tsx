import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/site';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1440px] scroll-mt-20 border-t border-hairline px-6 py-24 sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Studio Portrait */}
        <figure className="lg:col-span-5">
          <div className="overflow-hidden bg-paper-subtle">
            <img
              src={siteConfig.portrait.image}
              alt={siteConfig.portrait.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full object-cover"
            />
          </div>
          {siteConfig.portrait.caption && (
            <figcaption className="mt-3 text-[11px] tracking-[0.06em] text-ink-faint">
              {siteConfig.portrait.caption}
            </figcaption>
          )}
        </figure>

        {/* Artist Bio & Links */}
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink"
          >
            {siteConfig.artistName}
          </h2>

          <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.8] text-ink-muted">
            {siteConfig.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 divide-y divide-hairline border-y border-hairline text-[13px]">
            {siteConfig.practiceNotes.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="shrink-0 text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                  {item.label}
                </dt>
                <dd className="text-ink sm:text-right">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {siteConfig.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-sm text-ink transition-colors hover:border-ink"
              >
                <span>{link.label}</span>
                <span className="text-ink-faint">({link.handle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5] text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
