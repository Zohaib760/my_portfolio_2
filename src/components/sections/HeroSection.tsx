import { PROFILE, SOCIAL_LINKS } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { TechTag } from '../ui/Chip';
import { EyebrowLabel } from '../ui/Typography';

export function HeroSection() {
  return (
    <section
      id="home"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-gutter-xl lg:gap-x-gutter-xl lg:gap-y-gutter-lg items-center">
        {/* Intro & Primary CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <EyebrowLabel>{PROFILE.eyebrow}</EyebrowLabel>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Hi, I’m <span className="text-primary">{PROFILE.fullName}</span>
              <br />
              {PROFILE.roleTitle}
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {PROFILE.heroSummary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md">
            <Button variant="primary" href="#portfolio" className="w-full sm:w-auto">
              View Portfolio
            </Button>
            <Button variant="secondary" href="#contact" className="w-full sm:w-auto">
              Contact Me
            </Button>
          </div>
        </div>

        {/* Portrait Frame (below CTAs on mobile, right column on desktop) */}
        <div className="lg:col-span-5 lg:row-span-2 flex justify-center lg:justify-end">
          <div className="w-full max-w-[400px] p-gutter-sm md:p-gutter-md rounded-md bg-surface shadow-neu-raised md:shadow-neu-portrait">
            <div className="w-full aspect-[3/4] rounded bg-surface-highlight overflow-hidden">
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.portraitAlt}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Social & Core Stack Row */}
        <div className="lg:col-span-7 lg:pt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <EyebrowLabel muted>FIND WITH ME</EyebrowLabel>
            <div className="flex items-center gap-gutter-md">
              {SOCIAL_LINKS.map((link) => (
                <Button
                  key={link.id}
                  variant="icon"
                  href={link.href}
                  icon={link.icon}
                  aria-label={link.ariaLabel}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <EyebrowLabel muted>CORE STACK</EyebrowLabel>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {PROFILE.coreStack.map((tech) => (
                <TechTag key={tech} variant="extruded">
                  {tech}
                </TechTag>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
