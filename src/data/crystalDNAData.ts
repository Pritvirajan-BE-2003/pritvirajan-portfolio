import type { ExpertiseCategory } from '../types/portfolio'

export type DNASequenceId =
  | 'frontend'
  | 'backend-database'
  | 'cloud-integrations'
  | 'tools-additional'

export interface CrystalDNASequenceMeta {
  readonly id: DNASequenceId
  readonly index: string
  readonly title: string
  readonly scopeLabel: string
  readonly focusY: number
  readonly cameraZ: number
}

export interface CrystalDNANodeSpec {
  readonly id: string
  readonly index: string
  readonly name: string
  readonly categoryId: DNASequenceId
  readonly categoryLabel: string
  readonly description: string
  readonly implementation: string
  readonly helixY: number
  readonly helixAngle: number
}

export const DNA_HELIX_RADIUS = 1.08
export const DNA_HELIX_HEIGHT = 5.4

export const DNA_SEQUENCES: readonly CrystalDNASequenceMeta[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Development',
    scopeLabel: 'Core Stack',
    focusY: 1.75,
    cameraZ: 4.5,
  },
  {
    id: 'backend-database',
    index: '02',
    title: 'Backend and Database',
    scopeLabel: 'Platform & APIs',
    focusY: 0.42,
    cameraZ: 4.5,
  },
  {
    id: 'cloud-integrations',
    index: '03',
    title: 'Cloud and Integrations',
    scopeLabel: 'Edge & Services',
    focusY: -0.68,
    cameraZ: 4.4,
  },
  {
    id: 'tools-additional',
    index: '04',
    title: 'Tools and Additional Knowledge',
    scopeLabel: 'Workflow & Fundamentals',
    focusY: -1.85,
    cameraZ: 4.6,
  },
] as const

interface RawTechEntry {
  readonly name: string
  readonly categoryId: DNASequenceId
  readonly categoryLabel: string
  readonly description: string
  readonly implementation: string
}

const RAW_TECH_ENTRIES: readonly RawTechEntry[] = [
  // SEQUENCE 01 — FRONTEND DEVELOPMENT (8)
  {
    name: 'HTML5',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Semantic document structure, accessible landmarks, and SEO-ready markup.',
    implementation: 'Accessible section landmarks, metadata, and structured web layouts.',
  },
  {
    name: 'CSS3',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Responsive layout styling, custom properties, and motion-safe visual polish.',
    implementation: 'Responsive grids, fluid typography, and pointer-safe transitions.',
  },
  {
    name: 'JavaScript',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Interactive client-side logic, DOM workflows, and asynchronous integration.',
    implementation: 'Browser event handling, API integration, and modular client scripts.',
  },
  {
    name: 'TypeScript',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Type-safe frontend architecture with strict interfaces and maintainable models.',
    implementation: 'React + TypeScript component architecture and strict data typing.',
  },
  {
    name: 'React.js',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Component-based frontend development for interactive web applications.',
    implementation: 'React + TypeScript + Vite interfaces and publishing workflows.',
  },
  {
    name: 'Tailwind CSS',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Utility-first styling and design token systems for responsive interfaces.',
    implementation: 'Tailwind CSS 4 theme tokens, responsive grids, and UI primitives.',
  },
  {
    name: 'Vite',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Fast frontend build tooling, modular bundling, and lazy code-splitting.',
    implementation: 'Vite + TypeScript production builds and React development.',
  },
  {
    name: 'TanStack Router',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Development',
    description: 'Type-safe client-side routing for multi-view React web applications.',
    implementation: 'Structured route hierarchies and typed navigation workflows.',
  },

  // SEQUENCE 02 — BACKEND AND DATABASE (6)
  {
    name: 'Supabase',
    categoryId: 'backend-database',
    categoryLabel: 'Backend and Database',
    description: 'Backend-as-a-service platform for database, auth, storage, and edge logic.',
    implementation: 'Integrated backend services supporting web publishing workflows.',
  },
  {
    name: 'PostgreSQL',
    categoryId: 'backend-database',
    categoryLabel: 'Backend and Database',
    description: 'Relational data modeling and structured querying for web platforms.',
    implementation: 'Supabase PostgreSQL integration for article and platform records.',
  },
  {
    name: 'Supabase Authentication',
    categoryId: 'backend-database',
    categoryLabel: 'Backend and Database',
    description: 'User authentication and session management for protected dashboards.',
    implementation: 'Role-gated access for admin dashboard and publishing workflows.',
  },
  {
    name: 'Supabase Storage',
    categoryId: 'backend-database',
    categoryLabel: 'Backend and Database',
    description: 'Managed media and asset storage integrated with web publishing flows.',
    implementation: 'Media asset handling within digital publishing workflows.',
  },
  {
    name: 'Supabase Edge Functions',
    categoryId: 'backend-database',
    categoryLabel: 'Backend and Database',
    description: 'Serverless edge endpoints bridging frontend apps and external APIs.',
    implementation: 'Server-side Gemini API integration through Supabase Edge Functions.',
  },
  {
    name: 'REST API Integration',
    categoryId: 'backend-database',
    categoryLabel: 'Backend and Database',
    description: 'Connecting React client interfaces with structured HTTP/JSON endpoints.',
    implementation: 'Typed request/response handling across web platform services.',
  },

  // SEQUENCE 03 — CLOUD AND INTEGRATIONS (4)
  {
    name: 'Cloudflare Workers',
    categoryId: 'cloud-integrations',
    categoryLabel: 'Cloud and Integrations',
    description: 'Edge deployment and serverless execution for web platform delivery.',
    implementation: 'Cloudflare Workers deployment for digital publishing platform.',
  },
  {
    name: 'Gemini API',
    categoryId: 'cloud-integrations',
    categoryLabel: 'Cloud and Integrations',
    description: 'AI API integration routed securely through serverless edge functions.',
    implementation: 'Gemini API integration through Supabase Edge Functions.',
  },
  {
    name: 'Google Analytics 4',
    categoryId: 'cloud-integrations',
    categoryLabel: 'Cloud and Integrations',
    description: 'Web analytics instrumentation for tracking audience and page engagement.',
    implementation: 'GA4 integration on the Tamil digital publishing platform.',
  },
  {
    name: 'Google AdSense',
    categoryId: 'cloud-integrations',
    categoryLabel: 'Cloud and Integrations',
    description: 'Ad monetization integration alongside manual advertising placements.',
    implementation: 'Google AdSense and manual ad placement integration.',
  },

  // SEQUENCE 04 — TOOLS AND ADDITIONAL KNOWLEDGE (9)
  {
    name: 'Git',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Version control workflow for tracking changes and branching.',
    implementation: 'Source history management across web and academic projects.',
  },
  {
    name: 'GitHub',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Remote repository hosting, code collaboration, and project tracking.',
    implementation: 'Repository management for application source code.',
  },
  {
    name: 'Python',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'General-purpose programming and scripting knowledge.',
    implementation: 'Programming workflows and foundational prototype scripting.',
  },
  {
    name: 'C#',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Object-oriented programming knowledge in the C# language.',
    implementation: 'Foundational language knowledge within the broader toolset.',
  },
  {
    name: 'Node.js Fundamentals',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Foundational server-side JavaScript runtime concepts and tooling.',
    implementation: 'Basic backend runtime concepts and npm-based frontend tooling.',
  },
  {
    name: 'MongoDB Fundamentals',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Foundational document-oriented NoSQL database concepts.',
    implementation: 'Working familiarity with document storage structures.',
  },
  {
    name: 'Power BI',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Business intelligence visualization and reporting tool familiarity.',
    implementation: 'Analytical reporting and visual data summaries.',
  },
  {
    name: 'Azure Cloud',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Cloud platform familiarity across Microsoft Azure services.',
    implementation: 'Foundational cloud concepts and service familiarity.',
  },
  {
    name: 'Microsoft 365',
    categoryId: 'tools-additional',
    categoryLabel: 'Tools and Additional Knowledge',
    description: 'Productivity and collaborative suite tools for documentation and operations.',
    implementation: 'Operational documentation and team workflow support.',
  },
] as const

const TOTAL_NODES = RAW_TECH_ENTRIES.length
const TOP_Y = DNA_HELIX_HEIGHT / 2
const BOTTOM_Y = -DNA_HELIX_HEIGHT / 2

export const CRYSTAL_DNA_NODES: readonly CrystalDNANodeSpec[] =
  RAW_TECH_ENTRIES.map((entry, idx) => {
    const t = idx / (TOTAL_NODES - 1)
    const helixY = TOP_Y + (BOTTOM_Y - TOP_Y) * t
    const helixAngle = idx * 0.42

    return {
      id: entry.name,
      index: String(idx + 1).padStart(3, '0'),
      name: entry.name,
      categoryId: entry.categoryId,
      categoryLabel: entry.categoryLabel,
      description: entry.description,
      implementation: entry.implementation,
      helixY,
      helixAngle,
    }
  })

export function getSequenceForCategories(
  categories: readonly ExpertiseCategory[],
): readonly CrystalDNASequenceMeta[] {
  return DNA_SEQUENCES.filter((seq) =>
    categories.some((cat) => cat.id === seq.id),
  )
}
