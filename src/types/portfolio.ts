export type SectionId = 'home' | 'about' | 'services' | 'portfolio' | 'skills' | 'resume' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface SocialLink {
  id: string;
  label: string;
  ariaLabel: string;
  icon: string;
  href: string;
}

export interface StatItem {
  id: string;
  value: string;
  description: string;
  accent?: boolean;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export type ProjectCategoryId = 'all' | 'web' | 'mobile' | 'desktop';

export interface ProjectFilterOption {
  id: ProjectCategoryId;
  label: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  highlights: string;
  image: string;
  imageAlt: string;
  tags: string[];
  liveHref?: string;
  liveLabel?: string;
  statusLabel?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export type ResumeTabId = 'experience' | 'education' | 'certifications';

export interface ResumeEntry {
  id: string;
  period: string;
  badge?: string;
  title: string;
  organization: string;
  description: string;
  credentialHref?: string;
  credentialLabel?: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value?: string;
  icon: string;
  href: string;
}
