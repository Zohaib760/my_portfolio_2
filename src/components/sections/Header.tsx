import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';
import type { SectionId } from '../../types/portfolio';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

interface HeaderProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  onDownloadCv: () => void;
}

export function Header({ activeSection, onSelectSection, onDownloadCv }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleMobileNavClick = (id: SectionId) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-divider">
      <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-gutter-md md:gap-gutter-lg">
        <a
          href="#home"
          onClick={() => handleMobileNavClick('home')}
          className="flex items-center gap-2.5 md:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-surface-highlight bg-surface-highlight shadow-neu-avatar shrink-0">
            <img
              src={PROFILE.portraitSrc}
              alt={PROFILE.fullName}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <span className="font-title text-title-md text-on-surface tracking-tight">
            {PROFILE.brandName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`font-label text-label-md uppercase py-2 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                  isActive
                    ? 'text-primary-hover'
                    : 'text-on-surface-variant hover:text-primary-hover'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button
            variant="with-icon"
            icon="download"
            onClick={onDownloadCv}
            className="shrink-0 whitespace-nowrap"
          >
            Download CV
          </Button>
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded bg-surface text-on-surface shadow-neu-tile hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
        >
          <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-[22px]" />
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden px-page-margin pb-gutter-lg pt-gutter-sm border-t border-divider bg-background flex flex-col gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleMobileNavClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`min-h-[44px] flex items-center px-3 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'text-primary-hover bg-surface-highlight'
                    : 'text-on-surface hover:text-primary-hover'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <Button
            variant="primary"
            icon="download"
            onClick={() => {
              onDownloadCv();
              setMobileMenuOpen(false);
            }}
            className="mt-2 w-full"
          >
            Download CV
          </Button>
        </nav>
      )}
    </header>
  );
}
