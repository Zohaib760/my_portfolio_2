import { SKILLS_CONTENT } from '../../data/portfolioData';
import { SurfaceCard } from '../ui/Card';
import { TechTag } from '../ui/Chip';
import { SectionHeading } from '../ui/Typography';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <SectionHeading eyebrow={SKILLS_CONTENT.eyebrow} title={SKILLS_CONTENT.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {SKILLS_CONTENT.groups.map((group) => (
            <SurfaceCard key={group.id} as="div" className="flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-md text-on-surface">{group.title}</h3>
              <div className="flex flex-wrap gap-gutter-sm">
                {group.skills.map((skill) => (
                  <TechTag key={skill} className="px-3 py-1.5">
                    {skill}
                  </TechTag>
                ))}
              </div>
            </SurfaceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
