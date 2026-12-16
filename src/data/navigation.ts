import type { NavItem } from '../types/portfolio'

export const SECTION_NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'about',
    index: '01',
    label: 'About',
    shortLabel: 'About',
    href: '#about',
  },
  {
    id: 'expertise',
    index: '02',
    label: 'Technical Expertise',
    shortLabel: 'Expertise',
    href: '#expertise',
  },
  {
    id: 'experience',
    index: '03',
    label: 'Experience',
    shortLabel: 'Experience',
    href: '#experience',
  },
  {
    id: 'internships',
    index: '04',
    label: 'Internships & Training',
    shortLabel: 'Internships',
    href: '#internships',
  },
  {
    id: 'projects',
    index: '05',
    label: 'Selected Projects',
    shortLabel: 'Projects',
    href: '#projects',
  },
  {
    id: 'experiments',
    index: '06',
    label: 'Experiments & Mini Apps',
    shortLabel: 'Lab',
    href: '#experiments',
  },
  {
    id: 'education',
    index: '07',
    label: 'Education',
    shortLabel: 'Education',
    href: '#education',
  },
  {
    id: 'certifications',
    index: '08',
    label: 'Certifications',
    shortLabel: 'Credentials',
    href: '#certifications',
  },
  {
    id: 'contact',
    index: '09',
    label: 'Contact',
    shortLabel: 'Contact',
    href: '#contact',
  },
] as const
