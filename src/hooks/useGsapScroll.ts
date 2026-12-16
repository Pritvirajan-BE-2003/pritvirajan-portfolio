import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, type RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)

export function useGsapScroll(scopeRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const scope = scopeRef.current
    if (!scope) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const fadeTargets = gsap.utils.toArray<HTMLElement>(
        '[data-gsap="fade-up"]',
        scope,
      )

      fadeTargets.forEach((target) => {
        gsap.fromTo(
          target,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: target,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })

      const ruleTargets = gsap.utils.toArray<HTMLElement>(
        '[data-gsap="rule-draw"]',
        scope,
      )

      ruleTargets.forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              once: true,
            },
          },
        )
      })
    })

    return () => {
      mm.revert()
    }
  }, [scopeRef])
}
