/**
 * Centralized navigation data for TechDenLab.
 * Single source of truth — replaces duplicated nav constants across
 * Header, DomainStickyNav, CurriculumFooter, MarketingFooter.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface DomainNavLink {
  label: string;
  targetId: string;
}

export interface ProgramLink {
  label: string;
  slug: string;
}

export interface ProgramGroup {
  category: string;
  programs: ProgramLink[];
}

// Main site navigation (Header)
export const mainNavItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Domains', href: '#domains' },
  { label: 'Success Stories', href: '#success' },
  { label: 'Contact', href: '#contact' },
];

// Domain page section navigation (DomainStickyNav)
export const domainSectionLinks: DomainNavLink[] = [
  { label: 'Overview', targetId: 'overview' },
  { label: 'Roadmap', targetId: 'roadmap' },
  { label: "What You'll Build", targetId: 'build' },
  { label: 'Outcomes', targetId: 'outcomes' },
  { label: 'Curriculum', targetId: 'curriculum' },
  { label: 'Tools', targetId: 'tools' },
  { label: 'Projects', targetId: 'projects' },
];

// All domain programs grouped by category (used in DomainStickyNav, CurriculumFooter, MarketingFooter)
export const programGroups: ProgramGroup[] = [
  {
    category: 'Cloud & Infrastructure',
    programs: [
      { label: 'AWS Cloud', slug: 'aws-cloud' },
      { label: 'DevOps', slug: 'devops' },
    ],
  },
  {
    category: 'Security',
    programs: [
      { label: 'Cyber SOC', slug: 'cyber-security' },
      { label: 'Forensics', slug: 'digital-forensics' },
    ],
  },
  {
    category: 'Data & AI',
    programs: [
      { label: 'AI/ML', slug: 'artificial-intelligence' },
      { label: 'Big Data', slug: 'big-data' },
      { label: 'SQL', slug: 'dbms' },
    ],
  },
  {
    category: 'Systems',
    programs: [
      { label: 'Networks', slug: 'computer-networking' },
      { label: 'OS', slug: 'operating-systems' },
    ],
  },
];

// Domain slug → route URL (replaces hardcoded PROGRAM_ROUTES in DomainStickyNav)
export const DOMAIN_ROUTES: Record<string, string> = Object.fromEntries(
  programGroups.flatMap(g => g.programs).map(p => [p.slug, `/domains/${p.slug}`])
);

// Flat list of all domain slugs
export const ALL_DOMAIN_SLUGS = programGroups.flatMap(g => g.programs.map(p => p.slug));
