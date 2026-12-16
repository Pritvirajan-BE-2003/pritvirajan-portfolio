import { X } from 'lucide-react'
import {
  TESSERACT_TECH_NODES,
  type TesseractTechNode,
} from '../../data/tesseractData'
import { FolioBadge } from '../ui/FolioBadge'
import { HairlineRule } from '../ui/HairlineRule'

interface TesseractInformationPanelProps {
  readonly activeNode: TesseractTechNode | null
  readonly isPinnedNode: boolean
  readonly onHoverNode: (node: TesseractTechNode | null) => void
  readonly onSelectNode: (node: TesseractTechNode) => void
  readonly onClearNode: () => void
}

export function TesseractInformationPanel({
  activeNode,
  isPinnedNode,
  onHoverNode,
  onSelectNode,
  onClearNode,
}: TesseractInformationPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Active Dimensional Node Inspector Card */}
      <article
        aria-live="polite"
        className="min-h-[232px] border border-[var(--color-rule-strong)] bg-charcoal-900/75 p-4 sm:p-5"
      >
        {activeNode ? (
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-400">
                LATTICE NODE // {activeNode.index}
              </span>

              {isPinnedNode ? (
                <button
                  type="button"
                  onClick={onClearNode}
                  aria-label="Dismiss selected technology details"
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[var(--color-rule-strong)] bg-charcoal-950 px-2 text-ivory-300 hover:border-crimson-400 hover:text-ivory-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <FolioBadge label="Focused" />
              )}
            </div>

            <h3 className="font-serif text-2xl font-semibold leading-tight text-ivory-50 sm:text-[1.65rem]">
              {activeNode.name}
            </h3>

            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-300">
              {activeNode.category} · {activeNode.subDomain}
            </p>

            <HairlineRule tone="subtle" className="my-3.5" />

            <div className="space-y-3 text-sm leading-relaxed">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                  Verified Description
                </p>
                <p className="mt-1 text-ivory-100">{activeNode.description}</p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                  Implementation Context
                </p>
                <p className="mt-1 text-ivory-300">
                  {activeNode.implementation}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-400">
                DIMENSIONAL LATTICE // 09 NODES
              </span>
              <FolioBadge label="Tesseract" />
            </div>

            <h3 className="font-serif text-xl font-semibold leading-tight text-ivory-50 sm:text-2xl">
              Tools &amp; Additional Knowledge
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ivory-300">
              A four-dimensional hypercube projection mapping 9 verified
              engineering tools and foundational technologies. Hover, tap, or
              use keyboard navigation to illuminate any pathway into the central
              focus.
            </p>
          </div>
        )}
      </article>

      {/* Accessible 9-Node Dimensional Target Matrix */}
      <div className="border border-[var(--color-rule)] bg-charcoal-900/55 p-3.5 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
            Dimensional Targets (09)
          </span>
          <span className="font-mono text-[10px] text-ivory-500">
            Select to Pin
          </span>
        </div>

        <div
          role="listbox"
          aria-label="Tools and Additional Knowledge technologies"
          className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
        >
          {TESSERACT_TECH_NODES.map((node) => {
            const isSelected = activeNode?.id === node.id
            return (
              <button
                key={node.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => onHoverNode(node)}
                onMouseLeave={() => onHoverNode(null)}
                onFocus={() => onHoverNode(node)}
                onBlur={() => onHoverNode(null)}
                onClick={() => onSelectNode(node)}
                className={`flex min-h-[40px] items-center justify-between gap-2 border px-2.5 py-1.5 text-left transition-colors ${
                  isSelected
                    ? 'border-crimson-500 bg-crimson-600/20 text-ivory-50'
                    : 'border-[var(--color-rule)] bg-charcoal-950/75 text-ivory-300 hover:border-[var(--color-rule-strong)] hover:text-ivory-100'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-[10px] text-crimson-400">
                    {node.index}
                  </span>
                  <span className="truncate font-sans text-xs font-medium">
                    {node.name}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-ivory-500">
                  {node.subDomain}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
