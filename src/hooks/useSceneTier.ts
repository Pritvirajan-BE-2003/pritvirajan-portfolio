import { useEffect, useState } from 'react'

export type SceneTier = 'desktop' | 'tablet' | 'mobile' | 'static'

interface NavigatorWithCapabilities extends Navigator {
  readonly deviceMemory?: number
  readonly connection?: {
    readonly saveData?: boolean
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext('webgl2') ??
      canvas.getContext('webgl')

    return gl !== null
  } catch {
    return false
  }
}

function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false

  const nav = navigator as NavigatorWithCapabilities
  if (nav.connection?.saveData) return true
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) {
    return true
  }
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) {
    return true
  }

  return false
}

function computeSceneTier(webglSupported: boolean): SceneTier {
  if (typeof window === 'undefined') return 'static'

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  if (!webglSupported || prefersReducedMotion || isLowPowerDevice()) {
    return 'static'
  }

  const width = window.innerWidth
  if (width >= 1024) return 'desktop'
  if (width >= 640) return 'tablet'
  return 'mobile'
}

export function useSceneTier(): SceneTier {
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport())
  const [tier, setTier] = useState<SceneTier>(() =>
    computeSceneTier(webglSupported),
  )

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateTier = () => {
      setTier(computeSceneTier(webglSupported))
    }

    window.addEventListener('resize', updateTier, { passive: true })
    motionQuery.addEventListener('change', updateTier)

    return () => {
      window.removeEventListener('resize', updateTier)
      motionQuery.removeEventListener('change', updateTier)
    }
  }, [webglSupported])

  return tier
}
