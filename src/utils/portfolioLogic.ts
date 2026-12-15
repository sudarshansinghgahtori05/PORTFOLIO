import type {
  ArchiveCategory,
  ArchiveProject,
  SocialChannel,
  SocialPlatformId,
  VideoFormatCategory,
  VideoShowcaseItem,
} from '../data/portfolioData';

export interface ProjectBriefInput {
  name: string;
  email: string;
  services: string[];
  timeline: string;
  details: string;
}

export interface ProjectBriefErrors {
  name?: string;
  email?: string;
  services?: string;
  details?: string;
}

export function filterArchiveProjects(
  projects: ArchiveProject[],
  category: ArchiveCategory,
  query: string
): ArchiveProject[] {
  const normalizedQuery = query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = `${project.title} ${project.meta} ${project.category}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function filterVideoShowcase(
  items: VideoShowcaseItem[],
  category: VideoFormatCategory
): VideoShowcaseItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function getSocialChannelById(
  channels: SocialChannel[],
  id: SocialPlatformId
): SocialChannel {
  return channels.find((c) => c.id === id) ?? channels[0];
}

export function toggleSelection(current: string[], item: string): string[] {
  if (current.includes(item)) {
    return current.filter((entry) => entry !== item);
  }
  return [...current, item];
}

export function mergeUniqueSelections(current: string[], additions: string[]): string[] {
  const set = new Set(current);
  for (const item of additions) {
    set.add(item);
  }
  return Array.from(set);
}

export function validateProjectBrief(input: ProjectBriefInput): ProjectBriefErrors {
  const errors: ProjectBriefErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedDetails = input.details.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (input.services.length === 0) {
    errors.services = 'Select at least one service or channel you need help with.';
  }

  if (trimmedDetails.length < 12) {
    errors.details = 'Share a short sentence about your project or account goals (at least 12 characters).';
  }

  return errors;
}

export function hasBriefErrors(errors: ProjectBriefErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildBriefSummaryText(input: ProjectBriefInput): string {
  const lines = [
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Services: ${input.services.join(', ')}`,
    `Timeline: ${input.timeline || 'Flexible'}`,
    '',
    'Project / Channel Goals:',
    input.details.trim(),
  ];
  return lines.join('\n');
}

export function buildBriefMailtoHref(recipientEmail: string, input: ProjectBriefInput): string {
  const subject = `Project enquiry (${input.services.slice(0, 2).join(' + ') || 'Portfolio'}) — ${input.name.trim()}`;
  const body = buildBriefSummaryText(input);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
