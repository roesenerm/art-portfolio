import { siteConfig } from '../data/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-[1440px] border-t border-hairline px-6 py-10 sm:px-10 lg:px-14">
      <div className="flex flex-col items-start justify-between gap-4 text-[12px] text-ink-faint sm:flex-row sm:items-center">
        <p>
          © {year} {siteConfig.artistName}. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <span>{siteConfig.domain}</span>
          <a
            href="#gallery"
            className="text-ink-muted transition-colors hover:text-ink"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
