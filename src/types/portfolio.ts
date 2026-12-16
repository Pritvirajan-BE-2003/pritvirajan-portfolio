export type SectionId =
  | 'hero'
  | 'about'
  | 'expertise'
  | 'experience'
  | 'internships'
  | 'projects'
  | 'experiments'
  | 'education'
  | 'certifications'
  | 'contact'

export interface NavItem {
  readonly id: SectionId
  readonly index: string
  readonly label: string
  readonly shortLabel: string
  readonly href: `#${SectionId}`
}

export type ProjectStatus = 'completed' | 'in-progress' | 'planned' | 'simulation'

export interface PortfolioLink {
  readonly label: string
  readonly url: string
  readonly kind: 'live' | 'source' | 'case-study' | 'external'
}

export interface ExpertiseCategory {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly scopeLabel?: string
  readonly items: readonly string[]
}

export interface ExperienceItem {
  readonly id: string
  readonly organization: string
  readonly role?: string
  readonly period?: string
  readonly location?: string
  readonly summary?: string
  readonly highlights: readonly string[]
  readonly stack: readonly string[]
}

export interface InternshipItem {
  readonly id: string
  readonly index: string
  readonly kind: 'Internship' | 'Industrial Training'
  readonly organization: string
  readonly location: string
  readonly role: string
  readonly domain?: string
  readonly duration: string
  readonly period?: string
}

export interface ProjectItem {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly status: ProjectStatus
  readonly categoryLabel?: string
  readonly summary?: string
  readonly highlights: readonly string[]
  readonly stack: readonly string[]
  readonly links: readonly PortfolioLink[]
}

export interface ExperimentItem {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly scopeLabel?: string
  readonly summary?: string
  readonly stack: readonly string[]
  readonly links: readonly PortfolioLink[]
}

export interface EducationItem {
  readonly id: string
  readonly degree?: string
  readonly field?: string
  readonly institution?: string
  readonly university?: string
  readonly cgpa?: string
  readonly period?: string
  readonly location?: string
  readonly notes?: string
}

export interface CertificationItem {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly issuer?: string
}

export interface ContactChannel {
  readonly id: string
  readonly label: string
  readonly value: string
  readonly href: string
  readonly kind: 'email' | 'phone' | 'github' | 'linkedin' | 'other'
  readonly ariaLabel?: string
}

export interface AboutHighlight {
  readonly label: string
  readonly value: string
}

export interface PortfolioProfile {
  readonly name: string
  readonly shortName: string
  readonly headline: string
  readonly editionLabel: string
  readonly aboutLead?: string
  readonly aboutBody: readonly string[]
  readonly aboutHighlights: readonly AboutHighlight[]
  readonly expertise: readonly ExpertiseCategory[]
  readonly experience: readonly ExperienceItem[]
  readonly internships: readonly InternshipItem[]
  readonly projects: readonly ProjectItem[]
  readonly experiments: readonly ExperimentItem[]
  readonly education: readonly EducationItem[]
  readonly certifications: readonly CertificationItem[]
  readonly contacts: readonly ContactChannel[]
}
