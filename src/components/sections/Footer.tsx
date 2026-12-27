import { PROFILE } from '../../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-background border-t border-divider">
      <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left">
        <p className="font-body text-body-md text-on-surface-variant">{PROFILE.copyright}</p>
        <div className="flex items-center gap-gutter-md">
          <a
            href="#home"
            className="font-label text-label-md text-on-surface-variant hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm transition-colors duration-state-change ease-state-change"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
