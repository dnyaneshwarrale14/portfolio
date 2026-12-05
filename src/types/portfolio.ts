export type SkillCategoryId = 'testing' | 'automation' | 'api' | 'tools';

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  tag: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export type ProjectCategory =
  | 'All'
  | 'Web & Mobile'
  | 'Workflow & Approvals'
  | 'Operations & Assets'
  | 'Role & Permissions';

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  domain: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  platforms: string[];
  summary: string;
  modules: string[];
  testingCoverage: string[];
  qaHighlights: string[];
  tools: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  isCompanyConfigurable?: boolean;
  location: string;
  duration: string;
  isDurationConfigurable?: boolean;
  experienceBadge: string;
  summary: string;
  responsibilities: string[];
  highlights: string[];
}

export interface PersonalConfig {
  name: string;
  role: string;
  headlineTitle: string;
  experience: string;
  location: string;
  focusAreas: string[];
  heroIntro: string;
  email: string;
  isEmailPlaceholder: boolean;
  phone: string;
  profileImage: string;
  linkedinUrl: string;
  /**
   * Optional path to a static PDF inside /public (e.g. '/Dnyaneshwar_Rale_Resume.pdf').
   * When left empty, clicking "Download Resume" generates a clean, ATS-friendly PDF on the fly.
   */
  resumeUrl: string;
  /**
   * Optional Formspree / Web3Forms / custom backend POST endpoint for the contact form.
   * When left empty, the form validates and provides an instant confirmation + mailto fallback.
   */
  contactEndpoint: string;
}
