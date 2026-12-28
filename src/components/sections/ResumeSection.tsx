import { useState, type KeyboardEvent } from 'react';
import { RESUME_CONTENT } from '../../data/portfolioData';
import type { ResumeTabId } from '../../types/portfolio';
import { SurfaceCard } from '../ui/Card';
import { Icon } from '../ui/Icon';
import { EyebrowLabel, SectionHeading } from '../ui/Typography';

export function ResumeSection() {
  const [activeTab, setActiveTab] = useState<ResumeTabId>('experience');

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const tabs = RESUME_CONTENT.tabs;
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];
    setActiveTab(nextTab.id);
    document.getElementById(`tab-${nextTab.id}`)?.focus();
  };

  const entries = RESUME_CONTENT.entries[activeTab];

  return (
    <section
      id="resume"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <SectionHeading eyebrow={RESUME_CONTENT.eyebrow} title={RESUME_CONTENT.heading} />

          <div
            role="tablist"
            aria-label="Resume sections"
            className="self-start lg:self-auto flex flex-wrap p-1.5 rounded-md bg-surface shadow-neu-inset gap-1"
          >
            {RESUME_CONTENT.tabs.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`min-h-[44px] px-4 md:px-5 py-2 rounded font-label text-label-lg transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-surface-highlight text-primary-hover shadow-neu-tab-active'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className={`grid grid-cols-1 ${
            entries.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'
          } gap-gutter-lg`}
        >
          {entries.map((entry) => (
            <SurfaceCard key={entry.id} className="flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <EyebrowLabel className="tabular-nums">{entry.period}</EyebrowLabel>
                  {entry.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-highlight border border-divider font-label text-label-md text-on-surface-variant">
                      {entry.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-title text-title-lg text-on-surface">{entry.title}</h3>
                <p className="font-label text-label-md text-on-surface">{entry.organization}</p>
                <p className="font-body text-body-md text-on-surface-variant">{entry.description}</p>
              </div>

              {entry.credentialHref && (
                <div className="pt-gutter-sm border-t border-divider">
                  <a
                    href={entry.credentialHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm min-h-[40px] transition-colors duration-state-change ease-state-change"
                  >
                    <Icon name="verified" className="text-[18px]" />
                    <span>{entry.credentialLabel ?? 'Verify Credential'}</span>
                    <Icon name="open_in_new" className="text-[15px]" />
                  </a>
                </div>
              )}
            </SurfaceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
