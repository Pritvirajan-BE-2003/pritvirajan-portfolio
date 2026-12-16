import type { ReactNode } from 'react'

interface EditorialContainerProps {
  readonly children: ReactNode
  readonly className?: string
  readonly framed?: boolean
}

export function EditorialContainer({
  children,
  className = '',
  framed = false,
}: EditorialContainerProps) {
  const frameClasses = framed
    ? '2xl:border-x 2xl:border-[var(--color-rule)]'
    : ''

  return (
    <div
      className={`mx-auto w-full max-w-[1400px] px-4 xs:px-6 sm:px-8 lg:px-10 xl:px-12 ${frameClasses} ${className}`.trim()}
    >
      {children}
    </div>
  )
}
