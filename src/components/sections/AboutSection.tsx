import { ABOUT_CONTENT } from '../../data/portfolioData';
import { SurfaceCard } from '../ui/Card';
import { SectionHeading } from '../ui/Typography';

export function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <SectionHeading eyebrow={ABOUT_CONTENT.eyebrow} title={ABOUT_CONTENT.heading} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-md">
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {ABOUT_CONTENT.leadParagraph}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {ABOUT_CONTENT.secondaryParagraph}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {ABOUT_CONTENT.aiParagraph}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {ABOUT_CONTENT.devOpsParagraph}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {ABOUT_CONTENT.stats.map((stat) => (
              <SurfaceCard key={stat.id} as="div" className="flex flex-col justify-center gap-1">
                <span
                  className={`font-headline text-headline-md tabular-nums ${
                    stat.accent ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  {stat.description}
                </span>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
