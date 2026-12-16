import type { ReactNode } from 'react'

interface EditorialGridProps {
  readonly children: ReactNode
  readonly variant?: 'asymmetric' | 'two-column' | 'three-column'
  readonly className?: string
}

const VARIANT_CLASSES: Record<
  NonNullable<EditorialGridProps['variant']>,
  string
> = {
  asymmetric:
    'grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-12',
  'two-column':
    'grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:gap-10',
  'three-column':
    'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8',
}

export function EditorialGrid({
  children,
  variant = 'asymmetric',
  className = '',
}: EditorialGridProps) {
  return (
    <div className={`${VARIANT_CLASSES[variant]} ${className}`.trim()}>
      {children}
    </div>
  )
}
