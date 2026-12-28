import { CONTACT_CONTENT } from '../../data/portfolioData';
import { SurfaceCard } from '../ui/Card';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/Typography';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <SectionHeading eyebrow={CONTACT_CONTENT.eyebrow} title={CONTACT_CONTENT.heading} />

        <SurfaceCard as="div" className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h3 className="font-title text-title-lg text-on-surface">
              {CONTACT_CONTENT.cardTitle}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              {CONTACT_CONTENT.cardDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {CONTACT_CONTENT.channels.map((channel) => {
              const isExternal =
                channel.href.startsWith('http://') || channel.href.startsWith('https://');
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-3 p-4 rounded bg-surface-highlight border border-divider hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change min-h-[56px]"
                >
                  <div className="min-w-0 flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded bg-surface shadow-neu-tile inline-flex items-center justify-center shrink-0">
                      <Icon name={channel.icon} className="text-[20px] text-primary" />
                    </span>
                    <div className="min-w-0 flex flex-col">
                      <span className="font-label text-label-lg text-on-surface group-hover:text-primary-hover transition-colors duration-state-change ease-state-change">
                        {channel.label}
                      </span>
                      {channel.value && (
                        <span className="font-body text-body-md text-on-surface-variant truncate">
                          {channel.value}
                        </span>
                      )}
                    </div>
                  </div>

                  <Icon
                    name="arrow_outward"
                    className="text-[18px] text-on-surface-variant group-hover:text-primary transition-colors duration-state-change ease-state-change shrink-0"
                  />
                </a>
              );
            })}
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
}
