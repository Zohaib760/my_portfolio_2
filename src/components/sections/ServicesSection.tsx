import { SERVICES_CONTENT } from '../../data/portfolioData';
import { SurfaceCard } from '../ui/Card';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/Typography';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <SectionHeading eyebrow={SERVICES_CONTENT.eyebrow} title={SERVICES_CONTENT.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {SERVICES_CONTENT.items.map((service) => (
            <SurfaceCard
              key={service.id}
              hoverLift
              hoverSurface
              className="h-full flex flex-col gap-gutter-md"
            >
              <header className="flex flex-col gap-3">
                <Icon name={service.icon} className="text-[28px] md:text-[32px] text-primary" />
                <h3 className="font-title text-title-lg text-on-surface">{service.title}</h3>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">{service.description}</p>
            </SurfaceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
