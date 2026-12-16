import { X } from 'lucide-react'
import {
  CRYSTAL_DNA_NODES,
  DNA_SEQUENCES,
  type CrystalDNANodeSpec,
  type DNASequenceId,
} from '../../data/crystalDNAData'
import { FolioBadge } from '../ui/FolioBadge'
import { HairlineRule } from '../ui/HairlineRule'

interface CrystalDNAInformationPanelProps {
  readonly activeNode: CrystalDNANodeSpec | null
  readonly isPinnedNode: boolean
  readonly activeCategoryId: DNASequenceId | null
  readonly onSelectNode: (node: CrystalDNANodeSpec) => void
  readonly onClearNode: () => void
  readonly onSelectCategory: (categoryId: DNASequenceId | null) => void
}

export function CrystalDNAInformationPanel({
  activeNode,
  isPinnedNode,
  activeCategoryId,
  onSelectNode,
  onClearNode,
  onSelectCategory,
}: CrystalDNAInformationPanelProps) {
  const activeSequence =
    DNA_SEQUENCES.find(
      (seq) => seq.id === (activeNode?.categoryId ?? activeCategoryId),
    ) ?? null

  const visibleNodes = activeCategoryId
    ? CRYSTAL_DNA_NODES.filter((node) => node.categoryId === activeCategoryId)
    : CRYSTAL_DNA_NODES

  return (
    <div className="flex flex-col gap-4">
      {/* Active Technology Node Inspector Card */}
      <article
        aria-live="polite"
        className="min-h-[232px] border border-[var(--color-rule-strong)] bg-charcoal-900/75 p-4 sm:p-5"
      >
        {activeNode ? (
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-400">
                TECHNOLOGY NODE // {activeNode.index}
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
                <FolioBadge label="Hovering" />
              )}
            </div>

            <h3 className="font-serif text-2xl font-semibold leading-tight text-ivory-50 sm:text-[1.65rem]">
              {activeNode.name}
            </h3>

            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-300">
              Category: {activeNode.categoryLabel}
            </p>

            <HairlineRule tone="subtle" className="my-3.5" />

            <div className="space-y-3 text-sm leading-relaxed">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                  Description
                </p>
                <p className="mt-1 text-ivory-100">{activeNode.description}</p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                  Implementation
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
                {activeSequence
                  ? `SEQUENCE ${activeSequence.index}`
                  : 'OBSIDIAN HELIX // 27 NODES'}
              </span>
              {activeSequence ? (
                <FolioBadge label={activeSequence.scopeLabel} />
              ) : null}
            </div>

            <h3 className="font-serif text-xl font-semibold leading-tight text-ivory-50 sm:text-2xl">
              {activeSequence
                ? activeSequence.title
                : 'Interactive Molecular Stack'}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ivory-300">
              {activeSequence
                ? `Showing ${visibleNodes.length} connected rungs in ${activeSequence.title}. Select any rung in 3D or below to inspect its verified role.`
                : 'Hover or tap any architectural rung in the 3D helix—or select a technology below—to inspect its verified node details.'}
            </p>
          </div>
        )}
      </article>

      {/* Accessible HTML Technology Sequence Index (All 27 Rungs) */}
      <div className="border border-[var(--color-rule-strong)] bg-charcoal-900/55 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
            {activeSequence
              ? `${activeSequence.title} (${visibleNodes.length})`
              : `All DNA Connections (${visibleNodes.length})`}
          </span>

          {activeCategoryId ? (
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-crimson-400 underline-offset-4 hover:underline"
            >
              Show All 27
            </button>
          ) : null}
        </div>

        <ul className="m-0 flex max-h-[260px] list-none flex-wrap gap-1.5 overflow-y-auto p-0 pr-1 lg:max-h-[300px]">
          {visibleNodes.map((node) => {
            const isSelected = activeNode?.id === node.id
            return (
              <li key={node.id}>
                <button
                  type="button"
                  onClick={() => onSelectNode(node)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-medium ${
                    isSelected
                      ? 'border-crimson-400 bg-crimson-600 text-ivory-50'
                      : 'border-[var(--color-rule-strong)] bg-charcoal-950/90 text-ivory-100 active:bg-charcoal-800 hover:border-crimson-400/70'
                  }`}
                >
                  <span
                    className={
                      isSelected ? 'text-ivory-100' : 'text-crimson-400'
                    }
                  >
                    {node.index}
                  </span>
                  <span>{node.name}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
