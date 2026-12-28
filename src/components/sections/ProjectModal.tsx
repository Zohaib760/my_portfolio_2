import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { TechTag } from '../ui/Chip';
import { Icon } from '../ui/Icon';
import { EyebrowLabel } from '../ui/Typography';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-page-margin md:p-gutter-lg overflow-y-auto"
    >
      <div className="w-full max-w-xl p-card-pad rounded-md bg-background shadow-neu-modal flex flex-col gap-gutter-md my-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <EyebrowLabel>{project.categoryLabel}</EyebrowLabel>
            <h3
              id="project-modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded bg-surface text-on-surface shadow-neu-tile hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        <div className="w-full aspect-video rounded bg-surface-highlight overflow-hidden border border-divider">
          <img src={project.image} alt={project.imageAlt} className="w-full h-full object-cover" />
        </div>

        <p className="font-body text-body-md text-on-surface-variant">{project.description}</p>

        <div className="p-gutter-md rounded bg-surface-highlight border border-divider font-body text-body-md text-on-surface">
          {project.highlights}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechTag key={tag}>{tag}</TechTag>
            ))}
          </div>

          {project.liveHref && (
            <a
              href={project.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg shadow-neu-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change shrink-0"
            >
              <span>{project.liveLabel === 'Google Play' ? 'View on Google Play' : 'Visit Live Site'}</span>
              <Icon name="open_in_new" className="text-[18px]" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
