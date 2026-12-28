import { useMemo, useState } from 'react';
import { PORTFOLIO_CONTENT, PORTFOLIO_FILTERS } from '../../data/portfolioData';
import type { ProjectCategoryId, ProjectItem } from '../../types/portfolio';
import { SurfaceCard } from '../ui/Card';
import { FilterChip, TechTag } from '../ui/Chip';
import { Icon } from '../ui/Icon';
import { EyebrowLabel, SectionHeading } from '../ui/Typography';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategoryId>('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return PORTFOLIO_CONTENT.projects;
    }
    return PORTFOLIO_CONTENT.projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="portfolio"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <SectionHeading eyebrow={PORTFOLIO_CONTENT.eyebrow} title={PORTFOLIO_CONTENT.heading} />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {PORTFOLIO_FILTERS.map((filter) => (
              <FilterChip
                key={filter.id}
                active={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </FilterChip>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleProjects.map((project) => (
            <SurfaceCard
              key={project.id}
              hoverSurface
              className="h-full flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="w-full aspect-video rounded bg-surface-highlight overflow-hidden border border-divider">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <header className="flex flex-col gap-1">
                  <EyebrowLabel>{project.categoryLabel}</EyebrowLabel>
                  <h3 className="font-title text-title-lg text-on-surface">{project.title}</h3>
                </header>

                <p className="font-body text-body-md text-on-surface-variant">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <TechTag key={tag}>{tag}</TechTag>
                  ))}
                </div>
              </div>

              <footer className="pt-gutter-md border-t border-divider flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm min-h-[44px] transition-colors duration-state-change ease-state-change"
                >
                  <span>View Details</span>
                  <Icon name="arrow_outward" className="text-[16px]" />
                </button>

                {project.liveHref ? (
                  <a
                    href={project.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm min-h-[44px] transition-colors duration-state-change ease-state-change"
                  >
                    <span>{project.liveLabel ?? 'Live Site'}</span>
                    <Icon name="open_in_new" className="text-[15px]" />
                  </a>
                ) : (
                  project.statusLabel && (
                    <span className="px-2.5 py-1 rounded-full bg-surface-highlight border border-divider font-label text-label-md text-on-surface-variant">
                      {project.statusLabel}
                    </span>
                  )
                )}
              </footer>
            </SurfaceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
