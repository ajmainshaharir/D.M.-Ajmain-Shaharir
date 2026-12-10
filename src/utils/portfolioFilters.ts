import type {
  ExperienceDomain,
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
  SkillCluster,
  SkillDomain,
} from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterSkillClusters(
  clusters: SkillCluster[],
  domain: SkillDomain,
): SkillCluster[] {
  if (domain === 'all') {
    return clusters;
  }
  return clusters.filter((cluster) => cluster.domain === domain);
}

export function filterExperienceDeliverables(
  experience: ExperienceItem,
  domain: ExperienceDomain,
): ExperienceItem['deliverables'] {
  if (domain === 'all') {
    return experience.deliverables;
  }
  return experience.deliverables.filter((item) => item.domain === domain);
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedSubject = input.subject.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please provide a brief subject line.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipientEmail: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(input.subject.trim());
  const bodyLines = [
    `Name: ${input.name.trim()}`,
    `Reply Email: ${input.email.trim()}`,
    '',
    input.message.trim(),
  ];
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
